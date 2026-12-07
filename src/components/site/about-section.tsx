import Image from "next/image";
import { about, strengths } from "@/lib/content";
import { Reveal, RevealGroup } from "./reveal";
import { Counter } from "./counter";

export function AboutSection() {
  return (
    <section className="relative bg-background py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
                {about.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-heading mt-3 text-balance text-3xl font-normal leading-[1.15] tracking-[-0.01em] text-brand-ink sm:text-4xl">
                {about.heading}
              </h2>
            </Reveal>
            <div className="mt-6 space-y-4">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.1 + i * 0.05}>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1} className="flex items-center justify-center">
            <div className="relative flex aspect-square w-full max-w-sm items-center justify-center rounded-full bg-gradient-to-br from-brand-red to-brand-red-dark text-white shadow-xl shadow-brand-red/20">
              <div className="flex flex-col items-center">
                <Counter
                  value={about.heritageYears}
                  className="text-7xl font-extrabold tabular-nums sm:text-8xl"
                />
                <span className="mt-2 text-sm font-semibold uppercase tracking-[0.25em] text-white/85">
                  Years Strong
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        <RevealGroup className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((s) => (
            <Reveal
              key={s.title}
              y={16}
              className="group flex items-center gap-4 bg-background p-6 transition-colors hover:bg-muted/60"
            >
              <span className="relative flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-brand-red/10">
                <Image
                  src={s.icon}
                  alt=""
                  width={28}
                  height={28}
                  className="size-7 object-contain"
                />
              </span>
              <p className="text-sm font-semibold leading-snug text-brand-ink">
                {s.title}
              </p>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
