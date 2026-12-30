import { fields, labels, type Submission } from "@/editions/v1/data/enquiry";

const PRIVATE_HOST_RE =
  /^(?:localhost|0\.0\.0\.0|127\.|10\.|169\.254\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.|\[::1\]|\[f[cd]|\[fe80:)|\.local$|\.internal$/i;

function isSafeWebhookUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return false;
    if (parsed.username || parsed.password) return false;
    if (PRIVATE_HOST_RE.test(parsed.hostname)) return false;
    return true;
  } catch {
    return false;
  }
}

function cleanHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

async function deliver(channel: string, url: string, key: string, id: string, payload: unknown) {
  try {
    if (!isSafeWebhookUrl(url)) throw Error("Unsafe webhook URL");
    const response = await fetch(url, {
      method: "POST",
      redirect: "error",
      headers: {
        Authorization: "Bearer " + cleanHeaderValue(key),
        "Content-Type": "application/json",
        "Idempotency-Key": id,
      },
      signal: AbortSignal.timeout(4000),
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw Error("Delivery failed");
  } catch {
    // The durable record remains available for manual follow-up.
    console.error("Enquiry notification failed", channel, id);
  }
}

export async function notify(data: Submission) {
  const { RESEND_API_KEY, ENQUIRY_FROM, ENQUIRY_TO, ENQUIRY_CRM_URL, ENQUIRY_CRM_TOKEN } = process.env;
  const tasks: Promise<void>[] = [];
  if (RESEND_API_KEY && ENQUIRY_FROM && ENQUIRY_TO) {
    const from = cleanHeaderValue(ENQUIRY_FROM);
    const to = cleanHeaderValue(ENQUIRY_TO);
    const lines = fields.map(key => labels[key] + "\n" + data[key]);
    if (data.Project) lines.push("Project reference\n" + data.Project);
    lines.push("Record\n" + data.id);
    tasks.push(
      deliver("email", "https://api.resend.com/emails", RESEND_API_KEY, data.id, {
        from,
        to: [to],
        subject: "Arav Contracts business enquiry",
        text: lines.join("\n\n"),
      }),
    );
  }
  if (ENQUIRY_CRM_URL && ENQUIRY_CRM_TOKEN) {
    tasks.push(deliver("CRM", ENQUIRY_CRM_URL, ENQUIRY_CRM_TOKEN, data.id, data));
  }
  await Promise.all(tasks);
}
