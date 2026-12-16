
import Link from "next/link";
import { FooterSocials } from "./footer-socials";
import type { FooterSocial } from "@/types/footer";

type Props = {
  socials: FooterSocial[];
};

export function FooterTop({ socials }: Props) {
  return (
    <div className="flex min-h-[64px] flex-col-reverse items-center justify-between gap-3 border-b border-[#EDF0F2] py-3 sm:flex-row sm:gap-4">

      <FooterSocials items={socials} />

      <Link
        href="/"
        aria-label="صفحه اصلی LODO"
        className="text-[27px] font-black leading-none tracking-tight text-[#398BC5] transition-transform duration-300 hover:scale-[1.03]"
      >
        LODO
      </Link>

    </div>
  );
}
