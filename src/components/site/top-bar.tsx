import { Mail, Phone } from "lucide-react";
import { contact } from "@/lib/content";
import { FacebookIcon, InstagramIcon, LinkedinIcon, XIcon } from "./social-icons";

const socials = [FacebookIcon, XIcon, LinkedinIcon, InstagramIcon];

/**
 * A thin utility strip above the main nav — contact details and social
 * links the way the original site's banner had them, kept out of the
 * hero so the hero reads as one focused message.
 */
export function TopBar() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 hidden h-9 items-center border-b border-white/10 bg-brand-ink sm:flex">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 text-xs text-white/75">
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5">
            <Phone className="size-3.5 text-brand-red" strokeWidth={2.5} />
            {contact.phone}
          </span>
          <span className="hidden items-center gap-1.5 md:flex">
            <Mail className="size-3.5 text-brand-red" strokeWidth={2.5} />
            {contact.email}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden items-center rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ring-1 ring-white/15 lg:flex">
            ISO 9001:2015 Certified Co.
          </span>
          <div className="flex items-center gap-3 border-l border-white/10 pl-4">
            {socials.map((Icon, i) => (
              <Icon
                key={i}
                className="size-3.5 cursor-default text-white/60 transition-colors hover:text-white"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
