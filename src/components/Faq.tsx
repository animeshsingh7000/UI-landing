import { motion } from "motion/react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { BlurText } from "@/components/BlurText";
import { CTA_HREF, FAQ_ITEMS } from "@/lib/constants";

export function Faq() {
  return (
    <section id="faq" className="relative py-28 md:py-40">
      <div className="max-w-[var(--max)] mx-auto px-[var(--gutter)] grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-16">
        <div className="md:sticky md:top-24 md:self-start flex flex-col gap-6 items-start">
          <span className="liquid-glass rounded-full px-4 py-1.5 text-xs text-foreground/80">
            FAQ
          </span>
          <BlurText
            as="h2"
            text="Frequently asked."
            className="font-display uppercase text-5xl md:text-6xl leading-[0.9] tracking-tight"
          />
          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-body text-foreground/65 max-w-[36ch] leading-relaxed"
          >
            What clients actually ask us before signing off. If it's not here,
            write to us — we answer personally, usually the same afternoon.
          </motion.p>
          <Button variant="heroGlass" asChild>
            <a href={CTA_HREF}>Get in touch</a>
          </Button>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {FAQ_ITEMS.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-border/40">
              <AccordionTrigger className="font-display uppercase text-lg md:text-xl tracking-tight py-6 hover:no-underline data-[state=open]:text-primary">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="font-body text-foreground/70 text-[15px] leading-relaxed pb-6 max-w-[60ch]">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
