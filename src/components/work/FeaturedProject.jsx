import { ArrowUpRight, ExternalLink } from "lucide-react";
import Reveal from "../ui/Reveal.jsx";
import { GithubIcon } from "../ui/BrandIcons.jsx";
import { coverSrcSet } from "../../lib/images.js";

/**
 * Large editorial row used for the two flagship projects.
 */
export default function FeaturedProject({ project, reverse = false, onOpen }) {
  return (
    <article className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
      <Reveal className={`lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}>
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`Read the ${project.title} case study`}
          className="group relative block w-full overflow-hidden rounded-[30px] p-3 text-left sm:p-5 lg:p-6"
          style={{ backgroundColor: project.tint }}
        >
          <span className="pointer-events-none absolute left-5 top-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink backdrop-blur sm:left-8 sm:top-8">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: project.accent }}
              aria-hidden="true"
            />
            {project.domain}
          </span>

          <span className="pointer-events-none relative block overflow-hidden rounded-[20px] bg-white shadow-[0_24px_50px_-26px_rgba(18,17,15,0.4)]">
            <img
              src={project.cover}
              srcSet={coverSrcSet(project.cover)}
              sizes="(min-width: 1024px) 620px, (min-width: 640px) 82vw, 92vw"
              width={project.coverWidth}
              height={project.coverHeight}
              alt={project.coverAlt}
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full object-cover object-center transition-transform duration-700 ease-smooth group-hover:scale-[1.025]"
            />
            <span className="absolute bottom-3 right-3 hidden items-center gap-1.5 rounded-full bg-ink/90 px-3 py-1.5 text-[11.5px] font-semibold text-paper backdrop-blur transition-colors duration-300 group-hover:bg-ink sm:inline-flex">
              View case study
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </span>
        </button>
      </Reveal>

      <Reveal delay={100} className={`lg:col-span-5 ${reverse ? "lg:order-1" : ""}`}>
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <span className="text-accent-deep">{project.index}</span>
          <span className="h-px w-6 bg-line" aria-hidden="true" />
          {project.year}
        </p>

        <h3 className="mt-4 text-[2rem] font-bold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[2.35rem] lg:text-[2.55rem]">
          {project.title}
        </h3>
        <p className="mt-1.5 text-[15px] font-medium text-muted">{project.subtitle}</p>
        <p className="mt-4 text-[15.5px] leading-relaxed text-muted">{project.summary}</p>

        <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-line py-4">
          {project.proof.map((item) => (
            <div key={item.label} className="flex flex-col">
              <dt className="order-2 mt-1.5 text-[11.5px] leading-snug text-muted">{item.label}</dt>
              <dd className="order-1 text-[1.3rem] font-bold leading-none tracking-[-0.02em] text-ink sm:text-[1.4rem]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.slice(0, 5).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line bg-white px-2.5 py-1 text-[11.5px] font-medium text-muted"
            >
              {tech}
            </li>
          ))}
          {project.tech.length > 5 && (
            <li className="rounded-full border border-line bg-white px-2.5 py-1 text-[11.5px] font-medium text-muted">
              +{project.tech.length - 5}
            </li>
          )}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <button type="button" onClick={() => onOpen(project)} className="btn-dark group h-11 px-5">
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
            className="icon-btn"
            aria-label={`${project.title} live site`}
          >
            <ExternalLink className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label={`${project.title} source code on GitHub`}
          >
            <GithubIcon className="h-[18px] w-[18px]" />
          </a>
        </div>
      </Reveal>
    </article>
  );
}
