import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Cpu, Shield, Sparkles } from "lucide-react";
import { GlowCard } from "../components/GlowCard";
import { SectionTitle } from "../components/SectionTitle";
import { SKILLS_LIST } from "../data/dhanvanth";

type FilterTab = "all" | "technical" | "soft";

const TABS: { id: FilterTab; label: string }[] = [
  { id: "all", label: "All Capabilities" },
  { id: "technical", label: "Technical Foundations" },
  { id: "soft", label: "NCC & Soft Skills" },
];

export function SkillsSection() {
  const [filter, setFilter] = useState<FilterTab>("all");

  const visibleSkills = SKILLS_LIST.filter((s) => filter === "all" || s.category === filter);

  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionTitle
          eyebrow="04 // Skills Matrix"
          title="Technical & Soft Skills"
          subtitle="Core ECE learning areas, GitHub workflow, and cadet-forged soft skills—presented authentically without fabricated percentage bars."
        />

        <div
          className="mb-12 inline-flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-navy-900/80 p-1.5 backdrop-blur-md"
          role="tablist"
          aria-label="Filter skill categories"
        >
          {TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active ? "text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-electric-600/45 to-cyber-600/45 shadow-[inset_0_0_0_1px_rgba(56,189,248,0.45)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleSkills.map((skill, idx) => {
          const Icon = skill.isPlaceholder
            ? Sparkles
            : skill.category === "technical"
              ? idx % 2 === 0
                ? Cpu
                : Code2
              : Shield;

          return (
            <motion.div
              key={skill.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
            >
              <GlowCard
                className="h-full p-6"
                innerClassName="flex flex-col justify-between"
                accent={skill.category === "technical" ? "blue" : "purple"}
                dashed={skill.isPlaceholder}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-navy-950/85">
                      <Icon
                        className={`h-4 w-4 ${
                          skill.isPlaceholder
                            ? "text-slate-400"
                            : skill.category === "technical"
                              ? "text-electric-400"
                              : "text-cyber-400"
                        }`}
                      />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        skill.isPlaceholder
                          ? "border-white/15 bg-white/[0.04] text-slate-400"
                          : skill.category === "technical"
                            ? "border-electric-400/30 bg-electric-400/10 text-electric-400"
                            : "border-cyber-400/30 bg-cyber-400/10 text-cyber-400"
                      }`}
                    >
                      {skill.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-white">{skill.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {skill.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-3 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  <span>{skill.category === "technical" ? "Technical Track" : "Soft / Cadet Track"}</span>
                  <span>{skill.isPlaceholder ? "Upcoming" : "Active"}</span>
                </div>
              </GlowCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
