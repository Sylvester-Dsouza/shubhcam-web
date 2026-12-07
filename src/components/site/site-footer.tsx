import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { contact, footerColumns } from "@/lib/content";
import { Separator } from "@/components/ui/separator";

export function SiteFooter() {
  return (
    <footer className="bg-brand-ink text-white/80">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/images/logo.jpg"
              alt="Shubham Chemicals & Solvents Limited"
              width={160}
              height={43}
              className="h-10 w-auto rounded-sm bg-white p-1"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              India&apos;s leading industrial chemicals and solvents import
              and distribution company — 33 years of trust, built on
              quality, integrity, and a Pan-India network.
            </p>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-white">
              Products
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              {footerColumns.products.map((item) => (
                <li key={item} className="cursor-default hover:text-white/90">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-white">
              Company
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              {footerColumns.company.map((item) => (
                <li key={item} className="cursor-default hover:text-white/90">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Info
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-red" />
                <span>{contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-brand-red" />
                <span>{contact.phoneAlt}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-brand-red" />
                <span>{contact.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-white/40 sm:flex-row">
          <p>Copyright © 2026 All Rights Reserved.</p>
          <p>Redesign concept — not affiliated with the original site.</p>
        </div>
      </div>
    </footer>
  );
}
