import { useEffect, useState } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import Logo from "../ui/Logo.jsx";
import { navLinks, profile } from "../../data/profile.js";
import useScrollProgress from "../../hooks/useScrollProgress.js";

export default function Header({ activeSection = "home" }) {
  const [scrolled, setScrolled] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`container-x !px-0 transition-transform duration-500 ease-smooth ${
          scrolled ? "translate-y-0" : ""
        }`}
      >
        <div
          className={`relative flex h-[58px] items-center justify-between gap-3 overflow-hidden rounded-full border px-2.5 pl-3.5 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 sm:pl-4 ${
            scrolled
              ? "border-white/15 bg-ink/95 shadow-dock"
              : "border-white/10 bg-ink/85"
          }`}
        >
          <a
            href="#home"
            aria-label="Manoj Kunwar — back to top"
            className="shrink-0 rounded-xl"
          >
            <Logo />
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.04] p-1 md:flex"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors duration-300 lg:px-4 lg:text-[13.5px] ${
                    isActive
                      ? "bg-accent text-ink"
                      : "text-paper/65 hover:bg-white/10 hover:text-paper"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={profile.resumeUrl}
              download="Manoj-Kunwar-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download résumé (PDF)"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 text-[13px] font-semibold text-paper transition-colors duration-300 hover:border-white/30 hover:bg-white/10 sm:px-4"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span className="hidden lg:inline">Résumé</span>
            </a>
            <a
              href="#contact"
              className="hidden h-10 items-center gap-1.5 rounded-full bg-accent px-4 text-[13px] font-bold text-ink transition-colors duration-300 hover:bg-accent-light lg:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-x-6 bottom-0 h-[2px] origin-left rounded-full bg-accent"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </div>
    </header>
  );
}
