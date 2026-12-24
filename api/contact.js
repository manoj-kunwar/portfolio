import { validateContact } from "../src/lib/contact.js";
import { sendContactEmail, EmailError } from "../server/email.js";
import {
  HttpError,
  createRateLimiter,
  getClientIp,
  readJsonBody,
  sendJson,
} from "../server/http.js";

const limiter = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 6 });

function cleanPayload(body) {
  return {
    name: String(body?.name ?? "").trim(),
    email: String(body?.email ?? "").trim(),
    subject: String(body?.subject ?? "").trim(),
    message: String(body?.message ?? "").trim(),
    website: String(body?.website ?? "").trim(),
  };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { ok: false, error: "Method not allowed." });
  }

  try {
    const body = await readJsonBody(req, { limit: 16_000 });
    const form = cleanPayload(body);

    // Honeypot field: real visitors never see or fill this. Pretend success for bots.
    if (form.website) {
      return sendJson(res, 200, { ok: true, provider: "ignored" });
    }

    const errors = validateContact(form);
    if (Object.keys(errors).length > 0) {
      return sendJson(res, 400, {
        ok: false,
        code: "VALIDATION_ERROR",
        error: "Please check the highlighted fields and try again.",
        errors,
      });
    }

    const ip = getClientIp(req);
    const gate = limiter.check(ip);
    if (!gate.allowed) {
      res.setHeader("Retry-After", String(gate.retryAfter));
      return sendJson(res, 429, {
        ok: false,
        code: "RATE_LIMITED",
        error: "Too many messages in a short time. Please try again shortly or use WhatsApp.",
      });
    }

    try {
      const result = await sendContactEmail(form, { env: process.env });
      return sendJson(res, 200, { ok: true, provider: result.provider });
    } catch (error) {
      if (error instanceof EmailError) {
        if (error.status >= 500 && error.code !== "EMAIL_NOT_CONFIGURED") {
          console.error("[api/contact] delivery error:", error.message);
        }
        return sendJson(res, error.status, {
          ok: false,
          code: error.code,
          error: error.publicMessage,
        });
      }
      console.error("[api/contact] unexpected delivery error:", error?.message || error);
      return sendJson(res, 502, {
        ok: false,
        code: "EMAIL_SEND_FAILED",
        error: "Your message couldn't be sent right now. Please use WhatsApp or email Manoj directly.",
      });
    }
  } catch (error) {
    if (error instanceof HttpError) {
      return sendJson(res, error.status, { ok: false, code: "BAD_REQUEST", error: error.message });
    }
    console.error("[api/contact] unexpected error:", error?.message || error);
    return sendJson(res, 500, {
      ok: false,
      code: "SERVER_ERROR",
      error: "The contact service ran into an unexpected error. Please use WhatsApp or email directly.",
    });
  }
}
