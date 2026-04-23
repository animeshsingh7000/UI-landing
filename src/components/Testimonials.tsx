import { Quote } from "lucide-react";

import { BlurText } from "@/components/BlurText";
import { TESTIMONIALS } from "@/lib/constants";

type Testimonial = (typeof TESTIMONIALS)[number];

function Card({ t }: { t: Testimonial }) {
  return (
    <article className="liquid-glass rounded-2xl p-7 w-[340px] md:w-[400px] shrink-0 flex flex-col gap-5">
      <Quote className="size-5 text-primary/70" />
      <p className="font-body text-foreground/85 italic leading-relaxed text-[15px]">
        {t.quote}
      </p>
      <div className="mt-auto flex items-center gap-3">
        <div className="size-9 rounded-full bg-gradient-to-br from-primary/60 to-secondary/60 shrink-0" />
        <div className="flex flex-col">
          <span className="font-body font-medium text-sm">{t.name}</span>
          <span className="font-body text-[11px] text-foreground/55 uppercase tracking-[0.14em]">
            {t.role}
          </span>
        </div>
      </div>
    </article>
  );
}

export function Testimonials() {
  const row1 = [...TESTIMONIALS, ...TESTIMONIALS];
  const offset = Math.ceil(TESTIMONIALS.length / 2);
  const rotated = [
    ...TESTIMONIALS.slice(offset),
    ...TESTIMONIALS.slice(0, offset),
  ];
  const row2 = [...rotated, ...rotated];

  return (
    <section id="testimonials" className="relative py-28 md:py-40">
      <div className="max-w-[var(--max)] mx-auto px-[var(--gutter)]">
        <div className="flex flex-col items-start gap-5 mb-14 md:mb-20">
          <span className="liquid-glass rounded-full px-4 py-1.5 text-xs text-foreground/80">
            Stories
          </span>
          <BlurText
            as="h2"
            text="Don't take our word for it."
            className="font-display uppercase text-[clamp(40px,6.5vw,96px)] leading-[0.95] tracking-tight max-w-[20ch]"
          />
        </div>
      </div>

      <div className="group relative mt-4 flex flex-col gap-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex gap-5 w-max animate-marquee group-hover:[animation-play-state:paused]">
          {row1.map((t, i) => (
            <Card key={`a-${i}`} t={t} />
          ))}
        </div>
        <div className="flex gap-5 w-max animate-marquee-rev group-hover:[animation-play-state:paused]">
          {row2.map((t, i) => (
            <Card key={`b-${i}`} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
