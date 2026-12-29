import { motion } from "framer-motion";
import { Award, ShieldCheck, Sparkles, Trophy } from "lucide-react";
import { GlowCard } from "../components/GlowCard";
import { SectionTitle } from "../components/SectionTitle";
import { ACHIEVEMENTS_AND_CERTS } from "../data/dhanvanth";

export function AchievementsSection() {
  const verifiedMilestones = ACHIEVEMENTS_AND_CERTS.filter((item) => !item.isPlaceholder);
  const certificatePlaceholders = ACHIEVEMENTS_AND_CERTS.filter((item) => item.isPlaceholder);

  return (
    <section id="achievements" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
      <SectionTitle
        eyebrow="06 // Recognition"
        title="Achievements & Certifications"
        subtitle="Verified NCC milestones alongside dedicated placeholder cards reserved for upcoming certificates."
      />

      {/* Verified Milestones */}
      <div className="mb-10">
        <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-electric-400">
          <Trophy className="h-4 w-4" />
          Verified Milestones
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {verifiedMilestones.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <GlowCard className="h-full p-6" accent={idx === 0 ? "blue" : "purple"}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-electric-400/30 bg-electric-400/10 text-electric-400">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-electric-400/35 bg-electric-400/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-electric-400">
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-1 font-mono text-xs text-cyber-400">{item.issuerOrContext}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certifications Placeholders */}
      <div>
        <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyber-400">
          <ShieldCheck className="h-4 w-4" />
          Certifications Gallery (Placeholders)
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {certificatePlaceholders.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <GlowCard
                className="h-full p-6"
                innerClassName="flex flex-col justify-between"
                accent="purple"
                dashed
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {cert.badge}
                    </span>
                    <Sparkles className="h-4 w-4 text-cyber-400/70" />
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-slate-200">
                    {cert.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-slate-400">
                    {cert.issuerOrContext}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{cert.description}</p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Awaiting Official Credential
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
