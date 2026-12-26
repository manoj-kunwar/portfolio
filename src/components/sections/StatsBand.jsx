import CountUp from "../ui/CountUp.jsx";
import Reveal from "../ui/Reveal.jsx";
import { stats } from "../../data/profile.js";

const CELL_BORDERS = [
  "border-line",
  "border-l border-line",
  "border-t border-line lg:border-l lg:border-t-0",
  "border-l border-t border-line lg:border-t-0",
];

const CELL_SURFACES = [
  "bg-[linear-gradient(140deg,#F7FCE8_0%,#EDF8D0_100%)]",
  "",
  "",
  "",
];

export default function StatsBand() {
  return (
    <section aria-label="Key numbers" className="relative z-20 -mt-8 pb-4 sm:-mt-12">
      <div className="container-x">
        <Reveal className="overflow-hidden rounded-[30px] border border-line bg-surface shadow-lift">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.id}
                className={`group relative px-5 py-6 transition-colors duration-500 sm:px-8 sm:py-8 ${CELL_BORDERS[index]} ${CELL_SURFACES[index]}`}
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-faint"
                >
                  / 0{index + 1}
                </span>
                <CountUp
                  value={stat.value}
                  decimals={stat.decimals ?? 0}
                  pad={stat.pad ?? 0}
                  suffix={stat.suffix ?? ""}
                  className="mt-3 block text-[2.2rem] font-bold leading-none tracking-[-0.045em] text-ink transition-transform duration-500 ease-smooth group-hover:-translate-y-0.5 sm:text-[2.9rem]"
                />
                <p className="mt-3.5 text-[13px] font-semibold leading-snug text-ink sm:text-[13.5px]">
                  {stat.label}
                </p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-muted sm:text-xs">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
