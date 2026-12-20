"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpLeft, ArrowUpRight, ArrowDownLeft, ArrowDownRight } from "lucide-react";

const categoryCards = [
  {
    id: "stationery",
    title: "حس بهتر",
    description: "محصولات خاص و کاربردی برای سلیقه‌های متفاوت.",
    tag: "لوازم تحریر",
    image: "/images/home/category/لوازم-التحریر.png",
    href: "/categories/stationery",
    arrow: ArrowUpLeft,
  },
  {
    id: "home",
    title: "خانه‌ای زیباتر",
    description: "لوازم خانه و آشپزخانه برای زندگی دلنشین‌تر.",
    tag: "خانه و آشپزخانه",
    image: "/images/home/category/ماشین-لباسشویی.png",
    href: "/categories/home",
    arrow: ArrowDownRight,
  },
  {
    id: "fashion",
    title: "استایل تو، انتخاب تو",
    description: "جدیدترین ترندها و انتخاب‌های جذاب برای استایل تو.",
    tag: "مد و پوشاک",
    image: "/images/home/category/مد-و-پوشاک.png",
    href: "/categories/fashion",
    arrow: ArrowUpRight,
  },
  {
    id: "mobile",
    title: "تلویزیون",
    description: "محصولات دیجیتال، هوشمند و متنوع.",
    tag: "تکنولوژی",
    image: "/images/home/category/موبایل.png",
    href: "/categories/mobile",
    arrow: ArrowDownLeft,
  },
];

export function FeaturedCategories() {
  return (
    <section
      dir="rtl"
      aria-label="دسته‌بندی‌های منتخب"
      className="mx-auto w-full max-w-[1580px] px-4 pb-12 pt-5 sm:px-6 sm:pb-14 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {categoryCards.map((item) => {
          const DirectionIcon = item.arrow;

          return (
            <Link
              key={item.id}
              href={item.href}
              className="group relative flex min-h-[270px] flex-col overflow-hidden rounded-[20px] bg-[#F3F5F8] px-5 pt-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(27,48,68,0.10)] sm:min-h-[290px] lg:min-h-[255px]"
            >
              <div className="relative z-10 flex items-start justify-between gap-3">
                <span className="rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-medium text-[#89919A] shadow-sm">
                  {item.tag}
                </span>
                <div className="text-right">
                  <h3 className="text-[15px] font-extrabold leading-7 text-[#202833] sm:text-[16px]">
                    {item.title}
                  </h3>
                  <p className="mt-1 max-w-[190px] text-[9px] leading-5 text-[#858D96] sm:text-[10px]">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="relative mt-auto h-[145px] w-full sm:h-[160px] lg:h-[145px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="object-contain object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
              </div>

              <DirectionIcon
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 left-5 h-16 w-16 text-[#398BC5]/[0.13] transition-all duration-500 group-hover:scale-110 group-hover:text-[#398BC5]/[0.22]"
                strokeWidth={1.5}
              />

              <span className="absolute bottom-3 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-xl bg-[#1688C8] px-4 py-2 text-[9px] font-semibold text-white shadow-[0_5px_14px_rgba(22,136,200,0.22)] transition-all duration-300 group-hover:gap-3 group-hover:bg-[#0878B8]">
                مشاهده فروشگاه‌ها
                <ArrowLeft size={12} />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
