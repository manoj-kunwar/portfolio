import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "../ui/BrandIcons.jsx";
import { coverSrcSet } from "../../lib/images.js";

function hostnameOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

/**
 * Compact card used for the two secondary projects.
 */
export default function ProjectCard({ project, onOpen }) {
  const host = hostnameOf(project.liveUrl);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-white shadow-card transition duration-500 ease-smooth hover:-translate-y-1 hover:shadow-lift">
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Read the ${project.title} case study`}
        className="block w-full p-3 text-left"
        style={{ backgroundColor: project.tint }}
      >
        <span className="block overflow-hidden rounded-[18px] border border-black/5 bg-white">
          <span className="flex items-center gap-1.5 border-b border-line bg-white px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#FF5F57]" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-[#28C840]" aria-hidden="true" />
            <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-paper px-2 py-0.5 font-mono text-[9.5px] text-muted">
              {host}
            </span>
          </span>
          <img
            src={project.cover}
            srcSet={coverSrcSet(project.cover)}
            sizes="(min-width: 768px) 520px, 92vw"
            width={project.coverWidth}
            height={project.coverHeight}
            alt={project.coverAlt}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
          />
        </span>
      </button>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
        <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
          <span className="text-accent-deep">{project.index}</span>
          <span className="h-px w-4 bg-line" aria-hidden="true" />
          {project.domain} · {project.year}
        </p>

        <h3 className="mt-3 text-[1.45rem] font-bold leading-tight tracking-[-0.03em] text-ink">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.slice(0, 4).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line bg-paper/60 px-2.5 py-1 text-[11px] font-medium text-muted"
            >
              {tech}
            </li>
          ))}
          {project.tech.length > 4 && (
            <li className="rounded-full border border-line bg-paper/60 px-2.5 py-1 text-[11px] font-medium text-muted">
              +{project.tech.length - 4}
            </li>
          )}
        </ul>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-4">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold text-ink"
          >
            Read case study
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
          <div className="flex items-center gap-1.5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live site`}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink transition duration-300 hover:border-ink/25 hover:bg-paper"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code on GitHub`}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink transition duration-300 hover:border-ink/25 hover:bg-paper"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
