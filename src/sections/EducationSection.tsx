import { motion } from "framer-motion";
import { GraduationCap, Sparkles } from "lucide-react";
import { GlowCard } from "../components/GlowCard";
import { SectionTitle } from "../components/SectionTitle";
import { EDUCATION_LIST } from "../data/dhanvanth";

export function EducationSection() {
  return (
    <section id="education" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
      <SectionTitle
        eyebrow="02 // Education"
        title="Academic Foundation at KPRIET"
        subtitle="Verified undergraduate engineering details alongside a placeholder slot for earlier school credentials."
      />

      <div className="relative space-y-6 border-l border-electric-400/30 pl-6 sm:pl-8">
        {EDUCATION_LIST.map((edu, idx) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="relative"
          >
            <span
              className={`absolute -left-[33px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-void sm:-left-[41px] ${
                edu.isPlaceholder
                  ? "border-slate-500"
                  : "border-electric-400 shadow-[0_0_12px_rgba(56,189,248,0.85)]"
              }`}
            />

            <GlowCard
              className="p-6 sm:p-7"
              accent={edu.isPlaceholder ? "purple" : "blue"}
              dashed={edu.isPlaceholder}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-electric-400">
                    {edu.isPlaceholder ? (
                      <Sparkles className="h-4 w-4 text-cyber-400" />
                    ) : (
                      <GraduationCap className="h-4 w-4" />
                    )}
                    <span>{edu.period}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-cyber-400">{edu.institution}</p>
                </div>

                <span
                  className={`rounded-full border px-3 py-1 font-mono text-xs font-medium ${
                    edu.isPlaceholder
                      ? "border-white/15 bg-white/[0.04] text-slate-400"
                      : "border-electric-400/35 bg-electric-400/10 text-electric-400"
                  }`}
                >
                  {edu.status}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">{edu.summary}</p>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {edu.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 bg-navy-950/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </GlowCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
