import Link from "next/link";
import { FooterSocials } from "./footer-socials";
import type { FooterSocial } from "@/types/footer";

type Props = { socials: FooterSocial[] };

export function FooterTop({ socials }: Props) {
  return (
    <div className="flex min-h-[76px] flex-row items-center justify-between gap-5 border-b border-[#EDF0F2] py-5">
      <Link
        href="/"
        aria-label="صفحه اصلی LODO"
        className="text-[27px] font-black leading-none tracking-tight text-[#398BC5] transition-transform duration-300 hover:scale-[1.03]"
      >
        LODO
      </Link>
      <FooterSocials items={socials} />
    </div>
  );
}
