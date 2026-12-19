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
        {/* بنر ساعت‌های هوشمند */}
        <Link
          href="/shops"
          className="group relative order-2 min-h-[148px] overflow-hidden rounded-[20px] bg-[#F4F6F8] transition-transform duration-300 hover:-translate-y-1 md:order-1 md:min-h-[214px] lg:min-h-[270px]"
        >
          <div className="relative z-10 flex h-full min-h-[148px] flex-col items-start p-5 sm:p-6 md:min-h-[214px] lg:min-h-[270px] lg:p-7">
            <p className="text-[13px] font-bold leading-6 text-[#202833] sm:text-[15px] lg:text-[17px]">
              ساعت‌های <span className="text-[#398BC5]">هوشمند اپل</span>
            </p>
            <p className="mt-1 text-[10px] leading-5 text-[#7D8792] sm:text-[11px]">
              خرید ساعت‌های اپل و دیگر برندها
            </p>
            <span className="mt-3 inline-flex items-center gap-2 text-[10px] font-semibold text-[#398BC5] transition-all duration-300 group-hover:gap-3 sm:text-[11px]">
              مشاهده فروشندگان
              <ArrowLeft size={14} />
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 top-[30%]">
            <Image
              src="/images/home/herro/whatch.jpg"
              alt="ساعت‌های هوشمند اپل"
              fill
              priority
              sizes="(max-width: 767px) 100vw, 30vw"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.035]"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F6F8] via-[#F4F6F8]/75 to-transparent" />
        </Link>

        {/* بنر اصلی گوشی */}
        <div className="relative order-1 min-h-[390px] overflow-hidden rounded-[20px] bg-[#222B3A] text-white sm:min-h-[430px] md:order-2 md:min-h-[214px] lg:min-h-[270px]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_22%_45%,rgba(107,125,155,0.28),transparent_48%),linear-gradient(115deg,#30394A_0%,#202938_62%,#1F2734_100%)]" />

          {/* تصویر گوشی */}
          <div className="absolute bottom-0 left-[-10%] top-[25%] w-[78%] sm:left-[-5%] sm:top-[17%] sm:w-[67%] md:left-[4%] md:top-[8%] md:w-[57%] lg:left-[5%] lg:w-[56%]">
            <Image
              src="/images/home/herro/iphone_18.jpg"
              alt="گوشی هوشمند"
              fill
              priority
              sizes="(max-width: 767px) 90vw, 55vw"
              className="object-contain object-bottom transition-transform duration-700 hover:scale-[1.025]"
            />
          </div>

          {/* متن بنر */}
          <div className="relative z-10 ml-auto flex w-full flex-col items-start px-5 pt-7 text-right sm:px-7 sm:pt-8 md:w-[57%] md:px-5 md:pt-7 lg:w-[55%] lg:px-8 lg:pt-9">
            <p className="text-[9px] font-medium text-white/75 sm:text-[10px]">
              هر چیزی که به دنبالش هستی، همینجاست!
            </p>
            <h1 className="mt-2 text-[21px] font-black leading-[1.7] tracking-tight sm:text-[25px] md:text-[17px] lg:text-[22px]">
              خرید به‌روزترین گوشی‌ها،
            </h1>
            <p className="mt-1 max-w-[460px] text-[10px] leading-6 text-white/75 sm:text-[11px] sm:leading-7 md:text-[9px] md:leading-5 lg:text-[11px] lg:leading-6">
              از جدیدترین محصولات دیجیتال تا لوازم خانگی، پوشاک و سبک زندگی؛ هر چیزی که نیاز داری را چند کلیک پیدا کن.
            </p>
          </div>

          {/* باکس ضمانت */}
          <div className="absolute bottom-5 right-4 z-20 flex w-[calc(100%-2rem)] items-start gap-3 rounded-xl bg-white px-4 py-3 text-[#263746] shadow-[0_8px_24px_rgba(0,0,0,0.12)] sm:bottom-6 sm:right-6 sm:w-[62%] sm:px-5 sm:py-4 md:bottom-4 md:right-auto md:left-5 md:w-[54%] md:gap-2 md:px-3 md:py-2.5 lg:bottom-5 lg:left-7 lg:px-4 lg:py-3">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F0F7FC] text-[#398BC5] md:h-6 md:w-6">
              <ShieldCheck size={16} strokeWidth={1.8} />
            </span>
            <div className="min-w-0">
              <h2 className="text-[10px] font-bold leading-5 sm:text-[11px] md:text-[9px] lg:text-[10px]">
                ضمانت اصالت و اورجینال بودن
              </h2>
              <p className="mt-0.5 text-[9px] leading-5 text-[#7B858F] sm:text-[10px] md:text-[8px] md:leading-4 lg:text-[9px]">
                تضمین اصالت و کیفیت کالا، با خیالی آسوده از فروشنده معتبر خرید کنید.
              </p>
            </div>
            <BadgeCheck className="mr-auto mt-0.5 hidden shrink-0 text-[#398BC5] sm:block" size={14} />
          </div>
        </div>
      </div>
    </section>
  );
}
