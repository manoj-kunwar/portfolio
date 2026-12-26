import { ArrowUp, Mail, MapPin } from "lucide-react";
import Logo from "../ui/Logo.jsx";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "../ui/BrandIcons.jsx";
import { navLinks, profile } from "../../data/profile.js";
import { scrollToSection } from "../../lib/scroll.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-40 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="dark-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
      />

      <div className="container-x relative pb-28 pt-14 md:pb-10 md:pt-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xs">
            <a href="#home" aria-label="Manoj Kunwar — back to top" className="inline-block rounded-xl">
              <Logo />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-paper/60">
              Full-stack engineer building fast, reliable web products — from database
              schema to production.
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper/50">
              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Vadodara, India · Open to remote
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] sm:gap-x-10 xl:gap-x-16">
            <div>
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-paper/40">
                Explore
              </p>
              <ul className="mt-3.5 space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className="text-sm font-medium text-paper/65 transition-colors hover:text-accent"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-paper/40">
                Elsewhere
              </p>
              <ul className="mt-3.5 space-y-2.5">
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-paper/65 transition-colors hover:text-accent"
                  >
                    <GithubIcon className="h-4 w-4" /> GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-paper/65 transition-colors hover:text-accent"
                  >
                    <LinkedinIcon className="h-4 w-4" /> LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={profile.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-paper/65 transition-colors hover:text-accent"
                  >
                    LeetCode
                  </a>
                </li>
                <li>
                  <a
                    href={profile.codechef}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-paper/65 transition-colors hover:text-accent"
                  >
                    CodeChef
                  </a>
                </li>
                <li>
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-paper/65 transition-colors hover:text-accent"
                  >
                    <WhatsappIcon className="h-4 w-4" /> WhatsApp
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 sm:min-w-[210px]">
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-paper/40">
                Say hello
              </p>
              <ul className="mt-3.5 space-y-2.5">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-paper/65 transition-colors hover:text-accent"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${profile.phoneRaw}`}
                    className="text-sm font-medium text-paper/65 transition-colors hover:text-accent"
                  >
                    {profile.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-paper/65 transition-colors hover:text-accent"
                  >
                    View résumé (PDF)
                  </a>
                </li>
                <li>
                  <a
                    href={profile.resumeUrl}
                    download="Manoj-Kunwar-Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-paper/65 transition-colors hover:text-accent"
                  >
                    Download résumé (PDF)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none mt-12 select-none overflow-hidden whitespace-nowrap text-[calc((100vw-40px)/7.72)] font-bold leading-[0.78] tracking-[-0.06em] text-white/[0.07] sm:text-[calc((100vw-64px)/7.72)] lg:text-[min(150px,calc((100vw-80px)/7.72))]"
        >
          MANOJ KUNWAR
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-paper/45">
            © {year} Manoj Kunwar. Built with React, Vite &amp; Tailwind CSS.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="group inline-flex items-center gap-2.5 self-start text-xs font-semibold text-paper/65 transition-colors hover:text-accent sm:self-auto"
          >
            Back to top
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.04] transition duration-300 group-hover:-translate-y-0.5 group-hover:border-accent/50 group-hover:text-accent">
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
