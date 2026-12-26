import { Home, Layers, Mail, Sparkles, UserRound } from "lucide-react";
import { dockLinks, dockSectionMap } from "../../data/profile.js";

const ICONS = {
  home: Home,
  layers: Layers,
  sparkles: Sparkles,
  user: UserRound,
  mail: Mail,
};

/** App-style floating tab bar shown on mobile screens. */
export default function MobileDock({ activeSection = "home" }) {
  const activeTab = dockSectionMap[activeSection] ?? "home";

  return (
    <nav
      aria-label="Mobile navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.8rem,env(safe-area-inset-bottom))] pt-2 md:hidden"
    >
      <div className="pointer-events-auto mx-auto flex max-w-[360px] items-center gap-1 rounded-full border border-white/10 bg-ink/95 p-1.5 shadow-dock backdrop-blur-xl">
        {dockLinks.map((item) => {
          const Icon = ICONS[item.icon];
          const isActive = activeTab === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? "page" : undefined}
              className={`flex h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-[10px] font-semibold tracking-wide transition-colors duration-300 ${
                isActive
                  ? "bg-accent text-ink"
                  : "text-paper/60 active:text-paper"
              }`}
            >
              <Icon
                className="h-[18px] w-[18px]"
                strokeWidth={isActive ? 2.4 : 2}
                aria-hidden="true"
              />
              {item.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
