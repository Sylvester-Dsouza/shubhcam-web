import Image from "next/image";
import { products } from "@/lib/content";
import { Reveal, RevealGroup } from "./reveal";

export function ProductsSection() {
  return (
    <section className="relative overflow-hidden bg-brand-ink py-24 text-white sm:py-28">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              Our Products
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-heading mt-3 text-3xl font-normal leading-[1.15] tracking-[-0.01em] sm:text-4xl">
              We are one of the largest distributor of Industrial Chemicals
              in India
            </h2>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <Reveal
              key={p.name}
              y={16}
              className="group relative flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-red/40 hover:bg-white/10"
            >
              <span className="flex size-20 items-center justify-center rounded-full bg-white/95 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={p.image}
                  alt={p.name}
                  width={56}
                  height={56}
                  className="size-14 object-contain"
                />
              </span>
              <p className="text-sm font-semibold tracking-wide">{p.name}</p>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
