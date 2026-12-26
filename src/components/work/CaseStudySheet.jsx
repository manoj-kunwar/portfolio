import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Check, ExternalLink, X } from "lucide-react";
import { GithubIcon } from "../ui/BrandIcons.jsx";
import useScrollLock from "../../hooks/useScrollLock.js";
import { coverSrcSet } from "../../lib/images.js";

/**
 * Case study dialog. A bottom sheet on phones and a centred modal on desktop,
 * with focus trapping, Escape-to-close, backdrop dismissal and scroll locking.
 */
export default function CaseStudySheet({ project, onClose }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useScrollLock(true);

  useEffect(() => {
    const previous = document.activeElement;
    const panel = panelRef.current;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 40);

    const getFocusable = () =>
      Array.from(
        panel?.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current?.();
        return;
      }
      if (event.key !== "Tab") return;

      const items = getFocusable();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const inside = panel?.contains(active);

      if (event.shiftKey) {
        if (!inside || active === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (!inside || active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, []);

  const titleId = `case-study-title-${project.id}`;

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close case study"
        tabIndex={-1}
        onClick={() => onCloseRef.current?.()}
        className="absolute inset-0 h-full w-full cursor-default bg-ink/70 backdrop-blur-md animate-fade-in"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[32px] bg-surface shadow-sheet outline-none animate-sheet-up sm:max-h-[88dvh] sm:max-w-[920px] sm:rounded-[34px]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={() => onCloseRef.current?.()}
          aria-label="Close case study"
          className="absolute right-5 top-5 z-30 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-ink/85 text-paper shadow-badge backdrop-blur transition duration-300 hover:scale-105 hover:bg-ink active:scale-95 sm:right-7 sm:top-7"
        >
          <X className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>

        <div
          className="relative shrink-0 overflow-hidden px-3 pt-4 sm:px-5 sm:pt-5"
          style={{ backgroundColor: project.tint }}
        >
          <span aria-hidden="true" className="light-grid pointer-events-none absolute inset-0 opacity-60" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full bg-white/50 blur-[60px]"
          />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-2 h-1.5 w-10 -translate-x-1/2 rounded-full bg-ink/20 sm:hidden"
          />

          <div className="relative mx-5 mb-3 flex items-center gap-2.5 sm:mx-8 sm:mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/85 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink backdrop-blur">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: project.accent }}
                aria-hidden="true"
              />
              {project.domain}
            </span>
            <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink/55">
              {project.year} · {project.status}
            </span>
          </div>

          <div className="relative mx-2 overflow-hidden rounded-[22px] border border-black/5 bg-white shadow-[0_22px_48px_-24px_rgba(11,13,12,0.5)] sm:mx-3 sm:rounded-[26px]">
            <img
              src={project.cover}
              srcSet={coverSrcSet(project.cover)}
              sizes="(min-width: 640px) 880px, 100vw"
              width={project.coverWidth}
              height={project.coverHeight}
              alt={project.coverAlt}
              className="aspect-[3/2] max-h-[300px] w-full object-cover object-top sm:max-h-[360px]"
            />
          </div>
        </div>

        <div className="overflow-y-auto overscroll-contain px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-6 sm:px-10 sm:pb-10 sm:pt-8">
          <p className="flex flex-wrap items-center gap-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted">
            <span className="text-accent-deep">{project.index}</span>
            <span className="h-px w-5 bg-line" aria-hidden="true" />
            {project.domain}
            <span className="text-faint">·</span>
            {project.year}
          </p>

          <h2
            id={titleId}
            className="mt-3 text-[2.1rem] font-bold leading-[0.98] tracking-[-0.04em] text-ink sm:text-[2.8rem]"
          >
            {project.title}
          </h2>
          <p className="mt-2 text-[15px] font-medium text-muted">{project.subtitle}</p>
          <p className="mt-4 max-w-[68ch] text-[15.5px] leading-relaxed text-muted">
            {project.overview}
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark group h-12 flex-1 px-6 text-sm sm:flex-none"
            >
              Visit live site
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-light h-12 flex-1 px-6 text-sm sm:flex-none"
            >
              <GithubIcon className="h-4 w-4" />
              View source
              <ExternalLink className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            </a>
          </div>

          {project.liveLinks?.length > 1 && (
            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-faint">
                Deployables
              </span>
              {project.liveLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3 py-1.5 text-[11.5px] font-semibold text-ink transition duration-300 hover:border-ink/30 hover:bg-paper"
                >
                  {link.label}
                  <ArrowUpRight className="h-3 w-3 text-faint" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}

          <dl className="mt-7 grid grid-cols-3 gap-3 rounded-[22px] border border-line bg-white px-4 py-5 sm:px-6">
            {project.proof.map((item) => (
              <div key={item.label} className="flex flex-col">
                <dt className="order-2 mt-1.5 text-[11px] leading-snug text-muted sm:text-xs">
                  {item.label}
                </dt>
                <dd className="order-1 text-[1.3rem] font-bold leading-none tracking-[-0.03em] text-ink sm:text-2xl">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-faint">
              The problem
            </h3>
            <p className="mt-2.5 max-w-[68ch] text-[15px] leading-relaxed text-ink/85">
              {project.problem}
            </p>
          </div>

          <div className="mt-8">
            <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-faint">
              What I built
            </h3>
            <ul className="mt-3.5 space-y-3">
              {project.built.map((line) => (
                <li key={line} className="flex gap-3 text-[15px] leading-relaxed text-ink/85">
                  <span
                    className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-deep"
                    aria-hidden="true"
                  >
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-faint">
              Engineering highlights
            </h3>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {project.highlights.map((item, index) => (
                <div
                  key={item.title}
                  className="rounded-[20px] border border-line bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:shadow-card sm:p-5"
                >
                  <span className="font-mono text-[11px] font-semibold text-accent-deep">
                    0{index + 1}
                  </span>
                  <h4 className="mt-2 text-[15.5px] font-bold leading-snug tracking-[-0.01em] text-ink">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-faint">
              How it fits together
            </h3>
            <ol className="mt-3 grid grid-cols-2 gap-2.5 md:grid-cols-4">
              {project.flow.map((item, index) => (
                <li
                  key={item.step}
                  className="relative overflow-hidden rounded-[20px] bg-ink p-4 text-paper"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent/20 blur-2xl"
                  />
                  <span className="relative font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    0{index + 1}
                  </span>
                  <p className="relative mt-2 text-[14.5px] font-bold tracking-[-0.01em]">
                    {item.step}
                  </p>
                  <p className="relative mt-1 text-xs leading-relaxed text-paper/60">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8">
            <h3 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-faint">
              Stack
            </h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink/80"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
