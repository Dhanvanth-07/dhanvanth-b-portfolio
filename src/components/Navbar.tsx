import { useEffect, useState } from "react";
import { Github, Menu, X } from "lucide-react";
import { DHANVANTH_PROFILE } from "../data/dhanvanth";

const NAV_LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "ncc", label: "NCC" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      const offset = window.scrollY + 130;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_LINKS[i].id);
        if (section && section.offsetTop <= offset) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-electric-400/15 bg-void/85 shadow-[0_10px_40px_-20px_rgba(56,189,248,0.25)] backdrop-blur-xl"
          : "border-b border-white/[0.06] bg-void/55 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("hero");
          }}
          className="group flex items-center gap-3"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-electric-400/35 bg-gradient-to-br from-navy-800 to-void shadow-glow-blue transition-transform duration-300 group-hover:scale-105">
            <span className="font-display text-sm font-bold tracking-wider gradient-text">
              {DHANVANTH_PROFILE.monogram}
            </span>
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-electric-400 shadow-[0_0_10px_#38BDF8]" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-sm font-bold text-white transition-colors group-hover:text-electric-400">
              {DHANVANTH_PROFILE.fullName}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
              ECE · KPRIET · NCC
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-electric-400/12 text-electric-400 shadow-[inset_0_0_0_1px_rgba(56,189,248,0.28)]"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={DHANVANTH_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-cyber-500/40 bg-gradient-to-r from-electric-600/20 to-cyber-600/20 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:border-electric-400/70 hover:shadow-glow-purple"
          >
            <Github className="h-3.5 w-3.5 text-electric-400" />
            GitHub
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-navy-900/90 text-slate-200 transition-colors hover:border-electric-400/40 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-navy-950/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "border border-electric-400/35 bg-electric-400/12 text-electric-400"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <a
            href={DHANVANTH_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-electric-400/35 bg-gradient-to-r from-electric-600/25 to-cyber-600/25 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Github className="h-4 w-4 text-electric-400" />
            github.com/{DHANVANTH_PROFILE.githubUsername}
          </a>
        </div>
      )}
    </header>
  );
}
