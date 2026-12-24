import { Check, Copy, ExternalLink, ShieldCheck, Sparkles } from "lucide-react";

const LINK_PATTERN = /(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.-]+)/g;

function linkifyLine(line, keyPrefix) {
  const parts = [];
  let lastIndex = 0;
  let match;
  let index = 0;

  while ((match = LINK_PATTERN.exec(line)) !== null) {
    const raw = match[0];
    const token = raw.replace(/[.,;:]+$/, "");
    const trailing = raw.slice(token.length);

    if (match.index > lastIndex) parts.push(line.slice(lastIndex, match.index));
    if (token) {
      const isEmail = !/^https?:\/\//i.test(token);
      parts.push(
        <a
          key={`${keyPrefix}-link-${index}`}
          href={isEmail ? `mailto:${token}` : token}
          {...(isEmail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
          className="break-all font-medium text-accent-deep underline decoration-accent/50 underline-offset-2 transition hover:decoration-accent"
        >
          {token}
        </a>
      );
    }
    if (trailing) parts.push(trailing);
    lastIndex = match.index + raw.length;
    index += 1;
  }

  if (lastIndex < line.length) parts.push(line.slice(lastIndex));
  return parts.length ? parts : [line];
}

/** Renders plain-text agent replies with paragraphs, bullets and clickable links. */
export function RichReply({ content }) {
  const lines = String(content || "").split("\n");
  const blocks = [];
  let bullets = [];

  const flushBullets = (key) => {
    if (!bullets.length) return;
    blocks.push(
      <ul key={`ul-${key}`} className="space-y-1.5">
        {bullets}
      </ul>
    );
    bullets = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.replace(/\s+$/, "");
    if (!line.trim()) {
      flushBullets(`blank-${index}`);
      return;
    }
    const bulletMatch = line.trim().match(/^•\s+(.*)$/);
    if (bulletMatch) {
      bullets.push(
        <li key={`li-${index}`} className="flex gap-2">
          <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent-deep" />
          <span className="min-w-0 flex-1 break-words">{linkifyLine(bulletMatch[1], `b-${index}`)}</span>
        </li>
      );
      return;
    }
    flushBullets(`p-${index}`);
    blocks.push(
      <p key={`p-${index}`} className="break-words">
        {linkifyLine(line, `l-${index}`)}
      </p>
    );
  });
  flushBullets("end");

  return <div className="space-y-2.5">{blocks}</div>;
}

function providerLabel(provider) {
  return provider === "knowledge"
    ? "Grounded in verified portfolio facts"
    : "AI-generated · grounded in verified facts";
}

function SourceChips({ sources }) {
  if (!sources?.length) return null;
  return (
    <div className="mt-2 flex flex-wrap items-center gap-1.5 pl-1">
      <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint">Sources</span>
      {sources.map((source) => {
        const external = /^https?:/i.test(source.href) || /^mailto:/i.test(source.href);
        return (
          <a
            key={source.href}
            href={source.href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex items-center gap-1 rounded-full border border-line bg-paper/70 px-2.5 py-1 text-[11px] font-medium leading-none text-ink transition duration-300 hover:border-ink/25 hover:bg-white"
          >
            {source.label}
            {external && <ExternalLink className="h-2.5 w-2.5 shrink-0 text-faint" aria-hidden="true" />}
          </a>
        );
      })}
    </div>
  );
}

export function MessageBubble({ message, copied = false, onCopy }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex items-start gap-2.5 ${isUser ? "justify-end" : ""}`}>
      {!isUser && (
        <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-accent">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      )}
      <div className={`min-w-0 max-w-[88%] sm:max-w-[85%] ${isUser ? "order-1" : ""}`}>
        <div
          className={`rounded-2xl px-3.5 py-3 text-[13.5px] leading-relaxed sm:text-sm ${
            isUser
              ? "whitespace-pre-wrap break-words rounded-tr-md bg-ink text-paper"
              : "animate-message-in rounded-tl-md border border-line bg-white text-ink shadow-card"
          }`}
        >
          {isUser ? message.content : <RichReply content={message.content} />}
        </div>

        {!isUser && message.provider && (
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pl-1">
            <p className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint">
              <ShieldCheck className="h-3 w-3 shrink-0 text-accent-deep" aria-hidden="true" />
              {providerLabel(message.provider)}
            </p>
            {onCopy && (
              <button
                type="button"
                onClick={() => onCopy(message)}
                aria-label={copied ? "Answer copied" : "Copy answer"}
                className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint transition hover:text-ink"
              >
                {copied ? (
                  <Check className="h-3 w-3 text-accent-deep" aria-hidden="true" />
                ) : (
                  <Copy className="h-3 w-3" aria-hidden="true" />
                )}
                {copied ? "Copied" : "Copy"}
              </button>
            )}
          </div>
        )}

        {!isUser && <SourceChips sources={message.sources} />}
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex items-start gap-2.5" role="status" aria-label="AI agent is thinking">
      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-accent">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <div className="flex items-center gap-2 rounded-2xl rounded-tl-md border border-line bg-white px-4 py-3 shadow-card">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          {[0, 150, 300].map((delay) => (
            <span
              key={delay}
              className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted"
              style={{ animationDelay: `${delay}ms` }}
            />
          ))}
        </span>
        <span className="text-[12px] text-muted">Checking verified facts…</span>
      </div>
    </div>
  );
}
