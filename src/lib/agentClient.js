import { answerQuestion } from "./agentEngine.js";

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

/**
 * Asks the server-side agent for a reply. If the endpoint is unreachable, slow,
 * or returns an error, it falls back to the local grounded answer engine so the
 * visitor always gets a useful answer.
 */
export async function requestAgentReply(messages, { signal, fetchImpl = fetch } = {}) {
  const lastIndex = messages.map((message) => message.role).lastIndexOf("user");
  if (lastIndex === -1) return { reply: "", provider: "knowledge", fallback: true };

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
        };
      }
    }
  } catch (error) {
    if (signal?.aborted) throw error;
    // Network/offline error — fall through to the local engine.
  }

  return {
    reply: tidyReply(answerQuestion(lastUser.content, history)),
    provider: "knowledge",
    fallback: true,
  };
}
