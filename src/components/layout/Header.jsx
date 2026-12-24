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
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "border-line/80 bg-paper/85 backdrop-blur-xl"
          : "border-transparent bg-paper/0"
      }`}
    >
      <div className="container-x flex h-[68px] items-center justify-between gap-3">
        <a
          href="#home"
          aria-label="Manoj Kunwar — back to top"
          className="shrink-0 rounded-xl"
        >
          <Logo />
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 rounded-full border border-line/80 bg-white/60 p-1 backdrop-blur md:flex"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors duration-300 lg:px-4 lg:text-sm ${
                  isActive
                    ? "bg-ink text-paper"
                    : "text-muted hover:bg-white hover:text-ink"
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
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-3.5 text-[13.5px] font-semibold text-ink transition-colors duration-300 hover:border-ink/25 sm:px-4"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span className="hidden lg:inline">Résumé</span>
          </a>
          <a
            href="#contact"
            className="hidden h-10 items-center gap-1.5 rounded-full bg-ink px-4 text-[13.5px] font-semibold text-paper transition-colors duration-300 hover:bg-ink-3 sm:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-accent"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
