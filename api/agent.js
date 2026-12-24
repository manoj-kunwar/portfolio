import { getAgentMeta } from "../src/lib/agentEngine.js";
import { getProviderConfig, generateLLMReply } from "../server/llm.js";
import {
  HttpError,
  createRateLimiter,
  getClientIp,
  readJsonBody,
  sendJson,
} from "../server/http.js";

const limiter = createRateLimiter({ windowMs: 5 * 60 * 1000, max: 40 });
const MAX_MESSAGES = 12;
const MAX_QUESTION_CHARS = 700;
const MAX_HISTORY_CHARS = 2000;
const MAX_TOTAL_CHARS = 9000;

function normalizeMessages(payload) {
  if (!payload || !Array.isArray(payload.messages)) {
    throw new HttpError(400, "A messages array is required.");
  }

  const cleaned = payload.messages
    .filter(
      (message) =>
        message &&
        (message.role === "user" || message.role === "assistant") &&
        typeof message.content === "string"
    )
    .map((message) => ({ role: message.role, content: message.content.trim() }))
    .filter((message) => message.content.length > 0);

  if (cleaned.length === 0) throw new HttpError(400, "At least one message is required.");
  const messages = cleaned.slice(-MAX_MESSAGES);
  const last = messages[messages.length - 1];
  if (last.role !== "user") throw new HttpError(400, "The last message must come from the user.");

  if (last.content.length > MAX_QUESTION_CHARS) {
    throw new HttpError(413, `Questions must be ${MAX_QUESTION_CHARS} characters or fewer.`);
  }

  // Older turns (especially model answers) may be long; keep them bounded for cost and safety.
  const boundedHistory = messages.slice(0, -1).map((message) => ({
    role: message.role,
    content: message.content.slice(0, MAX_HISTORY_CHARS),
  }));
  const bounded = [...boundedHistory, { role: "user", content: last.content }];

  const total = bounded.reduce((sum, message) => sum + message.content.length, 0);
  if (total > MAX_TOTAL_CHARS) throw new HttpError(413, "Conversation is too long.");

  return bounded;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { ok: false, error: "Method not allowed." });
  }

  try {
    const ip = getClientIp(req);
    const gate = limiter.check(ip);
    if (!gate.allowed) {
      res.setHeader("Retry-After", String(gate.retryAfter));
      return sendJson(res, 429, {
        ok: false,
        error: "Too many questions in a short time. Please wait a moment and try again.",
      });
    }

    const body = await readJsonBody(req, { limit: 24_000 });
    const messages = normalizeMessages(body);
    const question = messages[messages.length - 1].content;
    const history = messages.slice(0, -1);
    const provider = getProviderConfig(process.env);
    const meta = getAgentMeta(question, history);
    const extras = { followUps: meta.followUps, sources: meta.sources };

    if (!provider) {
      return sendJson(res, 200, {
        reply: meta.reply,
        provider: "knowledge",
        ...extras,
      });
    }

    try {
      const reply = await generateLLMReply({
        provider,
        history,
        question,
        env: process.env,
      });
      return sendJson(res, 200, { reply, provider: provider.name, model: provider.model, ...extras });
    } catch (error) {
      console.error("[api/agent] LLM fallback:", error?.message || error);
      return sendJson(res, 200, {
        reply: meta.reply,
        provider: "knowledge",
        fallback: true,
        ...extras,
      });
    }
  } catch (error) {
    if (error instanceof HttpError) {
      return sendJson(res, error.status, { ok: false, error: error.message });
    }
    console.error("[api/agent] unexpected error:", error?.message || error);
    return sendJson(res, 500, {
      ok: false,
      error: "The agent ran into an unexpected error. Please try again.",
    });
  }
}
