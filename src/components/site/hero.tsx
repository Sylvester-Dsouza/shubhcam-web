"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { heroSlides } from "@/lib/content";

const SLIDE_DURATION = 5500;

/**
 * Autoplaying hero: the four value props from the original site's banner
 * (largest distributor, wide industry range, prompt delivery, stockyards)
 * rotate on a timer so each gets its moment, backed by a crossfading
 * industrial photo. Progress dots reflect real state, they just aren't
 * clickable — same as the CTA buttons below, which are styled for the
 * pitch but go nowhere.
 */
export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % heroSlides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(id);
  }, []);

  const slide = heroSlides[index];

  return (
    <section className="relative flex min-h-[80vh] w-full items-center overflow-hidden bg-brand-ink text-white">
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={slide.image}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              style={{ objectPosition: slide.focus }}
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/90 via-brand-ink/40 to-brand-ink/25" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 pt-24 pb-10 sm:pt-32 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
              {slide.eyebrow}
            </p>
            <h1 className="font-heading max-w-full text-pretty text-3xl leading-[1.1] font-normal tracking-[-0.01em] whitespace-normal sm:text-4xl md:text-5xl">
              {slide.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {slide.description}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-full bg-brand-red px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-red/30 transition-colors hover:bg-brand-red-dark"
          >
            Get in Touch
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-full border border-white/30 bg-white/5 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
          >
            Explore Products
          </motion.button>
        </div>
      </div>
    </section>
  );
}
