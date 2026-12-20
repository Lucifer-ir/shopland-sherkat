"use client";

import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

export function SellerPromotionBanner() {
  return (
    <section
      dir="rtl"
      aria-label="معرفی فروشگاه و همکاری با ما"
      className="mx-auto w-full max-w-[1580px] px-4 pb-10 pt-2 sm:px-6 lg:px-8"
    >
      <div className="seller-promo relative isolate flex h-[269px] w-full items-center justify-center overflow-hidden rounded-[12px] bg-[linear-gradient(114.45deg,#002864_43.31%,#0051CA_83.49%)] px-5 py-6 text-white sm:px-10">
        <div aria-hidden="true" className="seller-promo-grid seller-promo-grid-left pointer-events-none absolute inset-y-0 left-0 w-[34%] opacity-70" />
        <div aria-hidden="true" className="seller-promo-grid seller-promo-grid-right pointer-events-none absolute inset-y-0 right-0 w-[18%] opacity-20" />
        <div aria-hidden="true" className="seller-promo-glow pointer-events-none absolute -left-12 -top-20 h-52 w-52 rounded-full bg-[#1B8BFF]/25 blur-3xl" />
        <Sparkles aria-hidden="true" className="absolute left-[32%] top-5 h-4 w-4 text-[#8CC8FF]/70 sm:left-[35%] sm:top-7" />
        <div className="relative z-10 flex w-full max-w-[820px] flex-col items-center justify-center text-center">
          <h2 className="text-[18px] font-extrabold leading-8 tracking-tight sm:text-[23px]">
            فروشگاهت رو به هزاران مشتری معرفی کن!
          </h2>
          <p className="mt-2 max-w-[720px] text-[11px] leading-[1.9] text-white/85 sm:text-[13px]">
            به جمع فروشندگان ما بپیوند، محصولاتت رو آنلاین عرضه کن و کسب‌وکارت رو
            در دنیای دیجیتال گسترش بده.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-7 sm:gap-9">
            <Link href="/seller#guide" className="inline-flex items-center gap-2 text-[11px] font-medium text-white/90 transition-colors hover:text-white sm:text-[13px]">
              <ArrowLeft size={13} />
              راهنمای فروشندگان
            </Link>
            <Link href="/seller" className="group inline-flex items-center gap-3 rounded-full bg-white px-5 py-2.5 text-[11px] font-bold text-[#153A70] shadow-[0_4px_14px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F0F7FF] sm:px-7 sm:py-3 sm:text-[13px]">
              شروع فروشندگی
              <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
      <style jsx>{`
        .seller-promo-grid {
          background-image:
            linear-gradient(rgba(67, 159, 255, .18) 1px, transparent 1px),
            linear-gradient(90deg, rgba(67, 159, 255, .18) 1px, transparent 1px);
          background-size: 16px 16px;
          mask-image: linear-gradient(90deg, #000 0%, rgba(0,0,0,.7) 58%, transparent 100%);
          animation: seller-grid-drift 16s linear infinite;
        }
        .seller-promo-grid-right {
          background-size: 18px 18px;
          mask-image: linear-gradient(270deg, #000 0%, transparent 100%);
          animation-direction: reverse;
          animation-duration: 21s;
        }
        .seller-promo-glow { animation: seller-glow 7s ease-in-out infinite alternate; }
        @keyframes seller-grid-drift {
          from { transform: translate3d(0,0,0); }
          to { transform: translate3d(16px,16px,0); }
        }
        @keyframes seller-glow {
          from { opacity: .45; transform: scale(.9); }
          to { opacity: .9; transform: scale(1.15); }
        }
        @media (prefers-reduced-motion: reduce) {
          .seller-promo-grid, .seller-promo-glow { animation: none; }
        }
      `}</style>
    </section>
  );
}
