import { statBand } from "@/lib/content";
import { RevealGroup, Reveal } from "./reveal";

/**
 * A full-width stat strip right under the hero — bold figures the eye can
 * skim in a second, each separated by a hairline divider.
 */
export function StatBand() {
  return (
    <section className="border-b border-white/10 bg-brand-ink">
      <RevealGroup className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {statBand.map((stat, i) => {
          const borderRight = i % 2 === 0;
          const borderBottom = i < 2;
          return (
            <Reveal
              key={stat.label}
              y={12}
              className={[
                "flex flex-col gap-1 px-6 py-8 sm:px-8 border-white/10",
                borderRight ? "border-r" : "",
                borderBottom ? "border-b lg:border-b-0" : "",
                i < 3 ? "lg:border-r" : "lg:border-r-0",
              ].join(" ")}
            >
              <span className="font-heading text-3xl font-normal tracking-[-0.01em] text-white sm:text-4xl">
                {stat.value}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-white/60 sm:text-sm">
                {stat.label}
              </span>
            </Reveal>
          );
        })}
      </RevealGroup>
    </section>
  );
}
