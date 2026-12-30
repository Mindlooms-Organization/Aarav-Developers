import { randomUUID } from "node:crypto";
import { fields, validate, type Values } from "@/editions/v1/data/enquiry";
import { idFor, save } from "./storage";
import { notify } from "./notify";

const maxBody = 48 * 1024;
const secureHeaders = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

function respond(body: BodyInit | null, init: ResponseInit) {
  return new Response(body, {
    ...init,
    headers: { ...secureHeaders, ...(init.headers || {}) },
  });
}

async function readForm(request: Request) {
  if (!request.body || Number(request.headers.get("content-length")) > maxBody) return null;
  // Browsers choose case-sensitive multipart boundaries. Normalize only the media type.
  const contentType = request.headers.get("content-type") || "";
  const mediaType = contentType.split(";", 1)[0].trim().toLowerCase();
  if (mediaType !== "multipart/form-data" && mediaType !== "application/x-www-form-urlencoded") {
    return "unsupported" as const;
  }
  const reader = request.body.getReader();
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBody) {
      await reader.cancel();
      return null;
    }
    chunks.push(new Uint8Array(value));
  }
  return new Response(new Blob(chunks), {
    headers: { "Content-Type": contentType },
  }).formData();
}

function clean(value: FormDataEntryValue | null, multiline = false) {
  if (typeof value !== "string") return "";
  const text = value.normalize("NFC").replace(/\r\n?/g, "\n").trim();
  return Array.from(text, c => {
    if (multiline && c === "\n") return c;
    return /[\p{Cc}\u202A-\u202E\u2066-\u2069]/u.test(c) ? " " : c;
  }).join("");
}

function isAllowedOrigin(origin: string, host: string | null): boolean {
  if (!host) return false;
  if (origin === "null") return false;
  try {
    const parsed = new URL(origin);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return false;
    return parsed.host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin !== null && !isAllowedOrigin(origin, request.headers.get("host"))) {
    return respond(null, { status: 403 });
  }
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return respond(null, { status: 403 });
  }

  let form: FormData | "unsupported" | null;
  try {
    form = await readForm(request);
  } catch {
    return respond(null, { status: 400 });
  }
  if (form === "unsupported") return respond(null, { status: 415 });
  if (!form) return respond(null, { status: 413 });
  if (form.get("website")) return respond(null, { status: 204 });

  const values = Object.fromEntries(
    fields.map(key => [key, clean(form.get(key), key === "Brief")]),
  ) as Values;
  const errors = validate(values);
  if (Object.keys(errors).length) {
    return respond(JSON.stringify({ errors }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const Project = clean(form.get("Project")).slice(0, 180);
  const payload = { ...values, Project };
  const rawKey = clean(form.get("requestId")).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80);
  const key = rawKey || randomUUID();
  const record = { ...payload, id: idFor(key, payload), received: new Date().toISOString() };
  const network = process.env.VERCEL
    ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()
    : process.env.TRUST_PROXY === "true"
      ? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
        request.headers.get("x-real-ip")?.trim()
      : "";
  try {
    const status = await save(record, network || "");
    if (status === 429) return respond(null, { status, headers: { "Retry-After": "900" } });
    if (status === 201) await notify(record);
    return respond(null, { status });
  } catch {
    console.error("Enquiry storage unavailable");
    return respond(null, { status: 503 });
  }
}
