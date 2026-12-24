import { buildSystemPrompt } from "./agentPrompt.js";

const PROVIDERS = [
  {
    name: "groq",
    envKey: "GROQ_API_KEY",
    url: "https://api.groq.com/openai/v1/chat/completions",
    defaultModel: "llama-3.3-70b-versatile",
  },
  {
    name: "openai",
    envKey: "OPENAI_API_KEY",
    url: "https://api.openai.com/v1/chat/completions",
    defaultModel: "gpt-4o-mini",
  },
  {
    name: "gemini",
    envKey: "GEMINI_API_KEY",
    url: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
    defaultModel: "gemini-2.5-flash",
  },
  {
    name: "openrouter",
    envKey: "OPENROUTER_API_KEY",
    url: "https://openrouter.ai/api/v1/chat/completions",
    defaultModel: "openai/gpt-4o-mini",
  },
];

/**
 * Picks the first configured LLM provider. Returns null when no key is set —
 * the caller then uses the built-in grounded knowledge engine.
 */
export function getProviderConfig(env = process.env) {
  const wanted = String(env.AGENT_PROVIDER || "").trim().toLowerCase();
  const candidates = wanted
    ? PROVIDERS.filter((provider) => provider.name === wanted)
    : PROVIDERS;
  const provider = candidates.find((item) => Boolean(env[item.envKey]));
  if (!provider) return null;

  return {
    name: provider.name,
    apiKey: env[provider.envKey],
    url: provider.url,
    model: env.AGENT_MODEL || provider.defaultModel,
  };
}

function extractReply(data) {
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content === "string") return content.trim();
  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part === "string" ? part : part?.text || ""))
      .join("")
      .trim();
  }
  return "";
}

/** Calls an OpenAI-compatible chat completions endpoint with strict grounding. */
export async function generateLLMReply({
  provider,
  history = [],
  question,
  env = process.env,
  fetchImpl = fetch,
}) {
  const messages = [
    { role: "system", content: buildSystemPrompt() },
    ...history
      .filter((message) => message.role === "user" || message.role === "assistant")
      .slice(-8)
      .map((message) => ({ role: message.role, content: message.content })),
    { role: "user", content: question },
  ];

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${provider.apiKey}`,
  };
  if (provider.name === "openrouter") {
    headers["HTTP-Referer"] = env.SITE_URL || "https://portfolio-three-ashen-84.vercel.app";
    headers["X-Title"] = "Manoj Kunwar Portfolio AI Agent";
  }

  const response = await fetchImpl(provider.url, {
    method: "POST",
    headers,
    body: JSON.stringify({
      model: provider.model,
      messages,
      temperature: 0.3,
      top_p: 0.9,
      max_tokens: 420,
    }),
    signal: AbortSignal.timeout(18000),
  });

  const raw = await response.text();
  let data = {};
  try {
    data = raw ? JSON.parse(raw) : {};
  } catch {
    data = {};
  }

  if (!response.ok) {
    const detail = data?.error?.message || data?.error || raw.slice(0, 200);
    throw new Error(`Agent provider ${provider.name} failed (${response.status}): ${detail}`);
  }

  const reply = extractReply(data);
  if (!reply) throw new Error(`Agent provider ${provider.name} returned an empty reply.`);
  return reply;
}
