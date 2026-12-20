import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function HomeCta() {
  return (
    <section
      aria-label="خرید راحت، زندگی هوشمندتر"
      dir="rtl"
      className="mx-auto w-full max-w-[1580px] px-4 pb-9 pt-8 sm:px-6 sm:pb-11 sm:pt-10 lg:px-8"
    >
      <Link
        href="/shops"
        aria-label="مشاهده فروشگاه‌ها و خرید"
        className="group relative isolate flex min-h-[112px] w-full items-center rounded-[14px] px-4 pt-4 pb-6 text-white outline-none transition-[filter,transform] duration-300 hover:brightness-[1.04] focus-visible:ring-2 focus-visible:ring-[#398BC5] focus-visible:ring-offset-4 sm:min-h-[124px] sm:rounded-[18px] sm:px-7 sm:pt-5 sm:pb-7 md:min-h-[134px] md:px-10"
      >
        <span className="absolute inset-0 -z-10 rounded-[14px] bg-gradient-to-l from-[#0875BD] via-[#1685C8] to-[#4B9DD1] sm:rounded-[18px]" />
        <div className="relative z-20 ml-0 flex w-[49%] flex-col items-start text-right sm:w-[48%]">
          <h2 className="text-[13px] font-extrabold leading-6 tracking-tight sm:text-[17px] md:text-[20px]">
            خرید راحت، زندگی هوشمندتر!
          </h2>
          <p className="mt-1 max-w-[330px] text-[8px] font-medium leading-[1.8] text-white/90 sm:text-[10px] md:text-[11px]">
            تنوعی از محصولات موردنیازت را با اطمینان انتخاب کن؛
            تجربه‌ای لذت‌بخش از خرید آنلاین با لودو.
          </p>
        </div>

        <div className="pointer-events-none absolute left-[-2%] top-[-24%] z-10 h-[124%] w-[58%] sm:left-0 sm:top-[-27%] sm:h-[127%] sm:w-[57%] md:top-[-30%] md:h-[130%]">
          <Image
            src="/images/home/cta/cta.png"
            alt=""
            fill
            sizes="(max-width: 640px) 56vw, 55vw"
            className="object-contain object-left mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        </div>
      </Link>

      <Link
        href="/categories/mobile"
        aria-label="مشاهده محصولات موبایل"
        className="group relative isolate mt-4 flex min-h-[112px] w-full items-center overflow-hidden rounded-[14px] px-4 py-4 text-white outline-none transition-[filter,transform] duration-300 hover:brightness-[1.04] focus-visible:ring-2 focus-visible:ring-[#398BC5] focus-visible:ring-offset-4 sm:min-h-[124px] sm:rounded-[18px] sm:px-7 md:min-h-[134px] md:px-10"
      >
        <span className="absolute inset-0 -z-10 rounded-[14px] bg-[#07172D] sm:rounded-[18px]" />
        <div className="relative z-20 flex w-[49%] flex-col items-start text-right sm:w-[48%]">
          <h2 className="text-[13px] font-extrabold leading-6 tracking-tight sm:text-[17px] md:text-[20px]">
            هوشمندانه بخر، بیشتر لذت ببر!
          </h2>
          <p className="mt-1 max-w-[330px] text-[8px] font-medium leading-[1.8] text-white/90 sm:text-[10px] md:text-[11px]">
            جدیدترین گوشی‌های هوشمند باکیفیت، قیمت‌های جذاب و انتخابی متناسب با بودجه‌ات.
          </p>
          <span className="mt-2 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[8px] font-semibold text-[#20252D] transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-[10px]">
            مشاهده محصولات
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1688C8] text-white">
              <ArrowLeft size={12} />
            </span>
          </span>
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[58%] sm:w-[57%]">
          <Image
            src="/images/home/cta/cta-2.png"
            alt=""
            fill
            sizes="(max-width: 640px) 56vw, 55vw"
            className="object-contain object-left transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        </div>
      </Link>
    </section>
  );
}
