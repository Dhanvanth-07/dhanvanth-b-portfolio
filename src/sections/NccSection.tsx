import { motion } from "framer-motion";
import { Crosshair, Flag, Shield, Sparkles } from "lucide-react";
import { GlowCard } from "../components/GlowCard";
import { SectionTitle } from "../components/SectionTitle";
import { NCC_CAMPS } from "../data/dhanvanth";

const CAMP_ICONS = [Crosshair, Flag, Sparkles];

export function NccSection() {
  return (
    <section id="ncc" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
      <SectionTitle
        eyebrow="03 // NCC Journey"
        title="National Cadet Corps & Camp Experiences"
        subtitle="Building composure, focus, and collective discipline through verified NCC camps."
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="mb-8"
      >
        <GlowCard className="p-6 sm:p-7" accent="purple">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyber-500/40 bg-gradient-to-br from-cyber-600/25 to-electric-600/20 text-cyber-400 shadow-glow-purple">
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                  NCC Cadet Ethos — Unity and Discipline
                </h3>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-300">
                  Serving as an NCC Cadet alongside first-year ECE studies has reinforced time
                  management, drill accountability, and steady performance in high-focus
                  environments.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2">
              <span className="rounded-xl border border-electric-400/30 bg-electric-400/10 px-3.5 py-1.5 font-mono text-xs font-medium text-electric-400">
                Firing Camp
              </span>
              <span className="rounded-xl border border-cyber-400/30 bg-cyber-400/10 px-3.5 py-1.5 font-mono text-xs font-medium text-cyber-400">
                Pre-IGC Camp
              </span>
            </div>
          </div>
        </GlowCard>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-3">
        {NCC_CAMPS.map((camp, idx) => {
          const Icon = CAMP_ICONS[idx % CAMP_ICONS.length];
          return (
            <motion.div
              key={camp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <GlowCard
                className="h-full p-6"
                innerClassName="flex flex-col justify-between"
                accent={idx === 0 ? "blue" : "purple"}
                dashed={camp.isPlaceholder}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-navy-950/85">
                      <Icon
                        className={`h-5 w-5 ${
                          camp.isPlaceholder
                            ? "text-slate-400"
                            : idx === 0
                              ? "text-electric-400"
                              : "text-cyber-400"
                        }`}
                      />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        camp.isPlaceholder
                          ? "border-white/15 bg-white/[0.04] text-slate-400"
                          : "border-electric-400/30 bg-electric-400/10 text-electric-400"
                      }`}
                    >
                      {camp.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-white">{camp.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{camp.summary}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {camp.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-md border border-white/10 bg-navy-950/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
