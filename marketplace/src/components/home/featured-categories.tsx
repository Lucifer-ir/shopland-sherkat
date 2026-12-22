"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChevronLeft } from "lucide-react";
import { assetPath } from "@/lib/asset-path";

const categoryCards = [
  {
    id: "stationery",
    title: "حس بهتر",
    description: "محصولات مدرسه و دانشگاه برای رسیدگی بیشتر به خودت.",
    tag: "لوازم تحریر",
    image: "/images/home/top-category/pen.png",
    href: "/categories/stationery",
    direction: "rotate-[30deg]",
    iconPosition: "-top-[120px] -right-[120px]",
  },
  {
    id: "home",
    title: "خانه‌ای زیباتر",
    description: "لوازم خانه و آشپزخانه برای داشتن فضایی دلنشین‌تر.",
    tag: "خانه و آشپزخانه",
    image: "/images/home/top-category/Refrigerator.png",
    href: "/categories/home",
    direction: "rotate-[60deg]",
    iconPosition: "-bottom-[120px] -right-[120px]",
  },
  {
    id: "fashion",
    title: "استایل تو، انتخاب تو",
    description: "جدیدترین انتخاب‌ها برای ساختن استایلی متفاوت.",
    tag: "مد و پوشاک",
    image: "/images/home/top-category/clothing.png",
    href: "/categories/fashion",
    direction: "rotate-[40deg]",
    iconPosition: "-top-[120px] -left-[120px]",
  },
  {
    id: "television",
    title: "دنیای دیجیتال",
    description: "جدیدترین محصولات دیجیتال برای تجربه‌ای هوشمندتر و متفاوت‌تر.",
    tag: "تکنولوژی",
    image: "/images/home/top-category/Television.png",
    href: "/categories/television",
    direction: "rotate-[150deg]",
    iconPosition: "-bottom-[120px] -left-[120px]",
  },
];

export function FeaturedCategories() {
  return (
    <section
      dir="rtl"
      aria-label="دسته‌بندی‌های منتخب"
      className="mx-auto w-full max-w-[1580px] px-4 pb-12 pt-5 sm:px-6 sm:pb-14 lg:px-8"
    >
      <div className="featured-categories-track -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-4">
        {categoryCards.map((item) => {
          const direction = item.direction;
          const iconPosition = item.iconPosition;

          return (
            <Link
              key={item.id}
              href={item.href}
              className="group relative isolate flex h-[258px] w-[82%] min-w-[82%] shrink-0 snap-start flex-col overflow-hidden rounded-[18px] bg-[#F4F6F9] px-4 pt-4 transition duration-500 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(27,48,68,0.10)] sm:h-auto sm:w-auto sm:min-w-0 sm:aspect-[308/362] sm:rounded-[20px] sm:px-5 sm:pt-5"
            >
              {/* متن بالای کارت */}
              <div className="relative z-20 text-right">
                <div className="flex items-center justify-between gap-2">
                  <h3 className={`min-w-0 leading-[1] text-[#20252D] ${item.id === "television" ? "text-[20px] font-bold" : "text-[14px] font-extrabold sm:text-[18px] sm:leading-7"}`} style={item.id === "television" ? { fontFamily: '"KalamehFaNum", sans-serif', fontWeight: 700 } : undefined}>
                    {item.title}
                  </h3>
                  <span className={`shrink-0 rounded-full bg-white px-2.5 py-1 text-[#7D858E] shadow-[0_2px_8px_rgba(30,45,60,0.04)] sm:px-3 sm:py-1.5 ${item.id === "television" ? "text-[12px] font-medium leading-[1]" : "text-[9px] font-medium sm:text-[10px]"}`} style={item.id === "television" ? { fontFamily: '"DanaFaNum", sans-serif', fontWeight: 500 } : undefined}>
                    {item.tag}
                  </span>
                </div>
                <p className={`mt-1.5 text-[#747D87] sm:mt-2 ${item.id === "television" ? "text-[12px] font-medium leading-[1]" : "text-[9px] leading-[1.8] sm:text-[11px] sm:leading-[1.9]"}`} style={item.id === "television" ? { fontFamily: '"DanaFaNum", sans-serif', fontWeight: 500 } : undefined}>
                  {item.description}
                </p>
              </div>

              {/* آیکون جهت‌دار بزرگ، بدون خط و دنباله */}
              <ChevronLeft
                aria-hidden="true"
                className={`pointer-events-none absolute z-10 h-[300px] w-[300px] text-[#B8B8B8]/20 sm:h-[420px] sm:w-[420px] ${iconPosition} ${direction}`}
                strokeWidth={1.7}
              />

              {/* فقط نیمه بالایی تصویر از نیمه کارت به پایین نمایش داده می‌شود */}
              <div className="absolute inset-x-0 bottom-0 top-[39%] z-10 overflow-hidden sm:top-[42%]">
                <Image
                  src={assetPath(item.image)}
                  alt={item.title}
                  fill
                  priority={false}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="object-contain object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
              </div>

              {/* دکمه روی تصویر */}
              <span className={`absolute bottom-3 left-3 z-30 inline-flex items-center gap-2 rounded-[11px] bg-[#1688C8] px-3 py-2.5 text-white shadow-[0_5px_14px_rgba(22,136,200,0.18)] transition-all duration-300 group-hover:gap-3 group-hover:bg-[#0878B8] sm:bottom-4 sm:left-4 sm:rounded-[13px] sm:px-4 sm:py-3 ${item.id === "television" ? "text-[14px] font-medium leading-[1]" : "text-[9px] font-semibold sm:text-[10px]"}`} style={item.id === "television" ? { fontFamily: '"DanaFaNum", sans-serif', fontWeight: 500 } : undefined}>
                مشاهده فروشنده‌ها
                <ArrowLeft size={13} />
              </span>
            </Link>
          );
        })}
      </div>
      <style jsx>{`
        .featured-categories-track { scrollbar-width: none; -ms-overflow-style: none; -webkit-overflow-scrolling: touch; }
        .featured-categories-track::-webkit-scrollbar { display: none; }
        @media (min-width: 640px) {
          .featured-categories-track { overflow-x: visible; }
        }
      `}</style>
    </section>
  );
}
