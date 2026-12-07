import Image from "next/image";
import { Award, Mic, Newspaper, type LucideIcon } from "lucide-react";
import { mediaLogos, mediaFeatures } from "@/lib/content";
import { Reveal, RevealGroup } from "./reveal";

const icons: LucideIcon[] = [Award, Newspaper, Mic];

export function MediaSection() {
  const loopedLogos = [...mediaLogos, ...mediaLogos];

  return (
    <section className="bg-background py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              Latest Media Updates
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-heading mt-3 text-3xl font-normal leading-[1.15] tracking-[-0.01em] text-brand-ink sm:text-4xl">
              SCSL is covered by many newspapers and digital channels
            </h2>
          </Reveal>
        </div>

        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-3">
          {mediaFeatures.map((f, i) => {
            const Icon = icons[i] ?? Award;
            return (
              <Reveal key={f.title} y={16}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-brand-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/40 hover:shadow-lg hover:shadow-brand-red/10">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-brand-red text-white transition-transform duration-300 group-hover:scale-105">
                    <Icon className="size-6" strokeWidth={2} />
                  </span>
                  <p className="mt-5 text-lg font-bold text-brand-ink">
                    {f.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {f.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </RevealGroup>
      </div>

      <Reveal delay={0.1} className="mt-16">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
          As featured in
        </p>
        <div
          className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        >
          <div className="flex w-max animate-marquee items-center gap-6 py-2 group-hover:[animation-play-state:paused]">
            {loopedLogos.map((logo, i) => (
              <span
                key={`${logo.name}-${i}`}
                className="flex h-20 w-40 shrink-0 items-center justify-center rounded-xl border border-border bg-background p-4 shadow-sm grayscale opacity-70 transition-all duration-300 hover:opacity-100 hover:grayscale-0 hover:shadow-md"
              >
                <Image
                  src={logo.image}
                  alt={logo.name}
                  width={128}
                  height={64}
                  className="max-h-full max-w-full object-contain"
                />
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
