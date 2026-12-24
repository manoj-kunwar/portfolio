import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading.jsx";
import Reveal from "../ui/Reveal.jsx";
import FeaturedProject from "../work/FeaturedProject.jsx";
import ProjectCard from "../work/ProjectCard.jsx";
import { GithubIcon } from "../ui/BrandIcons.jsx";
import { otherRepos, projects } from "../../data/projects.js";
import { profile } from "../../data/profile.js";

export default function Work({ onOpenProject }) {
  const featured = projects.filter((project) => project.featured);
  const more = projects.filter((project) => !project.featured);

  return (
    <section id="work" className="section-pad relative">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            index="01"
            label="Selected work"
            title={
              <>
                Work that ships &amp;{" "}
                <em className="font-serif font-normal italic tracking-[-0.02em] text-accent-deep">
                  scales.
                </em>
              </>
            }
            description="Four production products — a telemedicine platform, a rental marketplace, a jobs portal and a community platform. Each one is live, open-source and built end to end."
            action={
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light group h-11 w-fit px-5 text-sm"
              >
                <GithubIcon className="h-4 w-4" />
                More on GitHub
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            }
          />
        </Reveal>

        <div className="mt-12 space-y-16 sm:mt-16 lg:space-y-24">
          {featured.map((project, index) => (
            <FeaturedProject
              key={project.id}
              project={project}
              reverse={index % 2 === 1}
              onOpen={onOpenProject}
            />
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:mt-20 md:grid-cols-2 lg:gap-6">
          {more.map((project, index) => (
            <Reveal key={project.id} delay={index * 90} className="h-full">
              <ProjectCard project={project} onOpen={onOpenProject} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 sm:mt-12">
          <div className="rounded-[28px] border border-line bg-white/60 p-5 sm:p-7">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="text-lg font-bold tracking-[-0.02em] text-ink">
                More experiments on GitHub
              </h3>
              <p className="text-sm text-muted">
                Always building something — currently exploring AI-powered apps.
              </p>
            </div>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-3">
              {otherRepos.map((repo) => (
                <li key={repo.name}>
                  <a
                    href={repo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col rounded-2xl border border-line bg-white px-4 py-4 transition duration-300 ease-smooth hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-card"
                  >
                    <span className="flex items-center justify-between gap-2 text-[14.5px] font-bold tracking-[-0.01em] text-ink">
                      {repo.name}
                      <ArrowUpRight
                        className="h-4 w-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
                      {repo.description}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
