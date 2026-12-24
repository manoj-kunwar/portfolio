import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Download,
  Mail,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import Reveal from "../ui/Reveal.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons.jsx";
import { profile } from "../../data/profile.js";
import { AGENT_GREETING, AGENT_SUGGESTIONS } from "../../lib/agentEngine.js";
import { requestAgentReply } from "../../lib/agentClient.js";

const INITIAL_MESSAGES = [
  { id: "greeting", role: "assistant", content: AGENT_GREETING, provider: "knowledge" },
];

const QUICK_PROMPTS = AGENT_SUGGESTIONS.slice(0, 4);

const FEATURES = [
  {
    icon: Sparkles,
    title: "Knows the work",
    body: "Four shipped projects, stack, DSA record, education and availability.",
  },
  {
    icon: ShieldCheck,
    title: "Grounded, not generic",
    body: "Answers come from Manoj's resume and project data — no invented experience.",
  },
  {
    icon: Zap,
    title: "Instant, 24/7",
    body: "No sign-up, no waiting. Ask in your own words and get a straight answer.",
  },
];

function providerLabel(provider) {
  return provider === "knowledge"
    ? "Grounded in verified portfolio facts"
    : "AI-generated · grounded in verified facts";
}

function MessageBubble({ message }) {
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
          className={`whitespace-pre-wrap break-words rounded-2xl px-3.5 py-3 text-[13.5px] leading-relaxed sm:text-sm ${
            isUser
              ? "rounded-tr-md bg-ink text-paper"
              : "rounded-tl-md border border-line bg-white text-ink shadow-card"
          }`}
        >
          {message.content}
        </div>
        {!isUser && message.provider && (
          <p className="mt-1.5 flex items-center gap-1.5 pl-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint">
            <ShieldCheck className="h-3 w-3 shrink-0 text-accent-deep" aria-hidden="true" />
            {providerLabel(message.provider)}
          </p>
        )}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-start gap-2.5" role="status" aria-label="AI agent is thinking">
      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-accent">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-md border border-line bg-white px-4 py-3.5 shadow-card">
        <span className="sr-only">Thinking…</span>
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            aria-hidden="true"
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

export default function Agent() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const requestRef = useRef(0);
  const abortRef = useRef(null);
  const idRef = useRef(0);

  const nextId = () => {
    idRef.current += 1;
    return `agent-message-${idRef.current}`;
  };

  useEffect(() => {
    const node = listRef.current;
    if (!node) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (typeof node.scrollTo === "function") {
      node.scrollTo({ top: node.scrollHeight, behavior: reduce ? "auto" : "smooth" });
    } else {
      node.scrollTop = node.scrollHeight;
    }
  }, [messages, pending]);

  useEffect(
    () => () => {
      requestRef.current += 1;
      abortRef.current?.abort();
    },
    []
  );

  const submitQuestion = async (raw) => {
    const question = raw.trim().slice(0, 500);
    if (!question || pending) return;

    const userMessage = { id: nextId(), role: "user", content: question };
    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setInput("");
    setPending(true);

    requestRef.current += 1;
    const token = requestRef.current;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const result = await requestAgentReply(nextMessages, { signal: controller.signal });
      if (requestRef.current !== token) return;
      setMessages((previous) => [
        ...previous,
        { id: nextId(), role: "assistant", content: result.reply, provider: result.provider },
      ]);
    } catch (error) {
      if (requestRef.current !== token || error?.name === "AbortError") return;
      setMessages((previous) => [
        ...previous,
        {
          id: nextId(),
          role: "assistant",
          content: `I couldn't reach the agent just now. Please try again, or email Manoj at ${profile.email}.`,
          provider: "knowledge",
        },
      ]);
    } finally {
      if (requestRef.current === token) {
        setPending(false);
        inputRef.current?.focus({ preventScroll: true });
      }
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    submitQuestion(input);
  };

  const handleInputKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submitQuestion(input);
    }
  };

  const handleReset = () => {
    requestRef.current += 1;
    abortRef.current?.abort();
    setPending(false);
    setMessages(INITIAL_MESSAGES);
    setInput("");
    inputRef.current?.focus({ preventScroll: true });
  };

  const showSuggestions = messages.length === 1 && !pending;
  const resetDisabled = messages.length === 1 && !pending;

  return (
    <section
      id="assistant"
      className="relative pb-20 pt-4 sm:pb-24 sm:pt-6 lg:pb-28 lg:pt-8"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading
            index="05"
            label="AI Agent"
            title={
              <>
                Ask my{" "}
                <em className="font-serif font-normal italic tracking-[-0.02em] text-accent-deep">
                  AI agent.
                </em>
              </>
            }
            description="Skip the scrolling. Ask about projects, stack, fit or availability — and get an answer grounded in Manoj's verified portfolio data."
            action={
              <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-white px-4 py-2.5 text-[12.5px] font-semibold text-ink shadow-card">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
                </span>
                Online · answers in seconds
              </div>
            }
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Context + shortcuts */}
          <Reveal className="min-w-0 lg:col-span-5">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[32px] border border-line bg-white p-5 sm:p-7 lg:p-8">
              <div
                aria-hidden="true"
                className="dot-grid pointer-events-none absolute -right-2 -top-2 h-32 w-32 opacity-40 [mask-image:linear-gradient(to_bottom_left,black,transparent)]"
              />
              <div className="relative">
                <p className="eyebrow">
                  <Sparkles className="h-3.5 w-3.5 text-accent-deep" aria-hidden="true" />
                  Your shortcut
                </p>
                <h3 className="mt-4 text-[1.7rem] font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[2rem]">
                  A recruiter-grade{" "}
                  <em className="font-serif font-normal italic tracking-[-0.02em] text-accent-deep">
                    shortcut.
                  </em>
                </h3>
                <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-muted">
                  Want to know if Manoj fits your team, how CareOS handles video, or
                  what he&apos;s strongest at? Ask below — it&apos;s faster than reading a
                  resume.
                </p>

                <ul className="mt-6 space-y-4">
                  {FEATURES.map((feature) => {
                    const Icon = feature.icon;
                    return (
                      <li key={feature.title} className="flex items-start gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-deep">
                          <Icon className="h-[17px] w-[17px]" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-bold leading-snug tracking-[-0.01em] text-ink">
                            {feature.title}
                          </p>
                          <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">
                            {feature.body}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="relative mt-7 border-t border-line pt-5 lg:mt-auto lg:pt-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
                  Straight to the source
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
                  <a
                    href={profile.resumeUrl}
                    download="Manoj-Kunwar-Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-between gap-2 rounded-2xl bg-accent px-3.5 text-[13px] font-bold text-ink transition duration-300 hover:bg-[#FF6E45] active:scale-[0.98]"
                  >
                    <span className="inline-flex items-center gap-2 whitespace-nowrap">
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Download résumé
                    </span>
                    <ArrowUpRight className="hidden h-3.5 w-3.5 shrink-0 min-[380px]:block" aria-hidden="true" />
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-2xl bg-ink px-3.5 text-[13px] font-semibold text-paper transition duration-300 hover:bg-ink-3 active:scale-[0.98]"
                  >
                    <GithubIcon className="h-4 w-4 shrink-0" />
                    GitHub profile
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-2xl border border-line bg-white px-3.5 text-[13px] font-semibold text-ink transition duration-300 hover:border-ink/25 active:scale-[0.98]"
                  >
                    <LinkedinIcon className="h-4 w-4 shrink-0" />
                    LinkedIn
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex h-11 items-center gap-2 rounded-2xl border border-line bg-white px-3.5 text-[13px] font-semibold text-ink transition duration-300 hover:border-ink/25 active:scale-[0.98]"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Contact Manoj
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Chat card */}
          <Reveal delay={100} className="min-w-0 lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-[32px] border border-line bg-white shadow-lift">
              <div className="flex items-center justify-between gap-3 border-b border-line bg-surface/80 px-4 py-3.5 sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-ink text-accent">
                    <Sparkles className="h-[18px] w-[18px]" aria-hidden="true" />
                    <span
                      className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#22C55E]"
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[14.5px] font-bold tracking-[-0.01em] text-ink">
                      Manoj&apos;s AI agent
                    </p>
                    <p className="truncate text-[11.5px] text-muted">
                      Verified portfolio knowledge
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={resetDisabled}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-line bg-white px-3 text-[12px] font-semibold text-muted transition hover:border-ink/25 hover:text-ink disabled:pointer-events-none disabled:opacity-45"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              </div>

              <div
                ref={listRef}
                role="log"
                aria-live="polite"
                aria-label="Conversation with Manoj's AI agent"
                className="h-[370px] space-y-4 overflow-y-auto overscroll-contain bg-paper/40 px-4 py-5 sm:h-[410px] sm:px-5 lg:h-[430px]"
              >
                {messages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))}

                {pending && <TypingIndicator />}

                {showSuggestions && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => submitQuestion(prompt)}
                        className="rounded-full border border-line bg-white px-3.5 py-2 text-left text-[12.5px] font-medium text-ink transition duration-300 hover:border-ink/25 hover:bg-paper-2 active:scale-[0.98]"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-line bg-white p-3.5 sm:p-4">
                <form
                  onSubmit={handleSubmit}
                  className="flex items-end gap-2 rounded-2xl border border-line bg-paper/60 p-1.5 transition focus-within:border-ink/30 focus-within:bg-white focus-within:ring-4 focus-within:ring-ink/5"
                >
                  <label htmlFor="agent-input" className="sr-only">
                    Ask Manoj&apos;s AI agent a question
                  </label>
                  <textarea
                    id="agent-input"
                    ref={inputRef}
                    rows={1}
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={handleInputKeyDown}
                    maxLength={500}
                    placeholder="Ask about projects or fit…"
                    className="max-h-28 min-h-[42px] flex-1 resize-none bg-transparent px-3 py-2.5 text-[15px] leading-relaxed text-ink placeholder:text-faint focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={pending || !input.trim()}
                    aria-label="Send message"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-paper transition duration-300 hover:bg-accent hover:text-ink active:scale-95 disabled:pointer-events-none disabled:opacity-40"
                  >
                    <Send className="h-[17px] w-[17px]" aria-hidden="true" />
                  </button>
                </form>
                <p className="mt-2 px-1 text-center text-[11px] leading-relaxed text-faint">
                  Press Enter to send · Shift+Enter for a new line · AI can make
                  mistakes, so verify anything important.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
