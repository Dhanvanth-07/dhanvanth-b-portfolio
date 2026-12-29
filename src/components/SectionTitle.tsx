import { motion } from "framer-motion";

interface SectionTitleProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionTitle({ eyebrow, title, subtitle }: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="mb-12"
    >
      <div className="inline-flex items-center gap-2.5 rounded-full border border-electric-400/25 bg-navy-900/80 px-3.5 py-1 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-electric-400 to-cyber-500 shadow-[0_0_8px_#38BDF8]" />
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-electric-400">
          {eyebrow}
        </span>
      </div>

      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-400">{subtitle}</p>
      )}
    </motion.div>
  );
}
