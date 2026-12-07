import {
  Beaker,
  Bug,
  Box,
  Droplets,
  Factory,
  Footprints,
  Layers,
  Package,
  PaintBucket,
  Paintbrush,
  Pill,
  Plus,
  Shirt,
  Sparkles,
  TreePine,
  type LucideIcon,
} from "lucide-react";
import { industries } from "@/lib/content";
import { Reveal, RevealGroup } from "./reveal";

const icons: Record<string, LucideIcon> = {
  "Plywood & Laminates": TreePine,
  Plasticizers: Beaker,
  "Paints & Thinners": PaintBucket,
  Polyesters: Layers,
  "Drugs & Pharmaceuticals": Pill,
  "Cosmetics & Toiletries": Sparkles,
  "Insecticides & Pesticides": Bug,
  "Synthetic Resins": Factory,
  "Soaps & Detergents": Droplets,
  Textiles: Shirt,
  "Rubber Processing": Layers,
  "Coatings & Inks": Paintbrush,
  "Plastics & Polymers": Package,
  Footwear: Footprints,
  Packaging: Box,
  "And many others": Plus,
};

export function IndustriesSection() {
  return (
    <section className="relative overflow-hidden bg-brand-paper py-24 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-10 size-[28rem] rounded-full bg-brand-red/15 blur-[110px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-0 size-[24rem] rounded-full bg-brand-ink/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
                Industries We Serve
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-heading mt-3 text-3xl font-normal leading-[1.15] tracking-[-0.01em] text-brand-ink sm:text-4xl">
                Chemicals for a wide range of industries, Pan India
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                From plywood and paints to pharmaceuticals and plastics, SCSL
                supplies the industrial chemicals that keep India&apos;s
                manufacturing sector running.
              </p>
            </Reveal>
          </div>

          <Reveal
            delay={0.15}
            className="flex shrink-0 items-center gap-4 sm:border-l sm:border-border sm:pl-8"
          >
            <span className="text-5xl font-extrabold tabular-nums text-brand-red">
              16+
            </span>
            <span className="max-w-[10rem] text-sm font-semibold leading-snug text-brand-ink">
              Industries supplied across our Pan-India network
            </span>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {industries.map((industry) => {
            const Icon = icons[industry] ?? Factory;
            return (
              <Reveal
                key={industry}
                y={14}
                className="group relative flex cursor-default flex-col items-start overflow-hidden rounded-2xl border border-border bg-background p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/40 hover:shadow-lg hover:shadow-brand-red/10"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red transition-colors duration-300 group-hover:bg-brand-red group-hover:text-white">
                  <Icon className="size-5" strokeWidth={2} />
                </span>
                <p className="mt-4 text-sm font-semibold leading-snug text-brand-ink">
                  {industry}
                </p>
              </Reveal>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
