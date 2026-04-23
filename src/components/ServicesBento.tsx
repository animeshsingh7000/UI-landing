import { motion } from "motion/react";
import {
  ArrowUpRight,
  Building2,
  Globe,
  Package,
  Sparkles,
  Truck,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

import { BlurText } from "@/components/BlurText";
import { SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Truck,
  Package,
  Warehouse,
  Globe,
  Building2,
  Sparkles,
};

const cardClasses = [
  "md:row-span-2 md:col-span-1 p-8 min-h-[480px]",
  "md:col-span-1 p-6 min-h-[228px]",
  "md:col-span-1 p-6 min-h-[228px]",
  "md:col-span-2 p-7 min-h-[228px]",
  "md:col-span-1 p-6 min-h-[228px]",
  "md:col-span-3 p-7 min-h-[200px]",
];

export function ServicesBento() {
  return (
    <section id="services" className="relative py-28 md:py-40">
      <div className="max-w-[var(--max)] mx-auto px-[var(--gutter)]">
        <div className="flex flex-col items-start gap-5 mb-14 md:mb-20">
          <span className="liquid-glass rounded-full px-4 py-1.5 text-xs text-foreground/80">
            What we do
          </span>
          <BlurText
            as="h2"
            text="Everything that moves. Under one roof."
            className="font-display uppercase text-[clamp(40px,6.5vw,96px)] leading-[0.95] tracking-tight max-w-[20ch]"
          />
          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-body text-base md:text-lg text-foreground/65 max-w-2xl leading-relaxed"
          >
            Six disciplines, one project lead, zero handoffs. From a studio move
            on Tuesday to a transcontinental relocation by Friday.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 md:grid-flow-dense">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Sparkles;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                  delay: (i % 3) * 0.08,
                }}
                whileHover={{ y: -4 }}
                className={cn(
                  "liquid-glass rounded-2xl relative overflow-hidden group flex flex-col",
                  cardClasses[i],
                )}
              >
                <div className="liquid-glass-strong rounded-full w-11 h-11 flex items-center justify-center mb-5">
                  <Icon className="size-5 text-foreground" strokeWidth={1.5} />
                </div>
                <h3
                  className={cn(
                    "font-display uppercase leading-[0.95] tracking-tight mb-3 max-w-[18ch]",
                    i === 0
                      ? "text-3xl md:text-5xl"
                      : "text-2xl md:text-3xl",
                  )}
                >
                  {service.title}
                </h3>
                <p className="font-body text-sm text-foreground/65 max-w-[42ch] leading-relaxed">
                  {service.body}
                </p>
                <ArrowUpRight className="absolute top-6 right-6 size-5 text-foreground/30 group-hover:text-foreground/80 transition-colors" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
