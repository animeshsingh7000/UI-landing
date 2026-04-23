import { motion } from "motion/react";
import {
  Award,
  Clock,
  Leaf,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { BlurText } from "@/components/BlurText";
import { REASONS } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  Clock,
  Leaf,
  Award,
};

export function Pourquoi() {
  return (
    <section
      id="pourquoi"
      className="relative py-28 md:py-40 border-t border-border/40"
    >
      <div className="max-w-[var(--max)] mx-auto px-[var(--gutter)]">
        <div className="flex flex-col items-center text-center gap-5 mb-16">
          <span className="liquid-glass rounded-full px-4 py-1.5 text-xs text-foreground/80">
            Why us
          </span>
          <BlurText
            as="h2"
            text="The boring bits, done brilliantly."
            className="font-display uppercase text-4xl md:text-6xl leading-[0.9] max-w-[18ch] tracking-tight"
          />
          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-body text-foreground/65 max-w-xl"
          >
            The unglamorous details — insurance, timing, sustainability,
            certifications — are the ones that either save your move or ruin it.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {REASONS.map((reason, i) => {
            const Icon = iconMap[reason.icon] ?? Sparkles;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                  delay: i * 0.08,
                }}
                className="liquid-glass rounded-2xl p-7 flex flex-col gap-5 min-h-[260px]"
              >
                <div className="liquid-glass-strong rounded-full w-11 h-11 flex items-center justify-center">
                  <Icon className="size-5 text-foreground" strokeWidth={1.5} />
                </div>
                <h3 className="font-display uppercase text-xl tracking-tight">
                  {reason.title}
                </h3>
                <p className="font-body text-sm text-foreground/65 leading-relaxed">
                  {reason.body}
                </p>
                <div className="mt-auto h-px w-10 bg-gradient-to-r from-primary to-transparent" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
