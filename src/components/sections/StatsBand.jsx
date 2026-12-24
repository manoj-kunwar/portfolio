import CountUp from "../ui/CountUp.jsx";
import Reveal from "../ui/Reveal.jsx";
import { stats } from "../../data/profile.js";

const CELL_BORDERS = [
  "",
  "border-l border-line",
  "border-t border-line lg:border-l lg:border-t-0",
  "border-l border-t border-line lg:border-t-0",
];

export default function StatsBand() {
  return (
    <section aria-label="Key numbers" className="relative z-10 pb-6">
      <div className="container-x">
        <Reveal className="grid grid-cols-2 overflow-hidden rounded-[28px] border border-line bg-white shadow-card lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={stat.id} className={`px-5 py-6 sm:px-8 sm:py-8 ${CELL_BORDERS[index]}`}>
              <CountUp
                value={stat.value}
                decimals={stat.decimals ?? 0}
                pad={stat.pad ?? 0}
                suffix={stat.suffix ?? ""}
                className="block text-[2.05rem] font-bold leading-none tracking-[-0.04em] text-ink sm:text-[2.6rem]"
              />
              <p className="mt-3 text-[13px] font-semibold leading-snug text-ink sm:text-[13.5px]">
                {stat.label}
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-muted sm:text-xs">
                {stat.detail}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
