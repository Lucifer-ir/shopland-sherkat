import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { assetPath } from "@/lib/asset-path";

export function MobileShoppingCta() {
  return (
    <section
      dir="rtl"
      aria-label="خرید هوشمندانه موبایل"
      className="mx-auto w-full max-w-[1580px] px-4 pb-10 pt-2 sm:px-6 lg:px-8"
    >
      <Link
        href="/categories/mobile"
        aria-label="مشاهده محصولات موبایل"
        className="group relative isolate flex h-[344px] w-full items-center gap-[10px] overflow-hidden rounded-[24px] bg-[#07172D] px-4 py-[133px] text-white outline-none transition-[filter,transform] duration-300 hover:brightness-[1.04] focus-visible:ring-2 focus-visible:ring-[#398BC5] focus-visible:ring-offset-4 sm:px-16"
      >
        <Image
          src={assetPath("/images/home/cta/cta-2.png")}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, 95vw"
          className="absolute inset-0 -z-10 object-cover object-[right_top] transition-transform duration-700 ease-out group-hover:scale-[1.015]"
        />
        <span className="absolute inset-0 -z-0 bg-gradient-to-r from-[#061326]/90 via-[#061326]/45 to-transparent" />
        <div className="absolute left-4 right-4 top-1/2 z-10 flex w-auto -translate-y-1/2 flex-col items-start text-right sm:left-16 sm:right-auto sm:top-[133px] sm:w-[42%] sm:translate-y-0">
          <h2
            className="text-right text-[32px] font-bold leading-[1.2] tracking-[0]"
            style={{ fontFamily: '"KalamehFaNum", sans-serif' }}
          >
            هوشمندانه بخر، بیشتر لذت ببر!
          </h2>
          <p
            className="mt-2 max-w-[420px] text-right text-[20px] font-normal leading-[1.2] tracking-[0] text-white/90"
            style={{ fontFamily: '"DanaFaNum", sans-serif' }}
          >
            جدیدترین گوشی‌های هوشمند باکیفیت، قیمت‌های جذاب و انتخابی متناسب با بودجه‌ات.
          </p>
          <span
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-right text-[16px] font-medium leading-6 text-[#20252D] transition-transform duration-300 group-hover:-translate-y-0.5 sm:px-5 sm:py-2.5"
            style={{ fontFamily: '"DanaFaNum", sans-serif' }}
          >
            مشاهده محصولات
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1688C8] text-white">
              <ArrowLeft size={13} />
            </span>
          </span>
        </div>
      </Link>
    </section>
  );
}
