import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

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
        className="group relative isolate flex min-h-[190px] w-full items-center overflow-hidden rounded-[18px] bg-[#07172D] px-5 py-6 text-white outline-none transition-[filter,transform] duration-300 hover:brightness-[1.04] focus-visible:ring-2 focus-visible:ring-[#398BC5] focus-visible:ring-offset-4 sm:min-h-[240px] sm:rounded-[22px] sm:px-9 md:min-h-[280px] md:px-12"
      >
        <Image
          src="/images/home/cta/cta-2.png"
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, 95vw"
          className="absolute inset-0 -z-10 object-cover object-[right_top] transition-transform duration-700 ease-out group-hover:scale-[1.015]"
        />
        <span className="absolute inset-0 -z-0 bg-gradient-to-r from-[#061326]/90 via-[#061326]/45 to-transparent" />
        <div className="absolute left-5 top-5 z-10 flex w-[48%] flex-col items-start text-right sm:left-9 sm:top-8 sm:w-[42%] md:left-12 md:top-10">
          <h2 className="text-[17px] font-extrabold leading-7 tracking-tight sm:text-[22px] md:text-[28px]">
            هوشمندانه بخر، بیشتر لذت ببر!
          </h2>
          <p className="mt-2 max-w-[420px] text-[11px] font-medium leading-[1.9] text-white/90 sm:text-[13px] md:text-[15px]">
            جدیدترین گوشی‌های هوشمند باکیفیت، قیمت‌های جذاب و انتخابی متناسب با بودجه‌ات.
          </p>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-semibold text-[#20252D] transition-transform duration-300 group-hover:-translate-y-0.5 sm:px-5 sm:py-2.5 sm:text-[13px]">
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
