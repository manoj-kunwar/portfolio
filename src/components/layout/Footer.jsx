import { ArrowUp, Mail, MapPin } from "lucide-react";
import Logo from "../ui/Logo.jsx";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "../ui/BrandIcons.jsx";
import { navLinks, profile } from "../../data/profile.js";
import { scrollToSection } from "../../lib/scroll.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line bg-paper-2/60">
      <div className="container-x pb-28 pt-12 md:pb-10 md:pt-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xs">
            <a href="#home" aria-label="Manoj Kunwar — back to top" className="inline-block rounded-xl">
              <Logo />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Full-stack engineer building fast, reliable web products — from database
              schema to production.
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              <MapPin className="h-3.5 w-3.5 text-accent-deep" aria-hidden="true" />
              Vadodara, India · Open to remote
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] sm:gap-x-10 xl:gap-x-16">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
                Explore
              </p>
              <ul className="mt-3 space-y-2">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className="text-sm font-medium text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
                Elsewhere
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
                  >
                    <GithubIcon className="h-4 w-4" /> GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
                  >
                    <LinkedinIcon className="h-4 w-4" /> LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={profile.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
                  >
                    LeetCode
                  </a>
                </li>
                <li>
                  <a
                    href={profile.codechef}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
                  >
                    CodeChef
                  </a>
                </li>
                <li>
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
                  >
                    <WhatsappIcon className="h-4 w-4" /> WhatsApp
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 sm:min-w-[210px]">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint">
                Say hello
              </p>
              <ul className="mt-3 space-y-2">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-muted transition-colors hover:text-ink"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${profile.phoneRaw}`}
                    className="text-sm font-medium text-muted transition-colors hover:text-ink"
                  >
                    {profile.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={profile.resumeUrl}
                    download="Manoj-Kunwar-Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-muted transition-colors hover:text-ink"
                  >
                    Download résumé (PDF)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-faint">
            © {year} Manoj Kunwar. Built with React, Vite &amp; Tailwind CSS.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="group inline-flex items-center gap-2 self-start text-xs font-semibold text-muted transition-colors hover:text-ink sm:self-auto"
          >
            Back to top
            <span className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white transition duration-300 group-hover:-translate-y-0.5 group-hover:border-ink/25">
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
