import Image from "next/image";
import { whyChoose } from "@/lib/content";
import { Reveal } from "./reveal";

/**
 * Alternating image/text rows — each pillar of how SCSL operates gets its
 * own moment, instead of being just another line in the About paragraph.
 */
export function WhyChooseSection() {
  return (
    <section className="bg-background py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              How We Operate
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-heading mt-3 text-3xl font-normal leading-[1.15] tracking-[-0.01em] text-brand-ink sm:text-4xl">
              Built on sourcing, storage, and quality
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-16 sm:mt-20 sm:gap-24">
          {whyChoose.map((item, i) => {
            const reversed = i % 2 === 1;
            return (
              <div
                key={item.heading}
                className={`flex flex-col gap-8 sm:gap-10 lg:items-center lg:gap-16 ${
                  reversed ? "lg:flex-row-reverse" : "lg:flex-row"
                }`}
              >
                <Reveal className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-lg shadow-brand-ink/10 lg:w-1/2">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </Reveal>
                <Reveal delay={0.1} className="lg:w-1/2">
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
                    {item.eyebrow}
                  </p>
                  <h3 className="font-heading mt-3 text-2xl font-normal leading-[1.2] tracking-[-0.01em] text-brand-ink sm:text-3xl">
                    {item.heading}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
