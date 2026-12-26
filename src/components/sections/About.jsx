import { ArrowUpRight, Award, GraduationCap, MapPin, PenTool, Rocket, Zap } from "lucide-react";
import SectionHeading from "../ui/SectionHeading.jsx";
import Reveal from "../ui/Reveal.jsx";
import { certifications, education, profile } from "../../data/profile.js";

const VALUE_ICONS = [Zap, PenTool, Rocket];

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            index="02"
            label="About"
            title={
              <>
                Engineer by training,{" "}
                <em className="font-serif font-normal italic tracking-[-0.02em] text-accent-deep">
                  builder
                </em>{" "}
                by habit.
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Portrait + education */}
          <div className="lg:col-span-5">
            <Reveal className="relative">
              <div
                aria-hidden="true"
                className="absolute -left-3 -top-3 h-20 w-20 rounded-[26px] border border-accent-deep/25 bg-accent-soft"
              />
              <div className="relative overflow-hidden rounded-[32px] border border-line bg-paper-2 shadow-card">
                <img
                  src="/assets/manoj-about.webp"
                  width="941"
                  height="1672"
                  alt="Portrait of Manoj Kunwar, full-stack engineer"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[5/4.6] w-full object-cover object-[50%_30%] sm:aspect-[5/4.2]"
                />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl border border-white/60 bg-white/95 px-3.5 py-3 shadow-card backdrop-blur-md sm:inset-x-4 sm:bottom-4">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-accent">
                      <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[13px] font-bold leading-tight text-ink">
                        {profile.location}
                      </p>
                      <p className="text-[11.5px] text-muted">Originally from {profile.hometown}</p>
                    </div>
                  </div>
                  <span className="hidden shrink-0 rounded-full bg-accent-soft px-3 py-1.5 text-[11px] font-bold text-accent-deep sm:inline-flex">
                    Open to remote
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="card mt-4 p-5 shadow-card sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ink text-accent">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-faint">
                      Education · {education.period}
                    </p>
                    <h3 className="mt-1.5 text-[17px] font-bold leading-snug tracking-[-0.02em] text-ink">
                      {education.degree}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {education.school} · {education.location}
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                  <span className="rounded-full bg-accent-soft px-3 py-1.5 text-[12px] font-bold text-accent-deep">
                    CGPA {education.cgpa}
                  </span>
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-full border border-line bg-paper/60 px-3 py-1.5 text-[11.5px] font-medium text-muted"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Story, values and credentials */}
          <div className="lg:col-span-7 lg:pl-2">
            <Reveal>
              <p className="max-w-[34ch] text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.035em] text-ink sm:max-w-[42ch] sm:text-[2.15rem]">
                {profile.about.lead}
              </p>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-6 space-y-4">
                {profile.about.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="max-w-[62ch] text-[15.5px] leading-[1.75] text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {profile.about.values.map((value, index) => {
                  const Icon = VALUE_ICONS[index];
                  return (
                    <div
                      key={value.title}
                      className="group rounded-[22px] border border-line bg-white p-4 transition duration-500 ease-smooth hover:-translate-y-1 hover:border-ink/15 hover:shadow-card sm:p-5"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent-deep transition-colors duration-500 group-hover:bg-ink group-hover:text-accent">
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-[14.5px] font-bold leading-snug tracking-[-0.01em] text-ink">
                        {value.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{value.body}</p>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-10">
                <p className="flex items-center gap-2.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-faint">
                  <Award className="h-4 w-4 text-accent-deep" aria-hidden="true" />
                  Certifications &amp; credentials
                </p>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {certifications.map((cert) => (
                    <li key={cert.id} className="h-full">
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex h-full flex-col rounded-[22px] border border-line bg-white p-4 transition duration-300 ease-smooth hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-card sm:p-5"
                      >
                        <span className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-deep">
                            {cert.issuer}
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="mt-2 text-[13.5px] font-bold leading-snug tracking-[-0.01em] text-ink">
                          {cert.title}
                        </span>
                        <span className="mt-1.5 flex-1 text-[12px] leading-relaxed text-muted">
                          {cert.note}
                        </span>
                        <span className="mt-3 text-[11.5px] font-semibold text-ink underline-offset-4 group-hover:underline">
                          View credential
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
