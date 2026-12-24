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
        className="absolute inset-0 h-full w-full cursor-default bg-ink/60 backdrop-blur-sm animate-fade-in"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[32px] bg-surface shadow-sheet outline-none animate-sheet-up sm:max-h-[88dvh] sm:max-w-[900px] sm:rounded-[32px]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={() => onCloseRef.current?.()}
          aria-label="Close case study"
          className="absolute right-5 top-5 z-30 grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-white/95 text-ink shadow-card backdrop-blur transition duration-300 hover:scale-105 active:scale-95 sm:right-7 sm:top-7"
        >
          <X className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>

        <div
          className="relative shrink-0 px-3 pt-4 sm:px-5 sm:pt-5"
          style={{ backgroundColor: project.tint }}
        >
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-2 h-1.5 w-10 -translate-x-1/2 rounded-full bg-ink/20 sm:hidden"
          />
          <div className="overflow-hidden rounded-[22px] border border-black/5 bg-white shadow-[0_18px_40px_-24px_rgba(18,17,15,0.35)]">
            <img
              src={project.cover}
              srcSet={coverSrcSet(project.cover)}
              sizes="(min-width: 640px) 860px, 100vw"
              width={project.coverWidth}
              height={project.coverHeight}
              alt={project.coverAlt}
              className="h-[164px] w-full object-cover object-top sm:h-[248px]"
            />
          </div>
        </div>

        <div className="overflow-y-auto overscroll-contain px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-5 sm:px-9 sm:pb-10 sm:pt-7">
          <p className="flex flex-wrap items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
            <span className="text-accent-deep">{project.index}</span>
            <span className="h-px w-5 bg-line" aria-hidden="true" />
            {project.domain}
            <span className="text-faint">·</span>
            {project.year}
          </p>

          <h2
            id={titleId}
            className="mt-3 text-[2rem] font-bold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[2.6rem]"
          >
            {project.title}
          </h2>
          <p className="mt-1.5 text-[15px] font-medium text-muted">{project.subtitle}</p>
          <p className="mt-4 max-w-[68ch] text-[15.5px] leading-relaxed text-muted">
            {project.overview}
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark group h-11 flex-1 px-5 text-sm sm:flex-none"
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
              className="btn-light h-11 flex-1 px-5 text-sm sm:flex-none"
            >
              <GithubIcon className="h-4 w-4" />
              View source
              <ExternalLink className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            </a>
          </div>

          <dl className="mt-7 grid grid-cols-3 gap-3 rounded-2xl border border-line bg-white px-4 py-4 sm:px-6">
            {project.proof.map((item) => (
              <div key={item.label} className="flex flex-col">
                <dt className="order-2 mt-1.5 text-[11px] leading-snug text-muted sm:text-xs">
                  {item.label}
                </dt>
                <dd className="order-1 text-lg font-bold leading-none tracking-[-0.02em] text-ink sm:text-2xl">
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
            <ul className="mt-3 space-y-3">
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
                  className="rounded-2xl border border-line bg-white p-4 sm:p-5"
                >
                  <span className="font-mono text-[11px] font-medium text-accent-deep">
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
                <li key={item.step} className="rounded-2xl bg-ink p-4 text-paper">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    0{index + 1}
                  </span>
                  <p className="mt-2 text-[14.5px] font-bold tracking-[-0.01em]">{item.step}</p>
                  <p className="mt-1 text-xs leading-relaxed text-paper/60">{item.detail}</p>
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
