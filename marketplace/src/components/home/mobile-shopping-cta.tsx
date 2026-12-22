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
        href="/categories/mobile/"
        aria-label="مشاهده محصولات موبایل"
        className="group relative isolate flex min-h-[360px] w-full flex-col items-stretch justify-start overflow-hidden rounded-[24px] bg-[#07172D] px-5 py-7 text-white outline-none transition-[filter,transform] duration-300 hover:brightness-[1.04] focus-visible:ring-2 focus-visible:ring-[#398BC5] focus-visible:ring-offset-4 sm:min-h-[260px] sm:flex-row sm:items-center sm:px-10 sm:py-8"
      >
        <Image
          src={assetPath("/images/home/cta/cta-2.png")}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, 95vw"
          className="absolute inset-0 -z-10 object-cover object-[right_top] transition-transform duration-700 ease-out group-hover:scale-[1.015]"
        />
        <span className="absolute inset-0 -z-0 bg-gradient-to-t from-[#061326]/95 via-[#061326]/65 to-[#061326]/20 sm:bg-gradient-to-r sm:from-[#061326]/90 sm:via-[#061326]/55 sm:to-transparent" />

        <div className="relative z-10 flex w-full flex-col items-start text-right sm:ml-auto sm:w-[48%]">
          <h2
            className="w-full text-right text-[32px] font-bold leading-[1.2] tracking-[0]"
            style={{ fontFamily: '"KalamehFaNum", sans-serif' }}
          >
            هوشمندانه بخر، بیشتر لذت ببر!
          </h2>
          <p
            className="mt-4 w-full text-right text-[20px] font-normal leading-[1.2] tracking-[0] text-white/90"
            style={{ fontFamily: '"DanaFaNum", sans-serif' }}
          >
            جدیدترین گوشی‌های هوشمند باکیفیت، قیمت‌های جذاب و انتخابی متناسب با بودجه‌ات.
          </p>
          <span
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 py-3 text-right text-[16px] font-medium leading-6 text-[#20252D] transition-transform duration-300 group-hover:-translate-y-0.5"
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
