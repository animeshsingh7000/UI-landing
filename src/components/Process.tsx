import { motion } from "motion/react";

import { BlurText } from "@/components/BlurText";
import { PROCESS_STEPS } from "@/lib/constants";

export function Process() {
  return (
    <section id="process" className="relative py-28 md:py-40">
      <div className="max-w-[var(--max)] mx-auto px-[var(--gutter)]">
        <div className="flex flex-col items-start gap-5 mb-16">
          <span className="liquid-glass rounded-full px-4 py-1.5 text-xs text-foreground/80">
            How it works
          </span>
          <BlurText
            as="h2"
            text="Brief. Plan. Move. Settle."
            className="font-display uppercase text-[clamp(36px,5.5vw,80px)] leading-[0.95] tracking-tight max-w-[22ch]"
          />
          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-body text-base md:text-lg text-foreground/65 max-w-2xl leading-relaxed"
          >
            Four steps that turn chaos into a choreography. No buried change
            orders, no mystery fees.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-0 relative">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.12,
              }}
              className="relative px-6 md:px-8 py-10 md:py-14 flex flex-col gap-4 items-start"
            >
              <span className="font-display text-[96px] md:text-[140px] leading-none text-primary/25 -mb-6 select-none">
                {step.n.padStart(2, "0")}
              </span>
              <h3 className="font-display uppercase text-2xl md:text-3xl tracking-tight">
                {step.title}
              </h3>
              <p className="font-body text-sm text-foreground/65 leading-relaxed max-w-[30ch]">
                {step.body}
              </p>
              {i < PROCESS_STEPS.length - 1 && (
                <div
                  aria-hidden
                  className="hidden md:block absolute top-20 -right-px h-px w-full bg-gradient-to-r from-border via-border to-transparent"
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
