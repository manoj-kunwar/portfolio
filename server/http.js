const DEFAULT_BODY_LIMIT = 20_000;

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

/** Sends a JSON response with no-store caching. */
export function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

/** Reads and parses a JSON body from a Node request (handles pre-parsed bodies too). */
export async function readJsonBody(req, { limit = DEFAULT_BODY_LIMIT } = {}) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === "object" && !Buffer.isBuffer(req.body)) return req.body;
    const text = Buffer.isBuffer(req.body) ? req.body.toString("utf8") : String(req.body);
    try {
      return JSON.parse(text);
    } catch {
      throw new HttpError(400, "Request body must be valid JSON.");
    }
  }

  const raw = await new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new HttpError(413, "Request body is too large."));
        req.destroy?.();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", () => reject(new HttpError(400, "Could not read the request body.")));
  });

  if (!raw.trim()) throw new HttpError(400, "Request body is required.");
  try {
    return JSON.parse(raw);
  } catch {
    throw new HttpError(400, "Request body must be valid JSON.");
  }
}

/** Best-effort client IP extraction. */
export function getClientIp(req) {
  const forwarded = req.headers?.["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) {
    return forwarded.split(",")[0].trim();
  }
  if (typeof req.headers?.["x-real-ip"] === "string") return req.headers["x-real-ip"];
  return req.socket?.remoteAddress || "unknown";
}

/**
 * Small in-memory fixed-window rate limiter. It is per serverless instance and
 * therefore a speed bump for abuse rather than a hard global quota.
 */
export function createRateLimiter({ windowMs, max }) {
  const hits = new Map();

  return {
    check(key) {
      const now = Date.now();
      if (hits.size > 2000) {
        for (const [entryKey, entry] of hits) {
          if (entry.resetAt <= now) hits.delete(entryKey);
        }
      }

      const current = hits.get(key);
      if (!current || current.resetAt <= now) {
        hits.set(key, { count: 1, resetAt: now + windowMs });
        return { allowed: true, remaining: max - 1, retryAfter: 0 };
      }

      current.count += 1;
      if (current.count > max) {
        return {
          allowed: false,
          remaining: 0,
          retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
        };
      }
      return { allowed: true, remaining: max - current.count, retryAfter: 0 };
    },
    reset() {
      hits.clear();
    },
  };
}

/** Escapes text before interpolating it into the HTML email body. */
export function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Strips CR/LF so user input cannot inject extra email headers. */
export function singleLine(value = "") {
  return String(value).replace(/[\r\n]+/g, " ").trim();
}
