import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, ShieldCheck } from "lucide-react";

export function HeroSection() {
  return (
    <section
      aria-label="پیشنهادهای ویژه لودو"
      className="mx-auto w-full max-w-[1580px] px-4 pb-8 pt-5 sm:px-6 sm:pb-10 sm:pt-7 lg:px-8 lg:pb-12 lg:pt-8"
      dir="rtl"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2.45fr)] md:gap-5 lg:gap-6">
        {/* کارت ساعت در سمت چپ در دسکتاپ */}
        <Link
          href="/shops"
          className="group relative order-1 h-[400px] overflow-hidden rounded-[22px] bg-[#F4F6F8] md:h-[400px]"
        >
          <Image
            src="/images/home/herro/whatch.jpg"
            alt="ساعت‌های هوشمند اپل"
            fill
            priority
            sizes="(max-width: 767px) 100vw, 30vw"
            className="object-contain object-center transition-transform duration-700 group-hover:scale-[1.015]"
          />

          <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[38%] bg-gradient-to-b from-[#F4F6F8] via-[#F4F6F8]/95 to-transparent" />

          <div className="relative z-10 flex flex-col items-start p-5 sm:p-7 lg:p-8">
            <p className="text-[15px] font-bold leading-7 text-[#202833] sm:text-[17px] lg:text-[19px]">
              ساعت‌های <span className="text-[#398BC5]">هوشمند اپل</span>
            </p>
            <p className="mt-1 text-[11px] leading-6 text-[#7D8792] sm:text-[12px]">
              خرید ساعت‌های اپل و دیگر برندها
            </p>
            <span className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold text-[#398BC5] transition-all duration-300 group-hover:gap-3 sm:text-[12px]">
              مشاهده فروشندگان
              <ArrowLeft size={15} />
            </span>
          </div>
        </Link>

        {/* بنر اصلی آیفون در سمت راست؛ تصویر تمام‌عرض و پشت باکس ضمانت */}
        <div className="relative isolate order-2 h-[400px] overflow-hidden rounded-[22px] bg-[#222B3A] text-white">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(115deg,#30394A_0%,#202938_62%,#1F2734_100%)]" />

          <div className="pointer-events-none absolute inset-0 z-0">
            <Image
              src="/images/home/herro/iphone_18.jpg"
              alt="گوشی هوشمند"
              fill
              priority
              sizes="(max-width: 767px) 100vw, 70vw"
              className="object-cover object-left"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#202938] via-[#202938]/90 to-transparent md:from-[#202938] md:via-[#202938]/75 md:to-transparent" />
          </div>

          <div className="relative z-10 ml-auto flex w-full flex-col items-start px-5 pt-8 text-right sm:px-8 sm:pt-10 md:w-[54%] md:px-6 md:pt-10 lg:w-[53%] lg:px-9 lg:pt-12">
            <p className="text-[10px] font-medium text-white/75 sm:text-[11px]">
              هر چیزی که به دنبالش هستی، همینجاست!
            </p>
            <h1 className="mt-3 text-[23px] font-black leading-[1.7] tracking-tight sm:text-[27px] md:text-[24px] lg:text-[29px]">
              خرید به‌روزترین گوشی‌ها،
            </h1>
            <p className="mt-2 max-w-[490px] text-[11px] leading-7 text-white/75 sm:text-[12px] sm:leading-8 md:text-[11px] lg:text-[12px]">
              از جدیدترین محصولات دیجیتال تا لوازم خانگی، پوشاک و سبک زندگی؛ هر چیزی که نیاز داری را چند کلیک پیدا کن.
            </p>
          </div>

          {/* باکس ضمانت روی تصویر قرار می‌گیرد */}
          <div className="absolute bottom-5 right-4 z-20 flex w-[calc(100%-2rem)] items-start gap-3 rounded-xl bg-white px-4 py-4 text-[#263746] sm:bottom-7 sm:right-7 sm:w-[65%] sm:px-5 sm:py-5 md:bottom-6 md:right-auto md:left-6 md:w-[58%] lg:bottom-7 lg:left-8 lg:px-5 lg:py-5">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F0F7FC] text-[#398BC5]">
              <ShieldCheck size={18} strokeWidth={1.8} />
            </span>
            <div className="min-w-0">
              <h2 className="text-[11px] font-bold leading-6 sm:text-[12px]">
                ضمانت اصالت و اورجینال بودن
              </h2>
              <p className="mt-1 text-[10px] leading-6 text-[#7B858F] sm:text-[11px]">
                تضمین اصالت و کیفیت کالا، با خیالی آسوده از فروشنده معتبر خرید کنید.
              </p>
            </div>
            <BadgeCheck className="mr-auto mt-1 hidden shrink-0 text-[#398BC5] sm:block" size={16} />
          </div>
        </div>
      </div>
    </section>
  );
}
