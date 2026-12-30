import { createHash, createHmac, randomUUID } from "node:crypto";
import { link, mkdir, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Submission } from "@/editions/v1/data/enquiry";

const windowSeconds = 15 * 60;
const limits = [4, 12];
const MAX_COUNTERS = 10_000;
const SAFE_ID_RE = /^[a-f0-9]{64}$/;
const counters = new Map<string, { count: number; until: number }>();
const nodeSecret = randomUUID();

export function idFor(key: string, payload: Record<string, string>) {
  return createHash("sha256").update(JSON.stringify([key, payload])).digest("hex");
}

// One transaction across serverless instances. Check retries before spending quota.
const saveScript = `
if redis.call('EXISTS', KEYS[1]) == 1 then return 200 end
for i = 2, #KEYS do
  if tonumber(redis.call('GET', KEYS[i]) or '0') >= tonumber(ARGV[i+1]) then
    return 429
  end
end
for i = 2, #KEYS do
  if redis.call('INCR', KEYS[i]) == 1 then redis.call('EXPIRE', KEYS[i], ARGV[2]) end
end
redis.call('SET', KEYS[1], ARGV[1])
return 201
`;

function rateKeys(data: Submission, network: string, secret: string) {
  const inputs = ["mail:" + data.Email.toLowerCase()];
  if (network) inputs.push("network:" + network);
  return inputs.map(value => "arav:limit:" + createHmac("sha256", secret).update(value).digest("hex"));
}

function assertSafeHttpsUrl(raw: string): void {
  const parsed = new URL(raw);
  if (parsed.protocol !== "https:") throw Error("HTTPS required");
  if (parsed.username || parsed.password) throw Error("Embedded credentials forbidden");
}

export async function save(data: Submission, network: string) {
  if (!SAFE_ID_RE.test(data.id)) throw Error("Invalid record identifier");

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  const payload = JSON.stringify(data);
  if (url || token || process.env.VERCEL) {
    if (!url || !token) throw Error("Invalid store configuration");
    assertSafeHttpsUrl(url);
    const keys = ["arav:enquiry:" + data.id, ...rateKeys(data, network, token)];
    const response = await fetch(url, {
      method: "POST",
      cache: "no-store",
      redirect: "error",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify(["EVAL", saveScript, keys.length, ...keys, payload, windowSeconds, ...limits]),
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) throw Error("Store unavailable");
    const { result } = await response.json();
    if (result !== 201 && result !== 200 && result !== 429) throw Error("Store rejected request");
    return result as number;
  }

  const dir = path.resolve(process.env.ENQUIRY_DIR || ".enquiries");
  const publicPath = path.relative(path.resolve("public"), dir);
  if (!publicPath || (!publicPath.startsWith(".." + path.sep) && !path.isAbsolute(publicPath))) {
    throw Error("Select a private storage location");
  }
  const destination = path.join(dir, data.id + ".json");
  const now = Date.now();
  for (const [key, item] of counters) if (item.until <= now) counters.delete(key);
  const keys = rateKeys(data, network, nodeSecret);
  if (keys.some((key, i) => (counters.get(key)?.count ?? 0) >= limits[i])) {
    return (await stat(destination).catch(() => null))?.isFile() ? 200 : 429;
  }
  if (counters.size >= MAX_COUNTERS) {
    const oldest = counters.keys().next().value;
    if (oldest) counters.delete(oldest);
  }
  const entries = keys.map(key => {
    const item = counters.get(key) ?? { count: 0, until: now + windowSeconds * 1000 };
    item.count++;
    counters.set(key, item);
    return item;
  });

  const temporary = path.join(dir, randomUUID() + ".tmp");
  try {
    await mkdir(dir, { recursive: true, mode: 0o700 });
    await writeFile(temporary, payload, { flag: "wx", mode: 0o600 });
    // Only publish a fully written record, even when two requests arrive together.
    await link(temporary, destination);
    return 201;
  } catch (error) {
    entries.forEach(item => item.count--);
    if ((error as NodeJS.ErrnoException).code === "EEXIST" && (await stat(destination)).isFile()) return 200;
    throw error;
  } finally {
    await unlink(temporary).catch(() => {});
  }
}
