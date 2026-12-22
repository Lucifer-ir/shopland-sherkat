"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, BadgeCheck, ShieldCheck, Compass, MapPin, Navigation, LocateFixed, MapPinned } from "lucide-react";
import { assetPath } from "@/lib/asset-path";

const heroSlides = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  eyebrow: "هر چیزی که به دنبالش هستی، همینجاست!",
  title: "خرید به‌روزترین گوشی‌ها،",
  description:
    "از جدیدترین محصولات دیجیتال تا لوازم خانگی، پوشاک و سبک زندگی؛ هر چیزی که نیاز داری را چند کلیک پیدا کن.",
}));

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const touchStartX = useRef<number | null>(null);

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
        [aria-roledescription="carousel"] { touch-action: pan-y; }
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

        @keyframes watchTextEnter {
          from { opacity: 0; transform: translate3d(0, 18px, 0); filter: blur(3px); }
          to { opacity: 1; transform: translate3d(0, 0, 0); filter: blur(0); }
        }

        .watch-card-text {
          animation: watchTextEnter 650ms cubic-bezier(.16, 1, .3, 1) both;
        }

        .watch-card-text-title { animation-delay: 180ms; }
        .watch-card-text-description { animation-delay: 320ms; }
        .watch-card-text-link { animation-delay: 460ms; }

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
          .watch-image-enter,
          .watch-card-text {
            animation: none;
          }
        }
      `}</style>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_322px] md:gap-5 lg:gap-6">
        {/* اسلایدر اصلی */}
        <div
          className="relative isolate order-1 h-[530px] overflow-hidden rounded-[20px] bg-[#222B3A] text-white sm:h-[400px] md:h-[401px] md:rounded-[22px]"
          onPointerDown={(event) => {
            if (event.pointerType === "touch" || event.pointerType === "pen") {
              touchStartX.current = event.clientX;
            }
          }}
          onPointerUp={(event) => {
            if (touchStartX.current === null) return;
            const delta = event.clientX - touchStartX.current;
            if (Math.abs(delta) > 45) {
              setActiveSlide((current) =>
                (current + (delta < 0 ? 1 : -1) + heroSlides.length) % heroSlides.length,
              );
            }
            touchStartX.current = null;
          }}
          onPointerCancel={() => { touchStartX.current = null; }}
          aria-roledescription="carousel"
          aria-label="اسلایدهای ویژه"
        >
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_24%_58%,rgba(139,160,190,0.34)_0%,rgba(91,113,145,0.18)_25%,transparent_54%),linear-gradient(115deg,#3B4659_0%,#263244_52%,#1F2734_100%)]" />

          {/* تنها یک لایه اسلاید در هر لحظه؛ عناصر با فاصله زمانی وارد می‌شوند */}
          <div key={slide.id} className="absolute inset-0">
            <p className="hero-text-enter absolute right-5 top-[17px] z-40 max-w-[58%] text-right text-[12px] font-bold leading-[1.25] text-white/80 sm:hidden">
              {slide.eyebrow}
            </p>

            <div className="hero-image-enter pointer-events-none absolute bottom-[-8%] left-0 z-30 h-[60%] w-full sm:bottom-0 sm:left-0 sm:h-[54%] sm:w-[60%] md:left-0 md:h-[82%] md:w-[54%]">
              <Image
                src={assetPath("/images/home/herro/iphone_18.png")}
                alt="گوشی هوشمند"
                fill
                priority
                sizes="(max-width: 767px) 100vw, 54vw"
                className="origin-bottom scale-[0.86] object-contain object-bottom sm:scale-100"
              />
            </div>

            <div className="hero-text-enter relative z-10 ml-auto flex w-full flex-col items-start px-5 pt-12 text-right sm:px-6 sm:pt-8 md:w-[54%] md:px-6 md:pt-10 lg:px-9 lg:pt-12">
              <p className="hidden max-w-[72%] text-[12px] font-bold leading-[1] text-right text-white/75 sm:block sm:max-w-none sm:text-[11px]">
                {slide.eyebrow}
              </p>
              <h1 className="my-[10px] mt-[10px] mb-[10px] max-w-[90%] text-[24px] font-bold leading-[1] tracking-tight sm:mt-2 sm:mb-0 sm:my-0 sm:max-w-[78%] sm:text-[22px] md:mt-3 md:max-w-none md:whitespace-nowrap md:text-[23px] lg:text-[29px]" style={{ fontFamily: '"KalamehFaNum", sans-serif' }}>
                {slide.title}
              </h1>
              <p className="mt-1 mb-[10px] w-full max-w-full p-[5px] text-[13px] font-medium leading-[1.6] text-white/75 sm:mt-2 sm:mb-0 sm:max-w-[85%] sm:p-0 sm:text-[10px] sm:leading-6 md:mt-2 md:max-w-[490px] md:text-[11px] md:leading-7 lg:text-[12px]" style={{ fontFamily: '"Dana", sans-serif' }}>
                {slide.description}
              </p>
            </div>

            <div className="hero-guarantee-enter absolute left-3 right-3 top-[36%] z-20 flex min-h-[86px] flex-col items-stretch justify-center rounded-[16px] bg-white px-[22px] py-[22px] text-[#263746] sm:top-auto sm:bottom-[88px] sm:left-5 sm:right-5 sm:min-h-[72px] sm:px-4 md:bottom-5 md:left-7 md:right-7 md:min-h-[82px] md:px-5 md:py-3 lg:left-8 lg:right-8">
              <div className="min-w-0 text-right">
                <h2 className="mb-[10px] flex items-center gap-2 text-[14px] font-bold leading-[2] sm:text-[10px] sm:mb-1 md:text-[12px] md:leading-6" style={{ fontFamily: '"KalamehFaNum", sans-serif' }}>
                  <ShieldCheck size={18} strokeWidth={1.8} className="shrink-0 text-black" />
                  ضمانت اصالت و اورجینال بودن
                </h2>
                <p className="text-[14px] font-medium leading-[1.5] text-[#7B858F] sm:text-[9px] sm:leading-5 md:text-[11px] md:leading-6" style={{ fontFamily: '"Dana", sans-serif' }}>
                  تضمین اصالت و کیفیت کالا، با خیالی آسوده از فروشنده معتبر خرید کنید.
                </p>
              </div>
            </div>
          </div>

          {/* نشانگر شیشه‌ای اسلایدها */}
          <div className="absolute left-4 top-3 z-40 flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-2 shadow-lg backdrop-blur-xl sm:left-6 sm:top-5 sm:px-3.5 sm:py-2.5" dir="ltr">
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
          className="group relative order-2 mx-auto h-[210px] w-full max-w-[386px] overflow-hidden rounded-[24px] bg-[#F4F6F8] md:h-[401px] md:w-full md:max-w-none md:justify-self-stretch md:rounded-[22px]"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <Compass className="absolute right-[8%] top-[12%] h-8 w-8 rotate-12 text-[#398BC5] opacity-10" strokeWidth={1.5} />
            <MapPin className="absolute right-[42%] top-[18%] h-7 w-7 -rotate-12 text-[#E28B45] opacity-10" strokeWidth={1.6} />
            <Navigation className="absolute left-[12%] top-[14%] h-9 w-9 rotate-[32deg] text-[#398BC5] opacity-10" strokeWidth={1.5} />
            <LocateFixed className="absolute left-[38%] bottom-[14%] h-8 w-8 -rotate-12 text-[#2D9B83] opacity-10" strokeWidth={1.5} />
            <MapPinned className="absolute right-[16%] bottom-[12%] h-9 w-9 rotate-6 text-[#E28B45] opacity-10" strokeWidth={1.5} />
            <Navigation className="absolute left-[55%] top-[48%] h-6 w-6 -rotate-45 text-[#2D9B83] opacity-10" strokeWidth={1.5} />
          </div>

          <div className="watch-image-enter absolute inset-0 md:inset-x-0 md:bottom-0 md:top-[28%] md:h-[72%] md:w-full">
            <Image
              src={assetPath("/images/home/herro/whatch_mobile.png")}
              alt="ساعت‌های هوشمند اپل"
              fill
              priority
              sizes="100vw"
              className="origin-bottom-left scale-[0.64] object-contain object-left-bottom p-0 md:hidden"
            />
            <Image
              src={assetPath("/images/home/herro/whatch.png")}
              alt="ساعت‌های هوشمند اپل"
              fill
              priority
              sizes="322px"
              className="hidden !bottom-0 !top-auto !h-auto !w-full object-contain object-bottom p-0 md:block"
            />
          </div>

          <div className="relative z-10 flex h-full w-[68%] flex-col items-start px-4 pt-5 sm:p-4 md:w-full md:p-7 lg:p-8">
            <p className="watch-card-text watch-card-text-title text-right text-xl font-bold leading-[1] text-[#202833] sm:text-[14px] md:text-[17px] md:leading-7 lg:text-[19px]" style={{ fontFamily: '"KalamehFaNum", sans-serif' }}>
              ساعت‌های <span className="text-[#398BC5]">هوشمند اپل</span>
            </p>
            <p className="watch-card-text watch-card-text-description mt-2 text-right text-[12px] font-medium leading-[1] text-[#7D8792] sm:text-[9px] md:mt-1 md:text-[12px] md:leading-6" style={{ fontFamily: '"Dana", sans-serif' }}>
              خرید ساعت‌های اپل و دیگر برندها
            </p>
            <span className="watch-card-text watch-card-text-link mt-[30px] inline-flex items-center justify-center gap-2 text-[14px] font-normal leading-[1] text-[#398BC5] transition-all duration-300 group-hover:gap-3 sm:text-[9px] md:mt-3 md:gap-2 md:text-[12px]" style={{ fontFamily: '"Dana", sans-serif' }}>
              مشاهده فروشندگان
              <ArrowLeft size={12} className="md:!h-[15px] md:!w-[15px]" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
