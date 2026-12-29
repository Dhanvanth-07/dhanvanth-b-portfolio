import { motion } from "framer-motion";
import { Compass, Cpu, Github, Mail, ShieldCheck } from "lucide-react";
import { GlowCard } from "../components/GlowCard";
import { SectionTitle } from "../components/SectionTitle";
import { DHANVANTH_PROFILE } from "../data/dhanvanth";

const HIGHLIGHTS = [
  {
    icon: Cpu,
    title: "ECE Foundation",
    accent: "text-electric-400",
    detail: "First-year Electronics & Communication Engineering undergraduate at KPRIET.",
  },
  {
    icon: ShieldCheck,
    title: "NCC Discipline",
    accent: "text-cyber-400",
    detail: "Active NCC Cadet trained across Firing Camp and Pre-IGC Selection Camp.",
  },
  {
    icon: Github,
    title: "Open Source Mindset",
    accent: "text-electric-400",
    detail: "Sharing engineering builds and project documentation via github.com/Dhanvanth-07.",
  },
  {
    icon: Mail,
    title: "Direct Collaboration",
    accent: "text-cyber-400",
    detail: "Reachable on both personal and KPRIET college email channels.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
      <SectionTitle
        eyebrow="01 // About Me"
        title="Engineering Curiosity Meets Cadet Discipline"
        subtitle="Building a grounded foundation in Electronics & Communication Engineering while growing through National Cadet Corps training."
      />

      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <GlowCard className="h-full p-7 sm:p-8" accent="blue">
            <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-electric-400">
              <Compass className="h-4 w-4" />
              Personal &amp; Academic Overview
            </div>

            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              {DHANVANTH_PROFILE.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5 border-t border-white/10 pt-5">
              <span className="rounded-lg border border-electric-400/25 bg-electric-400/10 px-3 py-1 font-mono text-xs text-electric-400">
                KPRIET · ECE
              </span>
              <span className="rounded-lg border border-cyber-500/30 bg-cyber-500/10 px-3 py-1 font-mono text-xs text-cyber-400">
                NCC Cadet
              </span>
              <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">
                Firing Camp &amp; Pre-IGC
              </span>
            </div>
          </GlowCard>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <GlowCard className="p-5" accent={idx % 2 === 0 ? "blue" : "purple"}>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-navy-950/90">
                      <Icon className={`h-5 w-5 ${item.accent}`} />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
