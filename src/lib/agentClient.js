import { getAgentMeta } from "./agentEngine.js";

/** Normalises model output to clean plain text for the chat bubble. */
export function tidyReply(raw) {
  return String(raw || "")
    .replace(/\r\n/g, "\n")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/__(.+?)__/g, "$1")
    .replace(/^[*-]\s+/gm, "• ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, 4000);
}

const isSafeHref = (href) =>
  typeof href === "string" &&
  (/^#[a-z0-9-]+$/i.test(href) || /^\/[^\s]*$/.test(href) || /^https?:\/\//i.test(href) || /^mailto:/i.test(href));

/** Keeps model/API metadata small, safe and well-formed before it reaches the UI. */
export function sanitizeSources(sources) {
  if (!Array.isArray(sources)) return [];
  const seen = new Set();
  return sources
    .filter((item) => item && typeof item.label === "string" && isSafeHref(item.href))
    .map((item) => ({ label: item.label.trim().slice(0, 60), href: item.href }))
    .filter((item) => {
      if (!item.label || seen.has(item.href)) return false;
      seen.add(item.href);
      return true;
    })
    .slice(0, 4);
}

export function sanitizeFollowUps(followUps) {
  if (!Array.isArray(followUps)) return [];
  const seen = new Set();
  return followUps
    .filter((item) => typeof item === "string")
    .map((item) => item.trim().slice(0, 120))
    .filter((item) => {
      const key = item.toLowerCase();
      if (!item || seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 4);
}

/**
 * Asks the server-side agent for a reply. If the endpoint is unreachable, slow,
 * or returns an error, it falls back to the local grounded answer engine so the
 * visitor always gets a useful answer.
 */
export async function requestAgentReply(messages, { signal, fetchImpl = fetch } = {}) {
  const lastIndex = messages.map((message) => message.role).lastIndexOf("user");
  if (lastIndex === -1) {
    return { reply: "", provider: "knowledge", fallback: true, followUps: [], sources: [] };
  }

  const lastUser = messages[lastIndex];
  const history = messages.slice(0, lastIndex);

  try {
    const response = await fetchImpl("/api/agent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: messages.slice(-10).map(({ role, content }) => ({ role, content })),
      }),
      signal,
    });

    if (response.ok) {
      const data = await response.json();
      if (typeof data?.reply === "string" && data.reply.trim()) {
        return {
          reply: tidyReply(data.reply),
          provider: data.provider || "ai",
          fallback: Boolean(data.fallback),
          followUps: sanitizeFollowUps(data.followUps),
          sources: sanitizeSources(data.sources),
        };
      }
    }
  } catch (error) {
    if (signal?.aborted) throw error;
    // Network/offline error — fall through to the local engine.
  }

  const meta = getAgentMeta(lastUser.content, history);
  return {
    reply: tidyReply(meta.reply),
    provider: "knowledge",
    fallback: true,
    followUps: sanitizeFollowUps(meta.followUps),
    sources: sanitizeSources(meta.sources),
  };
}
