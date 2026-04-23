import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  BRAND_NAME,
  CTA_HREF,
  CTA_LABEL,
  LOGO_PATH,
  NAV_ITEMS,
} from "@/lib/constants";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 40);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        data-scrolled={scrolled}
        className={cn(
          "fixed left-1/2 -translate-x-1/2 z-50 w-[min(1200px,calc(100vw-32px))]",
          "transition-[top] duration-300",
          scrolled ? "top-2" : "top-4",
        )}
      >
        <div
          className={cn(
            "liquid-glass rounded-full px-2 py-2 flex items-center justify-between gap-4",
            "transition-[backdrop-filter] duration-300",
            scrolled && "backdrop-blur-xl",
          )}
        >
          <a
            href="#top"
            className="flex items-center gap-2 pl-3 shrink-0"
            aria-label={BRAND_NAME}
          >
            <img src={LOGO_PATH} className="h-6 w-auto" alt="" />
            <span className="font-display text-lg tracking-tight uppercase">
              {BRAND_NAME}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 text-sm text-foreground/80 hover:text-foreground transition-colors font-body"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="heroSolid"
              size="sm"
              className="hidden sm:inline-flex rounded-full px-4 py-1.5 text-sm"
              asChild
            >
              <a href={CTA_HREF}>
                {CTA_LABEL}
                <ArrowUpRight className="ml-1 size-4" />
              </a>
            </Button>
            <button
              className="md:hidden liquid-glass-strong rounded-full size-10 flex items-center justify-center"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="md:hidden fixed inset-0 z-40 bg-background/80 backdrop-blur-2xl pt-24 px-6"
        >
          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display uppercase text-3xl tracking-tight py-3 border-b border-border/40"
              >
                {item.label}
              </a>
            ))}
            <Button variant="hero" asChild className="mt-6 self-start">
              <a href={CTA_HREF} onClick={() => setOpen(false)}>
                {CTA_LABEL}
                <ArrowUpRight className="ml-1 size-4" />
              </a>
            </Button>
          </nav>
        </motion.div>
      )}
    </>
  );
}
