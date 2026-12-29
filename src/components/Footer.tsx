import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { DHANVANTH_PROFILE } from "../data/dhanvanth";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-navy-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="font-display text-lg font-bold gradient-text">
              {DHANVANTH_PROFILE.fullName}
            </span>
            <span className="rounded-full border border-electric-400/30 bg-electric-400/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-electric-400">
              ECE · KPRIET · NCC
            </span>
          </div>
          <p className="mt-1.5 text-xs text-slate-400">
            First-Year Electronics &amp; Communication Engineering Student · NCC Cadet (Firing &amp; Pre-IGC Camps)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={DHANVANTH_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-navy-900/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-electric-400/50 hover:text-electric-400"
          >
            <Linkedin className="h-3.5 w-3.5" />
            LinkedIn
          </a>
          <a
            href={DHANVANTH_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-navy-900/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyber-400/50 hover:text-cyber-400"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
          <a
            href={`mailto:${DHANVANTH_PROFILE.personalEmail}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-navy-900/80 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-electric-400/50 hover:text-white"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-xl border border-electric-400/30 bg-electric-400/10 px-3.5 py-2 text-xs font-semibold text-electric-400 transition-all hover:bg-electric-400/20"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </button>
        </div>
      </div>

      <div className="border-t border-white/[0.05] px-4 py-4 text-center text-[11px] text-slate-500">
        © {new Date().getFullYear()} {DHANVANTH_PROFILE.fullName}. Built with React, Vite &amp; Tailwind CSS.
      </div>
    </footer>
  );
}
