import { ArrowUpRight, Award, Code2 } from "lucide-react";
import SectionHeading from "../ui/SectionHeading.jsx";
import Reveal from "../ui/Reveal.jsx";
import CountUp from "../ui/CountUp.jsx";
import {
  achievementHighlight,
  codingProfiles,
  codingStats,
  timeline,
} from "../../data/journey.js";

export default function Journey() {
  return (
    <section id="journey" className="section-pad border-y border-line bg-paper-2/50">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            index="03"
            label="Journey"
            title={
              <>
                Learning, building,{" "}
                <em className="font-serif font-normal italic tracking-[-0.02em] text-accent-deep">
                  shipping.
                </em>
              </>
            }
            description="From my first line of C to production systems used by real people — here is the short version."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Timeline */}
          <ol className="space-y-3.5 lg:col-span-6">
            {timeline.map((item, index) => {
              const isNow = index === timeline.length - 1;
              return (
                <Reveal
                  as="li"
                  key={item.id}
                  delay={index * 70}
                  className={`rounded-[26px] border p-5 sm:p-6 ${
                    isNow
                      ? "border-accent/35 bg-[linear-gradient(135deg,#FFFFFF_35%,#FFF1EB)]"
                      : "border-line bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent-deep">
                      {isNow && (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                      )}
                      {item.kicker}
                    </span>
                    <span className="rounded-full border border-line bg-paper/70 px-3 py-1 font-mono text-[11.5px] font-semibold text-ink">
                      {item.year}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[1.15rem] font-bold leading-snug tracking-[-0.02em] text-ink sm:text-[1.28rem]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line bg-white px-2.5 py-1 text-[11px] font-medium text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </ol>

          {/* Competitive programming */}
          <Reveal delay={120} className="lg:col-span-6">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[32px] bg-ink p-5 text-paper sm:p-7 lg:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/25 blur-[80px]"
              />
              <div
                aria-hidden="true"
                className="dark-grid pointer-events-none absolute right-6 top-6 h-28 w-28 opacity-30 [mask-image:linear-gradient(to_bottom_left,black,transparent)]"
              />

              <div className="relative">
                <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper/50">
                  <Code2 className="h-4 w-4 text-accent" aria-hidden="true" />
                  Competitive programming
                </p>
                <h3 className="mt-3 text-[1.9rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-[2.25rem]">
                  Problem solver by{" "}
                  <em className="font-serif font-normal italic tracking-[-0.02em] text-accent">
                    habit.
                  </em>
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/60">
                  955+ problems solved across LeetCode, GeeksforGeeks, HackerRank,
                  Codeforces and CodeChef. Contest ratings and a daily streak keep the
                  fundamentals sharp.
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-2.5">
                  {codingStats.map((stat) => (
                    <div
                      key={stat.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.05] p-4"
                    >
                      <dt className="sr-only">{stat.label}</dt>
                      <dd>
                        <CountUp
                          value={stat.value}
                          suffix={stat.suffix ?? ""}
                          className="block text-[1.9rem] font-bold leading-none tracking-[-0.03em] text-paper"
                        />
                        <span className="mt-2 block text-[12.5px] font-semibold leading-snug text-paper/90">
                          {stat.label}
                        </span>
                        <span className="mt-1 block text-[11px] leading-relaxed text-paper/55">
                          {stat.detail}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-3 flex items-center gap-3 rounded-2xl border border-accent/25 bg-accent/10 px-4 py-3 text-[12.5px] font-semibold leading-snug text-paper/90">
                  <Award className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {achievementHighlight}
                </p>

                <p className="mt-7 font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper/55">
                  Find me on
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2 min-[440px]:grid-cols-2">
                  {codingProfiles.map((profileLink) => (
                    <li key={profileLink.name}>
                      <a
                        href={profileLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`${profileLink.name} — ${profileLink.handle}`}
                        className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 transition duration-300 hover:border-white/25 hover:bg-white/[0.08]"
                      >
                        <span
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/[0.07] font-mono text-[9.5px] font-bold"
                          style={{ color: profileLink.color }}
                          aria-hidden="true"
                        >
                          {profileLink.monogram}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-paper/85">
                          {profileLink.name}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-paper/35 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
