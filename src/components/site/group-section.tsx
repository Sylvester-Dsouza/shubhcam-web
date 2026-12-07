import Image from "next/image";
import { group } from "@/lib/content";
import { Reveal } from "./reveal";

export function GroupSection() {
  return (
    <section className="bg-brand-paper px-6 py-24 sm:py-28">
      <Reveal className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-brand-red to-brand-red-dark px-8 py-14 text-center text-white shadow-xl shadow-brand-red/20 sm:px-16">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/70">
          Shubham Group
        </p>
        <div className="mx-auto mt-6 flex h-20 w-48 items-center justify-center rounded-xl bg-white p-3">
          <Image
            src={group.logo}
            alt={group.name}
            width={180}
            height={90}
            className="h-full w-full object-contain"
          />
        </div>
        <h3 className="font-heading mt-6 text-2xl font-normal tracking-[-0.01em] sm:text-3xl">{group.name}</h3>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
          {group.description}
        </p>
        <span className="mt-6 inline-block cursor-default text-sm font-semibold tracking-wide text-white underline underline-offset-4">
          {group.site}
        </span>
      </Reveal>
    </section>
  );
}
