import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Cpu,
  Github,
  Linkedin,
  Mail,
  Radio,
  Shield,
  Terminal,
} from "lucide-react";
import { GlowCard } from "../components/GlowCard";
import { DHANVANTH_PROFILE } from "../data/dhanvanth";

interface HeroSectionProps {
  repoCount: number;
  githubSource: "live" | "fallback";
}

export function HeroSection({ repoCount, githubSource }: HeroSectionProps) {
  const roles = DHANVANTH_PROFILE.animatedRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setDisplayedText(currentRole);
      return;
    }

    let timeoutId: number;
    if (!isDeleting && displayedText.length < currentRole.length) {
      timeoutId = window.setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 42);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayedText.length > 0) {
      timeoutId = window.setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 22);
    } else {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex, roles]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 md:pb-28 md:pt-20"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.85fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-electric-400/30 bg-navy-900/85 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-electric-400" />
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-slate-300">
              B.E. ECE · KPRIET · NCC Cadet
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="mt-6 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]"
          >
            <span className="block text-slate-200">Hi, I&apos;m</span>
            <span className="gradient-text">{DHANVANTH_PROFILE.fullName}</span>
          </motion.h1>

          {/* Animated typewriter focus bar */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-5 flex min-h-[4.25rem] items-center gap-3 rounded-xl border border-electric-400/20 bg-navy-900/80 px-4 py-3 backdrop-blur-md sm:min-h-[3.25rem]"
          >
            <Terminal className="h-4 w-4 shrink-0 text-cyber-400" />
            <span className="font-mono text-sm font-medium text-electric-400 sm:text-base">
              {displayedText}
              <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-cyber-400 align-middle" />
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {DHANVANTH_PROFILE.heroSummary}
          </motion.p>

          {/* Primary Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric-500 via-electric-600 to-cyber-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow-blue transition-all hover:-translate-y-0.5 hover:shadow-glow-purple"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 rounded-xl border border-electric-400/35 bg-navy-900/85 px-5 py-3.5 text-sm font-semibold text-slate-100 transition-all hover:border-cyber-400/60 hover:bg-navy-800"
            >
              <Mail className="h-4 w-4 text-electric-400" />
              Contact Me
            </button>

            <a
              href={DHANVANTH_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm font-medium text-slate-300 transition-colors hover:border-electric-400/50 hover:text-white"
            >
              <Github className="h-4 w-4 text-electric-400" />
              GitHub
            </a>

            <a
              href={DHANVANTH_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm font-medium text-slate-300 transition-colors hover:border-cyber-400/50 hover:text-white"
            >
              <Linkedin className="h-4 w-4 text-cyber-400" />
              LinkedIn
            </a>
          </motion.div>
        </div>

        {/* Right Side: Interactive Futuristic Engineering & NCC Telemetry Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
        >
          <GlowCard className="p-6 sm:p-7" accent="mixed">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-electric-500/25 to-cyber-500/25 text-electric-400">
                  <Radio className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-electric-400">
                    Cadet &amp; ECE Profile
                  </p>
                  <p className="font-display text-sm font-semibold text-white">
                    {DHANVANTH_PROFILE.fullName}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                Active
              </span>
            </div>

            {/* Animated Signal & Orbital Circuit Visual */}
            <div className="relative my-5 flex h-40 items-center justify-center overflow-hidden rounded-xl border border-electric-400/15 bg-void/75">
              <div className="absolute h-28 w-28 animate-[spin_18s_linear_infinite] rounded-full border border-dashed border-electric-400/35" />
              <div className="absolute h-40 w-40 animate-[spin_28s_linear_infinite_reverse] rounded-full border border-cyber-500/25" />

              <svg
                viewBox="0 0 320 100"
                className="relative z-10 h-24 w-full px-4"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="waveGrad" x1="0" y1="0" x2="320" y2="0">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="50%" stopColor="#818CF8" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 50 Q 25 18, 50 50 T 100 50 T 150 50 T 200 50 T 250 50 T 300 50 L 320 50"
                  stroke="url(#waveGrad)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="160" cy="50" r="5" fill="#38BDF8" />
                <circle cx="160" cy="50" r="12" stroke="#A855F7" strokeOpacity="0.45" />
              </svg>

              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-slate-400">
                <span>SIGNAL // ECE-01</span>
                <span>KPRIET · COIMBATORE</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/[0.08] bg-navy-950/75 p-3.5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-electric-400">
                  <Cpu className="h-3.5 w-3.5" />
                  Department
                </div>
                <div className="mt-1.5 text-sm font-semibold text-white">1st Year ECE</div>
                <div className="text-[11px] text-slate-400">KPRIET</div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-navy-950/75 p-3.5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-cyber-400">
                  <Shield className="h-3.5 w-3.5" />
                  NCC Cadet
                </div>
                <div className="mt-1.5 text-sm font-semibold text-white">2 Camps</div>
                <div className="text-[11px] text-slate-400">Firing &amp; Pre-IGC</div>
              </div>

              <div className="col-span-2 flex items-center justify-between rounded-xl border border-white/[0.08] bg-navy-950/75 px-4 py-3">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    GitHub Integration
                  </div>
                  <div className="text-sm font-semibold text-white">
                    @{DHANVANTH_PROFILE.githubUsername}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display text-lg font-bold text-electric-400">
                    {repoCount} {repoCount === 1 ? "Repo" : "Repos"}
                  </div>
                  <div className="font-mono text-[10px] text-slate-400">
                    {githubSource === "live" ? "Live GitHub Sync" : "Verified Cache"}
                  </div>
                </div>
              </div>
            </div>
          </GlowCard>
        </motion.div>
      </div>
    </section>
  );
}
