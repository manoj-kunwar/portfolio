import { ArrowDown, ArrowUpRight, Code2, Download, Eye, MapPin, Sparkles } from "lucide-react";
import Reveal from "../ui/Reveal.jsx";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons.jsx";
import { profile } from "../../data/profile.js";
import { projects } from "../../data/projects.js";
import { coverSrcSet, profileSrcSet } from "../../lib/images.js";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ink pb-16 pt-28 text-paper sm:pt-32 lg:pb-20 lg:pt-36"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 h-[620px] w-[620px] rounded-full bg-accent/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 right-[-10%] h-[560px] w-[560px] rounded-full bg-accent/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="dark-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="dot-grid-dark pointer-events-none absolute right-8 top-28 hidden h-44 w-44 opacity-50 [mask-image:linear-gradient(to_bottom_left,black,transparent)] lg:block"
      />

      <div className="container-x relative">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Copy */}
          <div className="lg:col-span-7">
            <Reveal>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] py-1.5 pl-2.5 pr-3.5 text-[12.5px] font-medium text-paper/90 backdrop-blur transition-colors hover:border-accent/50 hover:bg-white/[0.1] sm:text-[13px]"
              >
                <span className="relative flex h-5 w-5 items-center justify-center">
                  <span className="absolute h-2 w-2 rounded-full bg-[#22C55E] animate-pulse-dot" />
                  <span className="relative h-2 w-2 rounded-full bg-[#22C55E]" />
                </span>
                {profile.availability}
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-paper/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </Reveal>

            <Reveal delay={60}>
              <h1 className="mt-7 text-[clamp(2.6rem,11.6vw,4.05rem)] font-bold leading-[0.95] tracking-[-0.05em] text-paper sm:text-[clamp(3.6rem,7.6vw,4.9rem)] lg:text-[clamp(3.9rem,5.2vw,4.95rem)]">
                {profile.hero.headline.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}{" "}
                <span className="mt-1.5 block font-serif text-[1.08em] font-normal italic leading-[0.9] tracking-[-0.02em] text-accent">
                  {profile.hero.accent}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-6 max-w-[560px] text-[16px] leading-[1.7] text-paper/65 sm:text-[17px]">
                {profile.hero.intro}
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a href="#work" className="btn-accent group h-[52px] px-5 sm:px-6">
                  See selected work
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <div className="inline-flex h-[52px] items-center rounded-full border border-white/15 bg-white/[0.04] p-1 backdrop-blur transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.07]">
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View résumé (PDF)"
                    className="inline-flex h-11 items-center gap-2 rounded-full pl-3.5 pr-3 text-[14.5px] font-semibold text-paper transition-colors duration-300 hover:bg-white/[0.09] sm:pl-4"
                  >
                    <Eye className="h-4 w-4 text-accent" aria-hidden="true" />
                    View résumé
                  </a>
                  <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-white/15" />
                  <a
                    href={profile.resumeUrl}
                    download="Manoj-Kunwar-Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Download résumé (PDF)"
                    className="inline-flex h-11 items-center gap-2 rounded-full pl-3 pr-2.5 text-[14.5px] font-semibold text-paper transition-colors duration-300 hover:bg-white/[0.09] sm:pr-3"
                  >
                    <Download className="h-4 w-4 text-paper/70" aria-hidden="true" />
                    Download
                  </a>
                </div>
                <a
                  href="#assistant"
                  className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-5 text-[15px] font-semibold text-paper transition duration-300 ease-smooth hover:-translate-y-0.5 hover:border-accent/60 hover:bg-accent/15 active:scale-[0.97] sm:px-6"
                >
                  <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                  Ask my AI
                </a>
              </div>
            </Reveal>

            <Reveal delay={210}>
              <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2.5">
                <span className="mr-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-paper/40">
                  Find me on
                </span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 text-[12.5px] font-semibold text-paper/85 transition duration-300 hover:border-white/25 hover:bg-white/[0.08] hover:text-paper"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 text-[12.5px] font-semibold text-paper/85 transition duration-300 hover:border-white/25 hover:bg-white/[0.08] hover:text-paper"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href={profile.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 text-[12.5px] font-semibold text-paper/85 transition duration-300 hover:border-white/25 hover:bg-white/[0.08] hover:text-paper"
                >
                  <Code2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  LeetCode
                </a>
                <a
                  href={profile.codechef}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 text-[12.5px] font-semibold text-paper/85 transition duration-300 hover:border-white/25 hover:bg-white/[0.08] hover:text-paper"
                >
                  <Code2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  CodeChef
                </a>
              </div>
            </Reveal>

            {/* Live products strip */}
            <Reveal delay={260}>
              <div className="mt-9 max-w-[590px]">
                <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-paper/45">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Live right now — rebuilt 2026
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 min-[460px]:grid-cols-2">
                  {projects.map((project) => (
                    <a
                      key={project.id}
                      href="#work"
                      className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-2 pr-3 transition duration-300 ease-smooth hover:-translate-y-0.5 hover:border-accent/40 hover:bg-white/[0.08]"
                    >
                      <span className="block h-[54px] w-[80px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/5">
                        <img
                          src={project.cover}
                          srcSet={coverSrcSet(project.cover)}
                          sizes="80px"
                          width={project.coverWidth}
                          height={project.coverHeight}
                          alt=""
                          loading="eager"
                          decoding="async"
                          className="h-full w-full object-cover object-center transition-transform duration-500 ease-smooth group-hover:scale-105"
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5 text-[14.5px] font-bold tracking-[-0.01em] text-paper">
                          {project.title}
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#22C55E]/15 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-[#7BEFA6]">
                            <span className="h-1 w-1 rounded-full bg-[#22C55E]" aria-hidden="true" />
                            Live
                          </span>
                        </span>
                        <span className="mt-0.5 block truncate text-[11.5px] text-paper/50">
                          {project.domain}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-paper/35 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Portrait composition */}
          <Reveal delay={160} className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[380px] px-2 pb-4 pt-8 sm:max-w-[410px] lg:max-w-[420px]">
              {/* Lime glow + outline shape */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-14 h-[76%] w-[82%] -translate-x-1/2 rounded-full bg-accent/25 blur-[80px]"
              />
              <div
                aria-hidden="true"
                className="absolute right-0 top-10 h-[78%] w-[88%] rotate-3 rounded-[40px] border border-accent/45"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-1 left-4 h-16 w-16 rounded-full border-[10px] border-accent/80"
              />

              {/* Rotating availability badge */}
              <div className="absolute -top-1 right-0 z-30 h-[92px] w-[92px] sm:-right-2 sm:h-[104px] sm:w-[104px]">
                <div className="relative grid h-full w-full place-items-center rounded-full bg-paper text-ink shadow-badge">
                  <svg
                    viewBox="0 0 100 100"
                    className="badge-ring absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="badge-circle"
                        d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                      />
                    </defs>
                    <text className="fill-current font-mono text-[8.6px] font-medium uppercase">
                      <textPath href="#badge-circle" startOffset="0">
                        Open to work · Full-stack · 2027 ·
                      </textPath>
                    </text>
                  </svg>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-ink">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>

              {/* Profile card */}
              <div className="group relative -rotate-2 rounded-[34px] border border-white/10 bg-white/[0.05] p-2.5 shadow-lift backdrop-blur transition-transform duration-500 ease-smooth hover:rotate-0">
                <div className="relative aspect-[4/4.35] overflow-hidden rounded-[26px] bg-ink">
                  <img
                    src="/assets/manoj-profile.webp"
                    srcSet={profileSrcSet}
                    sizes="(min-width: 1024px) 410px, (min-width: 640px) 430px, 84vw"
                    width="941"
                    height="1672"
                    alt="Manoj Kunwar, full-stack engineer"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_36%] transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink via-ink/50 to-transparent"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-ink/70 px-3 py-1.5 text-[11.5px] font-semibold text-paper backdrop-blur">
                    <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    Vadodara, India
                  </span>

                  <div className="absolute bottom-3 left-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink/80 px-3.5 py-2.5 backdrop-blur-md">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/15 text-accent">
                      <Code2 className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[17px] font-bold leading-none tracking-tight text-paper">
                        900<span className="text-accent">+</span>
                      </span>
                      <span className="mt-1 block text-[11px] font-medium leading-none text-paper/60">
                        DSA problems solved
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 px-3 pb-1.5 pt-4">
                  <div className="min-w-0">
                    <p className="text-[19px] font-bold tracking-[-0.02em] text-paper">
                      Manoj Kunwar
                    </p>
                    <p className="mt-0.5 truncate text-[12.5px] text-paper/55 sm:text-[13px]">
                      Full-Stack Engineer · Class of &apos;27
                    </p>
                  </div>
                  <a
                    href="#about"
                    aria-label="More about Manoj"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-ink transition duration-300 hover:bg-accent-light active:scale-95"
                  >
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
