import { motion, useInView, useMotionValue, useTransform, animate } from "motion/react";
import { useEffect, useRef } from "react";

import { BlurText } from "@/components/BlurText";
import { STATS, STATS_BG_VIDEO } from "@/lib/constants";

function parseValue(v: string) {
  const match = v.match(/^([^\d]*)([\d.,]+)(.*)$/);
  if (!match) return null;
  const num = parseFloat(match[2].replace(",", "."));
  if (Number.isNaN(num)) return null;
  return { prefix: match[1], num, suffix: match[3] };
}

function AnimatedValue({
  value,
  inView,
}: {
  value: string;
  inView: boolean;
}) {
  const parsed = parseValue(value);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toString());

  useEffect(() => {
    if (!inView || !parsed) return;
    const controls = animate(count, parsed.num, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
    });
    return controls.stop;
  }, [inView, parsed, count]);

  if (!parsed) return <span>{value}</span>;
  return (
    <span>
      {parsed.prefix}
      <motion.span>{rounded}</motion.span>
      {parsed.suffix}
    </span>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <section className="relative py-32 md:py-44 overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover [filter:saturate(0)_brightness(0.45)]"
        autoPlay
        loop
        muted
        playsInline
        poster=""
        src={STATS_BG_VIDEO}
        aria-hidden="true"
      />
      <div className="absolute top-0 inset-x-0 h-[200px] gradient-fade-t" />
      <div className="absolute bottom-0 inset-x-0 h-[200px] gradient-fade-b" />

      <div className="relative z-10 max-w-[var(--max)] mx-auto px-[var(--gutter)]">
        <div className="flex flex-col items-center text-center gap-5 mb-16">
          <span className="liquid-glass rounded-full px-4 py-1.5 text-xs text-foreground/80">
            By the numbers
          </span>
          <BlurText
            as="h2"
            text="Fifteen years. Two thousand moves. One standard."
            className="font-display uppercase text-4xl md:text-6xl leading-[0.9] max-w-[22ch] tracking-tight"
          />
        </div>

        <div
          ref={ref}
          className="liquid-glass rounded-3xl p-10 md:p-14 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 relative"
        >
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="flex flex-col items-start gap-3 relative"
            >
              <span className="font-display italic text-5xl md:text-6xl lg:text-7xl leading-none text-foreground">
                <AnimatedValue value={stat.value} inView={inView} />
              </span>
              <span className="font-body text-xs md:text-sm text-foreground/60 tracking-[0.18em] uppercase">
                {stat.label}
              </span>
              {i < STATS.length - 1 && (
                <div
                  aria-hidden
                  className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 w-px h-12 bg-border"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
