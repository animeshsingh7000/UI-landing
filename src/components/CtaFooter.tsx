import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { BlurText } from "@/components/BlurText";
import { Button } from "@/components/ui/button";
import {
  COPYRIGHT,
  CTA_BG_VIDEO,
  CTA_HEADLINE,
  CTA_HREF,
  CTA_LABEL,
  CTA_SUB,
  FOOTER_LINKS,
} from "@/lib/constants";

export function CtaFooter() {
  return (
    <section
      id="cta"
      className="relative min-h-[100vh] flex flex-col items-center justify-center overflow-hidden"
    >
      <video
        className="absolute inset-0 w-full h-full object-cover [filter:brightness(0.55)]"
        autoPlay
        loop
        muted
        playsInline
        src={CTA_BG_VIDEO}
        aria-hidden="true"
      />
      <div className="absolute top-0 inset-x-0 h-[200px] gradient-fade-t z-[1]" />
      <div className="absolute bottom-0 inset-x-0 h-[260px] gradient-fade-b z-[1]" />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center w-full px-6 py-32 md:py-40">
        <BlurText
          as="h2"
          text={CTA_HEADLINE}
          className="font-display italic text-[clamp(56px,10vw,180px)] leading-[0.88] tracking-[-0.02em] text-center max-w-[16ch]"
        />
        <motion.p
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="mt-8 font-body text-base md:text-lg text-foreground/75 max-w-xl text-center"
        >
          {CTA_SUB}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex items-center gap-3 flex-wrap justify-center"
        >
          <Button variant="hero" asChild>
            <a href={CTA_HREF}>
              {CTA_LABEL}
              <ArrowUpRight className="ml-1 size-4" />
            </a>
          </Button>
          <Button variant="heroGlass">Pricing</Button>
        </motion.div>
      </div>

      <div className="relative z-10 w-full border-t border-border/40">
        <div className="max-w-[var(--max)] mx-auto px-[var(--gutter)] py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-body text-xs text-foreground/50">
            {COPYRIGHT}
          </span>
          <nav className="flex items-center gap-6">
            {FOOTER_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-body text-xs text-foreground/50 hover:text-foreground/80 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
