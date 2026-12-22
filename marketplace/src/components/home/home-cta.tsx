import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/asset-path";

export function HomeCta() {
  return (
    <section
      aria-label="خرید هوشمندانه گوشی‌های هوشمند"
      dir="rtl"
      className="mx-auto w-full max-w-[1580px] px-4 pb-9 pt-8 sm:px-6 sm:pb-11 sm:pt-10 lg:px-8 lg:pt-[70px]"
    >
      <Link
        href="/categories/mobile/"
        aria-label="مشاهده محصولات موبایل"
        className="group relative isolate flex min-h-[300px] w-full flex-col items-stretch justify-start overflow-hidden rounded-[14px] px-5 py-7 text-white outline-none transition-[filter,transform] duration-300 hover:brightness-[1.04] focus-visible:ring-2 focus-visible:ring-[#398BC5] focus-visible:ring-offset-4 sm:min-h-[184px] sm:flex-row sm:items-center sm:justify-start sm:rounded-[18px] sm:px-7 sm:py-6 md:rounded-[24px] md:px-10"
      >
        <span className="absolute inset-0 -z-10 rounded-[14px] bg-gradient-to-b from-[#1685C8] to-[#0875BD] sm:rounded-[18px] sm:bg-gradient-to-l sm:from-[#0875BD] sm:via-[#1685C8] sm:to-[#4B9DD1] md:rounded-[24px]" />

        <div className="relative z-20 flex w-full flex-col items-start text-right sm:ml-auto sm:mr-0 sm:w-[48%]">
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
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-6 py-3 text-right text-[16px] font-medium leading-6 text-[#0875BD] transition-colors duration-200 group-hover:bg-white/90"
            style={{ fontFamily: '"DanaFaNum", sans-serif' }}
          >
            مشاهده محصولات
          </span>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[145px] w-[92%] max-w-[420px] -translate-x-1/2 sm:bottom-auto sm:left-[35px] sm:top-1/2 sm:h-[190px] sm:w-[48%] sm:max-w-[560px] sm:-translate-y-1/2 sm:translate-x-0 md:left-[57px] md:h-[222px] md:w-[50%]">
          <Image
            src={assetPath("/images/home/cta/cta-2.png")}
            alt=""
            fill
            sizes="(max-width: 640px) 92vw, 560px"
            className="object-contain object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.025] sm:object-left"
          />
        </div>
      </Link>
    </section>
  );
}
