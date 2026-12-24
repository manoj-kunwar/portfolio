import { ArrowDown, ArrowUpRight, Code2, Download, MapPin, Sparkles } from "lucide-react";
import Reveal from "../ui/Reveal.jsx";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons.jsx";
import { profile } from "../../data/profile.js";
import { profileSrcSet } from "../../lib/images.js";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-10 pt-28 sm:pt-32 lg:pb-16 lg:pt-36">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[640px] bg-[radial-gradient(ellipse_at_top_right,rgba(255,90,43,0.16),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-accent/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="dot-grid absolute right-6 top-24 hidden h-44 w-44 opacity-50 [mask-image:linear-gradient(to_bottom_left,black,transparent)] lg:block"
      />

      <div className="container-x relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Copy */}
          <div className="lg:col-span-7">
            <Reveal>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-line bg-white/75 py-1.5 pl-2 pr-3 text-[12.5px] font-medium backdrop-blur transition-colors hover:border-ink/20 sm:text-[13px]"
              >
                <span className="relative flex h-5 w-5 items-center justify-center">
                  <span className="absolute h-2 w-2 rounded-full bg-[#22C55E] animate-pulse-dot" />
                  <span className="relative h-2 w-2 rounded-full bg-[#22C55E]" />
                </span>
                {profile.availability}
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </Reveal>

            <Reveal delay={60}>
              <h1 className="mt-6 text-[clamp(2.55rem,11.6vw,4rem)] font-bold leading-[0.97] tracking-[-0.045em] text-ink sm:text-[clamp(3.5rem,7.8vw,4.6rem)] lg:text-[clamp(3.9rem,5.4vw,4.85rem)]">
                {profile.hero.headline.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}{" "}
                <span className="mt-1 block font-serif text-[1.07em] font-normal italic leading-[0.9] tracking-[-0.02em] text-accent-deep">
                  {profile.hero.accent}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-6 max-w-[540px] text-[16.5px] leading-[1.65] text-muted sm:text-[17.5px]">
                {profile.hero.intro}
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a href="#work" className="btn-dark group h-[52px] px-5 sm:px-6">
                  See selected work
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={profile.resumeUrl}
                  download="Manoj-Kunwar-Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-light h-[52px] px-5 sm:px-6"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download résumé
                </a>
                <a
                  href="#assistant"
                  className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-accent/35 bg-accent-soft px-5 text-[15px] font-semibold text-ink transition duration-300 ease-smooth hover:-translate-y-0.5 hover:border-accent/60 hover:bg-[#FFDCCB] active:scale-[0.97] sm:px-6"
                >
                  <Sparkles className="h-4 w-4 text-accent-deep" aria-hidden="true" />
                  Ask my AI
                </a>
              </div>
            </Reveal>

            <Reveal delay={210}>
              <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2.5">
                <span className="mr-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-faint">
                  Find me on
                </span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-white/75 px-3 text-[12.5px] font-semibold text-ink transition duration-300 hover:border-ink/25 hover:bg-white"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-white/75 px-3 text-[12.5px] font-semibold text-ink transition duration-300 hover:border-ink/25 hover:bg-white"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href={profile.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-white/75 px-3 text-[12.5px] font-semibold text-ink transition duration-300 hover:border-ink/25 hover:bg-white"
                >
                  <Code2 className="h-3.5 w-3.5 text-accent-deep" aria-hidden="true" />
                  LeetCode
                </a>
                <a
                  href={profile.codechef}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-white/75 px-3 text-[12.5px] font-semibold text-ink transition duration-300 hover:border-ink/25 hover:bg-white"
                >
                  <Code2 className="h-3.5 w-3.5 text-accent-deep" aria-hidden="true" />
                  CodeChef
                </a>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-faint">
                <span className="text-muted">Daily stack</span>
                <span className="hidden h-px w-5 bg-line sm:block" aria-hidden="true" />
                {profile.hero.stackLine.map((item, i) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    {i > 0 && <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />}
                    {item}
                  </span>
                ))}
              </p>
            </Reveal>
          </div>

          {/* Portrait composition */}
          <Reveal delay={160} className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[390px] px-3 pb-6 pt-6 sm:max-w-[420px] lg:max-w-[430px] lg:px-2">
              {/* Orange shape behind the card */}
              <div
                aria-hidden="true"
                className="absolute right-0 top-6 h-[80%] w-[84%] rounded-[42%_58%_46%_54%/48%_44%_56%_52%] bg-accent"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-1 right-10 h-16 w-16 rounded-full border-[10px] border-ink/90"
              />

              {/* Rotating availability badge */}
              <div className="absolute -top-1 right-0 z-30 h-[92px] w-[92px] sm:-right-3 sm:h-[104px] sm:w-[104px]">
                <div className="relative grid h-full w-full place-items-center rounded-full bg-ink text-paper shadow-badge">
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
              <div className="group relative -rotate-2 rounded-[34px] border border-line bg-white p-2.5 shadow-lift transition-transform duration-500 ease-smooth hover:rotate-0">
                <div className="relative aspect-[4/4.35] overflow-hidden rounded-[26px] bg-paper-2">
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
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[11.5px] font-semibold text-ink backdrop-blur">
                    <MapPin className="h-3.5 w-3.5 text-accent-deep" aria-hidden="true" />
                    Vadodara, India
                  </span>

                  <div className="absolute bottom-3 left-3 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/95 px-3.5 py-2.5 shadow-card backdrop-blur-md">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-soft text-accent-deep">
                      <Code2 className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[17px] font-bold leading-none tracking-tight text-ink">
                        955<span className="text-accent-deep">+</span>
                      </span>
                      <span className="mt-1 block text-[11px] font-medium leading-none text-muted">
                        DSA problems solved
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 px-3 pb-1.5 pt-4">
                  <div className="min-w-0">
                    <p className="text-[19px] font-bold tracking-[-0.02em] text-ink">
                      Manoj Kunwar
                    </p>
                    <p className="mt-0.5 truncate text-[12.5px] text-muted sm:text-[13px]">
                      Full-Stack Engineer · Class of &apos;27
                    </p>
                  </div>
                  <a
                    href="#about"
                    aria-label="More about Manoj"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-ink transition duration-300 hover:bg-[#FF6E45] active:scale-95"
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
