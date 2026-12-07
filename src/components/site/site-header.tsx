"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { nav } from "@/lib/content";

/**
 * Nav items are plain text, not links: this is a visual pitch of the
 * redesign, not a working site, so nothing here should look clickable
 * or navigate anywhere.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,box-shadow,border-color,backdrop-filter,top] duration-300 sm:top-9 ${
        scrolled
          ? "border-border/80 bg-background/90 shadow-sm backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-[height] duration-300 ${
          scrolled ? "h-20" : "h-24"
        }`}
      >
        <div className="flex items-center gap-2">
          <Image
            src="/images/logo.jpg"
            alt="Shubham Chemicals & Solvents Limited"
            width={220}
            height={59}
            priority
            className="h-11 w-auto rounded-sm sm:h-14"
          />
        </div>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item, i) => (
            <span
              key={item}
              className={`cursor-default text-sm font-medium tracking-wide transition-colors ${
                i === 0
                  ? "text-brand-red"
                  : scrolled
                    ? "text-foreground/70 hover:text-foreground"
                    : "text-white/85 hover:text-white"
              }`}
            >
              {item}
            </span>
          ))}
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          {Array.from({ length: 3 }).map((_, i) => (
            <span
              key={i}
              className={`block h-0.5 w-5 rounded-full transition-colors duration-300 ${
                scrolled ? "bg-foreground/70" : "bg-white/85"
              }`}
            />
          ))}
        </div>
      </div>
    </motion.header>
  );
}
