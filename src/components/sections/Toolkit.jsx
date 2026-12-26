import { useRef, useState } from "react";
import { Cloud, Cpu, Database, MonitorSmartphone, Server, Sparkles } from "lucide-react";
import { skillGroups } from "../../data/skills.js";

const GROUP_ICONS = {
  monitor: MonitorSmartphone,
  sparkles: Sparkles,
  server: Server,
  database: Database,
  cloud: Cloud,
  cpu: Cpu,
};

export default function Toolkit() {
  const [activeId, setActiveId] = useState(skillGroups[0].id);
  const tabsRef = useRef([]);
  const active = skillGroups.find((group) => group.id === activeId) ?? skillGroups[0];
  const ActiveIcon = GROUP_ICONS[active.icon];

  const onTabKeyDown = (event, index) => {
    const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();

    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (index + 1) % skillGroups.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (index - 1 + skillGroups.length) % skillGroups.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = skillGroups.length - 1;
    }

    setActiveId(skillGroups[next].id);
    tabsRef.current[next]?.focus();
  };

  return (
    <section id="stack" className="section-pad relative">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[32px] bg-ink px-5 py-10 text-paper sm:rounded-[40px] sm:px-10 sm:py-12 lg:px-14 lg:py-16">
          {/* Ambient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-accent/25 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="dark-grid pointer-events-none absolute right-8 top-8 hidden h-40 w-40 opacity-35 [mask-image:linear-gradient(to_bottom_left,black,transparent)] lg:block"
          />

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Heading + tabs */}
            <div className="min-w-0 lg:col-span-4">
              <p className="eyebrow !text-paper/55">
                <span className="text-accent">04</span>
                <span className="h-px w-6 bg-current opacity-40" aria-hidden="true" />
                Stack
              </p>
              <h2 className="mt-4 text-[2.15rem] font-bold leading-[1.03] tracking-[-0.035em] sm:text-5xl lg:text-[3.3rem]">
                The{" "}
                <em className="font-serif font-normal italic tracking-[-0.02em] text-accent">
                  toolkit.
                </em>
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-paper/60 sm:text-base">
                The languages, frameworks and infrastructure I use to turn an idea into
                a running product.
              </p>

              <div
                role="tablist"
                aria-label="Skill categories"
                className="no-scrollbar mt-7 flex w-full touch-pan-x gap-1.5 overflow-x-auto pb-1.5 lg:mt-9 lg:flex-col lg:overflow-visible lg:pb-0"
              >
                {skillGroups.map((group, index) => {
                  const isActive = group.id === activeId;
                  return (
                    <button
                      key={group.id}
                      ref={(el) => {
                        tabsRef.current[index] = el;
                      }}
                      id={`skill-tab-${group.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`skill-panel-${group.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveId(group.id)}
                      onKeyDown={(event) => onTabKeyDown(event, index)}
                      className={`inline-flex shrink-0 items-center justify-between gap-4 rounded-full px-4 py-2.5 text-left text-sm font-semibold transition duration-300 ease-smooth lg:w-full lg:rounded-2xl lg:px-4 lg:py-3 ${
                        isActive
                          ? "bg-accent text-ink shadow-[0_10px_30px_-12px_rgba(201,242,77,0.6)]"
                          : "border border-white/10 text-paper/65 hover:border-white/20 hover:bg-white/[0.06] hover:text-paper lg:border-transparent lg:hover:border-white/10"
                      }`}
                    >
                      <span className="whitespace-nowrap lg:whitespace-normal">{group.label}</span>
                      <span
                        className={`font-mono text-[10.5px] font-semibold ${
                          isActive ? "text-ink/60" : "text-paper/60"
                        }`}
                      >
                        {String(group.skills.length).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active group */}
            <div
              id={`skill-panel-${active.id}`}
              role="tabpanel"
              aria-labelledby={`skill-tab-${active.id}`}
              className="flex min-w-0 flex-col lg:col-span-8 lg:pt-1"
            >
              <div className="flex items-start gap-3.5 border-b border-white/10 pb-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/[0.07] text-accent">
                  <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[1.35rem] font-bold tracking-[-0.02em] text-paper sm:text-2xl">
                    {active.label}
                  </h3>
                  <p className="mt-1 text-sm text-paper/55">{active.blurb}</p>
                </div>
              </div>

              <ul key={active.id} className="mt-6 flex flex-wrap gap-2.5 animate-fade-in">
                {active.skills.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex max-w-full items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-left text-[14.5px] font-semibold tracking-[-0.01em] text-paper transition duration-300 ease-smooth hover:-translate-y-0.5 hover:border-accent/45 hover:bg-white/[0.09] sm:px-5 sm:text-[15.5px]"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    {skill}
                  </li>
                ))}
              </ul>

              <p className="mt-8 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.16em] text-paper/55 lg:mt-auto lg:pt-10">
                {active.id === "ai"
                  ? "LLM application toolkit — retrieval, embeddings and vector search"
                  : "Skills drawn from Manoj's coursework, projects and practice"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
