import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading.jsx";
import Reveal from "../ui/Reveal.jsx";
import FeaturedProject from "../work/FeaturedProject.jsx";
import { GithubIcon } from "../ui/BrandIcons.jsx";
import { projects } from "../../data/projects.js";
import { profile } from "../../data/profile.js";

export default function Work({ onOpenProject }) {
  return (
    <section id="work" className="section-pad relative">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            index="01"
            label="Selected work"
            title={
              <>
                Two live products.{" "}
                <em className="font-serif font-normal italic tracking-[-0.02em] text-accent-deep">
                  Zero demos.
                </em>
              </>
            }
            description="CareOS and Wanderlust — both rebuilt end to end in 2026, both open source and both running in production today. Open either case study for the engineering decisions behind them."
            action={
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light group h-12 w-fit px-5 text-sm"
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
          {projects.map((project, index) => (
            <FeaturedProject
              key={project.id}
              project={project}
              reverse={index % 2 === 1}
              onOpen={onOpenProject}
            />
          ))}
        </div>

        <Reveal className="mt-16 sm:mt-20">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-5 rounded-[30px] border border-line bg-surface px-6 py-7 transition duration-500 ease-smooth hover:-translate-y-1 hover:border-ink/20 hover:shadow-card sm:flex-row sm:items-center sm:justify-between sm:px-9 sm:py-8"
          >
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-paper transition-colors duration-500 group-hover:bg-accent group-hover:text-ink">
                <GithubIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
                  Always building
                </p>
                <p className="mt-1.5 text-[1.3rem] font-bold leading-snug tracking-[-0.03em] text-ink sm:text-[1.55rem]">
                  More experiments, notes and older builds live on GitHub.
                </p>
              </div>
            </div>
            <span className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full border border-line bg-white px-5 text-sm font-semibold text-ink transition duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper sm:self-auto">
              @manoj-kunwar
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
