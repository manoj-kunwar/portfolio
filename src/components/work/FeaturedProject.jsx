import { ArrowUpRight, ExternalLink } from "lucide-react";
import Reveal from "../ui/Reveal.jsx";
import { GithubIcon } from "../ui/BrandIcons.jsx";
import { coverSrcSet } from "../../lib/images.js";

/**
 * Large gallery row used for the two live products.
 */
export default function FeaturedProject({ project, reverse = false, onOpen }) {
  return (
    <article className="grid items-center gap-7 lg:grid-cols-12 lg:gap-12">
      <Reveal className={`lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}>
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`Read the ${project.title} case study`}
          className="group relative block w-full overflow-hidden rounded-[30px] p-3 text-left shadow-[0_30px_70px_-40px_rgba(11,13,12,0.55)] transition duration-500 ease-smooth hover:-translate-y-1 hover:shadow-lift sm:rounded-[36px] sm:p-5 lg:p-7"
          style={{ backgroundColor: project.tint }}
        >
          <span
            aria-hidden="true"
            className="light-grid pointer-events-none absolute inset-0 opacity-70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/50 blur-[70px]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-56 rounded-full opacity-25 blur-[70px]"
            style={{ backgroundColor: project.accent }}
          />

          <span className="relative flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink shadow-sm backdrop-blur">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: project.accent }}
                aria-hidden="true"
              />
              {project.domain}
            </span>
            <span className="hidden items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink/55 sm:inline-flex">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#22C55E] animate-pulse-dot"
                aria-hidden="true"
              />
              Live · {project.liveHost}
            </span>
          </span>

          <span className="relative mt-4 block overflow-hidden rounded-[20px] border border-black/5 bg-white shadow-[0_28px_55px_-28px_rgba(11,13,12,0.5)] sm:mt-5 sm:rounded-[24px]">
            <img
              src={project.cover}
              srcSet={coverSrcSet(project.cover)}
              sizes="(min-width: 1024px) 620px, (min-width: 640px) 82vw, 92vw"
              width={project.coverWidth}
              height={project.coverHeight}
              alt={project.coverAlt}
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full object-cover object-center transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.035]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/45 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
            <span className="absolute bottom-3.5 right-3.5 hidden translate-y-1.5 items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[11.5px] font-semibold text-paper opacity-0 shadow-badge transition duration-500 ease-smooth group-hover:translate-y-0 group-hover:opacity-100 sm:inline-flex">
              Open case study
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </span>

          <span className="relative mt-4 flex items-center justify-between gap-3 px-1 sm:mt-5">
            <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/50">
              {project.tech.slice(0, 4).join(" · ")}
            </span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-ink transition duration-300 group-hover:bg-ink group-hover:text-accent">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </span>
        </button>
      </Reveal>

      <Reveal delay={100} className={`lg:col-span-5 ${reverse ? "lg:order-1" : ""}`}>
        <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
          <span className="text-accent-deep">{project.index}</span>
          <span className="h-px w-6 bg-line" aria-hidden="true" />
          {project.year}
          <span className="text-faint">·</span>
          {project.status}
        </p>

        <h3 className="mt-4 text-[2.2rem] font-bold leading-[0.98] tracking-[-0.04em] text-ink sm:text-[2.65rem] lg:text-[2.95rem]">
          {project.title}
        </h3>
        <p className="mt-2 text-[15px] font-medium text-muted">{project.subtitle}</p>
        <p className="mt-4 max-w-[48ch] text-[15.5px] leading-relaxed text-muted">
          {project.summary}
        </p>

        <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-line py-4">
          {project.proof.map((item) => (
            <div key={item.label} className="flex flex-col">
              <dt className="order-2 mt-1.5 text-[11.5px] leading-snug text-muted">{item.label}</dt>
              <dd className="order-1 text-[1.35rem] font-bold leading-none tracking-[-0.03em] text-ink sm:text-[1.5rem]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.slice(0, 5).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line bg-white px-3 py-1 text-[11.5px] font-medium text-muted"
            >
              {tech}
            </li>
          ))}
          {project.tech.length > 5 && (
            <li className="rounded-full border border-line bg-white px-3 py-1 text-[11.5px] font-medium text-muted">
              +{project.tech.length - 5}
            </li>
          )}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="btn-dark group h-12 px-6"
          >
            Read case study
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn h-12 w-12"
            aria-label={`${project.title} live site`}
          >
            <ExternalLink className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn h-12 w-12"
            aria-label={`${project.title} source code on GitHub`}
          >
            <GithubIcon className="h-[18px] w-[18px]" />
          </a>
        </div>

        {project.liveLinks?.length > 1 && (
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] font-medium text-muted">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-faint">
              Also live
            </span>
            {project.liveLinks
              .filter((link) => link.href !== project.liveUrl)
              .map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  {link.label}
                  <ArrowUpRight className="h-3 w-3 text-faint" aria-hidden="true" />
                </a>
              ))}
          </div>
        )}
      </Reveal>
    </article>
  );
}
