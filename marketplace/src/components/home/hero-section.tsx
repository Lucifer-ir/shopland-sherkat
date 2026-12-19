"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, BadgeCheck, ShieldCheck } from "lucide-react";

const heroSlides = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  eyebrow: "هر چیزی که به دنبالش هستی، همینجاست!",
  title: "خرید به‌روزترین گوشی‌ها،",
  description:
    "از جدیدترین محصولات دیجیتال تا لوازم خانگی، پوشاک و سبک زندگی؛ هر چیزی که نیاز داری را چند کلیک پیدا کن.",
}));

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 9000);

    return () => window.clearInterval(timer);
  }, []);

  const slide = heroSlides[activeSlide];

  return (
    <section
      aria-label="پیشنهادهای ویژه لودو"
      className="mx-auto w-full max-w-[1580px] px-4 pb-8 pt-5 sm:px-6 sm:pb-10 sm:pt-7 lg:px-8 lg:pb-12 lg:pt-8"
      dir="rtl"
    >
      <style jsx>{`
        @keyframes heroImageEnter {
          from { opacity: 0; transform: translate3d(-18px, 30px, 0) scale(.97); }
          to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
        }

        @keyframes heroTextEnter {
          from { opacity: 0; transform: translate3d(0, 18px, 0); filter: blur(4px); }
          to { opacity: 1; transform: translate3d(0, 0, 0); filter: blur(0); }
        }

        @keyframes heroGuaranteeEnter {
          from { opacity: 0; transform: translate3d(0, 24px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }

        @keyframes watchImageEnter {
          from { opacity: 0; transform: translate3d(0, 22px, 0) scale(.985); }
          to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
        }

        .watch-image-enter {
          animation: watchImageEnter 900ms cubic-bezier(.16, 1, .3, 1) 180ms both;
        }

        .hero-image-enter {
          animation: heroImageEnter 850ms cubic-bezier(.16, 1, .3, 1) 80ms both;
        }

        .hero-text-enter {
          animation: heroTextEnter 700ms cubic-bezier(.22, 1, .36, 1) 260ms both;
        }

        .hero-guarantee-enter {
          animation: heroGuaranteeEnter 760ms cubic-bezier(.16, 1, .3, 1) 520ms both;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-image-enter,
          .hero-text-enter,
          .hero-guarantee-enter,
          .watch-image-enter {
            animation: none;
          }
        }
      `}</style>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,2.45fr)_minmax(0,1fr)] md:gap-5 lg:gap-6">
        {/* اسلایدر اصلی */}
        <div
          className="relative isolate order-1 h-[400px] overflow-hidden rounded-[22px] bg-[#222B3A] text-white"
          aria-roledescription="carousel"
          aria-label="اسلایدهای ویژه"
        >
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_24%_58%,rgba(139,160,190,0.34)_0%,rgba(91,113,145,0.18)_25%,transparent_54%),linear-gradient(115deg,#3B4659_0%,#263244_52%,#1F2734_100%)]" />

          {/* تنها یک لایه اسلاید در هر لحظه؛ عناصر با فاصله زمانی وارد می‌شوند */}
          <div key={slide.id} className="absolute inset-0">
            <div className="hero-image-enter pointer-events-none absolute bottom-0 left-0 z-30 h-[72%] w-[56%] sm:h-[78%] sm:w-[55%] md:h-[82%] md:w-[54%]">
              <Image
                src="/images/home/herro/iphone_18.png"
                alt="گوشی هوشمند"
                fill
                priority
                sizes="(max-width: 767px) 56vw, 54vw"
                className="object-contain object-bottom"
              />
            </div>

            <div className="hero-text-enter relative z-10 ml-auto flex w-full flex-col items-start px-5 pt-8 text-right sm:px-8 sm:pt-10 md:w-[54%] md:px-6 md:pt-10 lg:px-9 lg:pt-12">
              <p className="text-[10px] font-medium text-white/75 sm:text-[11px]">
                {slide.eyebrow}
              </p>
              <h1 className="mt-3 whitespace-nowrap text-[21px] font-black leading-[1.7] tracking-tight sm:text-[25px] md:text-[23px] lg:text-[29px]">
                {slide.title}
              </h1>
              <p className="mt-2 max-w-[490px] text-[11px] leading-7 text-white/75 sm:text-[12px] sm:leading-8 md:text-[11px] lg:text-[12px]">
                {slide.description}
              </p>
            </div>

            <div className="hero-guarantee-enter absolute bottom-4 left-4 right-4 z-20 flex min-h-[76px] items-center gap-3 rounded-xl bg-white px-4 py-3 text-[#263746] sm:bottom-5 sm:left-6 sm:right-6 sm:min-h-[82px] sm:px-5 md:bottom-5 md:left-7 md:right-7 lg:left-8 lg:right-8">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F0F7FC] text-[#398BC5]">
                <ShieldCheck size={18} strokeWidth={1.8} />
              </span>
              <div className="min-w-0 flex-1 text-right">
                <h2 className="text-[11px] font-bold leading-6 sm:text-[12px]">
                  ضمانت اصالت و اورجینال بودن
                </h2>
                <p className="mt-0.5 text-[10px] leading-5 text-[#7B858F] sm:text-[11px]">
                  تضمین اصالت و کیفیت کالا، با خیالی آسوده از فروشنده معتبر خرید کنید.
                </p>
              </div>
              <BadgeCheck className="shrink-0 text-[#398BC5]" size={17} />
            </div>
          </div>

          {/* نشانگر شیشه‌ای اسلایدها */}
          <div className="absolute left-4 top-4 z-40 flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-2 shadow-lg backdrop-blur-xl sm:left-6 sm:top-5 sm:px-3.5 sm:py-2.5" dir="ltr">
            {heroSlides.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`رفتن به اسلاید ${index + 1}`}
                aria-current={activeSlide === index ? "true" : undefined}
                onClick={() => setActiveSlide(index)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  activeSlide === index
                    ? "w-6 bg-white"
                    : "w-1.5 bg-white/45 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>

        {/* کارت ساعت در سمت چپ */}
        <Link
          href="/shops"
          className="group relative order-2 h-[400px] overflow-hidden rounded-[22px] bg-[#F4F6F8]"
        >
          <Image
            src="/images/home/herro/whatch.png"
            alt="ساعت‌های هوشمند اپل"
            fill
            priority
            sizes="(max-width: 767px) 100vw, 30vw"
            className="watch-image-enter object-cover object-center transition-transform duration-700 group-hover:scale-[1.015]"
          />

          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#F4F6F8]/95 via-transparent to-transparent" />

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
      </div>
    </section>
  );
}
