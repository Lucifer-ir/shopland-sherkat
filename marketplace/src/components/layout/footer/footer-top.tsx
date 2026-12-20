import Link from "next/link";
import { FooterSocials } from "./footer-socials";
import type { FooterSocial } from "@/types/footer";

type Props = { socials: FooterSocial[] };

export function FooterTop({ socials }: Props) {
  return (
    <div className="flex flex-col-reverse items-center justify-between gap-5 border-b border-[#E9EEF2] py-5 sm:flex-row sm:py-6">
      <FooterSocials items={socials} />
      <div className="flex w-full items-center justify-between sm:w-auto sm:justify-end">
        <span className="text-[10px] text-[#98A3AD] sm:hidden">ما را در شبکه‌های اجتماعی دنبال کنید</span>
        <Link href="/" aria-label="صفحه اصلی LODO" className="text-[30px] font-black leading-none tracking-tight text-[#398BC5] transition-transform duration-300 hover:scale-[1.03]">
          LODO<span className="text-[#263746]">.</span>
        </Link>
      </div>
    </div>
  );
}
