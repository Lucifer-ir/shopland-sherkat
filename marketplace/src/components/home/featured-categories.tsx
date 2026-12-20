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
    title: "تلویزیون",
    description: "تجربه تماشای هوشمند با انتخابی متناسب با خانه تو.",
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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {categoryCards.map((item) => {
          const direction = item.direction;
          const iconPosition = item.iconPosition;

          return (
            <Link
              key={item.id}
              href={item.href}
              className="group relative isolate flex aspect-[308/362] min-h-[330px] flex-col overflow-hidden rounded-[20px] bg-[#F4F6F9] px-5 pt-5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(27,48,68,0.10)] sm:min-h-0"
            >
              {/* متن بالای کارت */}
              <div className="relative z-20 text-right">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="min-w-0 text-[17px] font-extrabold leading-7 text-[#20252D] sm:text-[18px]">
                    {item.title}
                  </h3>
                  <span className="shrink-0 rounded-full bg-white px-3 py-1.5 text-[10px] font-medium text-[#7D858E] shadow-[0_2px_8px_rgba(30,45,60,0.04)]">
                    {item.tag}
                  </span>
                </div>
                <p className="mt-2 text-[10px] leading-[1.9] text-[#747D87] sm:text-[11px]">
                  {item.description}
                </p>
              </div>

              {/* آیکون جهت‌دار بزرگ، بدون خط و دنباله */}
              <ChevronLeft
                aria-hidden="true"
                className={`pointer-events-none absolute z-10 h-[420px] w-[420px] text-[#B8B8B8]/20 ${iconPosition} ${direction}`}
                strokeWidth={1.7}
              />

              {/* فقط نیمه بالایی تصویر از نیمه کارت به پایین نمایش داده می‌شود */}
              <div className="absolute inset-x-0 bottom-0 top-[42%] z-10 overflow-hidden">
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
              <span className="absolute bottom-4 left-4 z-30 inline-flex items-center gap-2 rounded-[13px] bg-[#1688C8] px-4 py-3 text-[10px] font-semibold text-white shadow-[0_5px_14px_rgba(22,136,200,0.18)] transition-all duration-300 group-hover:gap-3 group-hover:bg-[#0878B8]">
                مشاهده فروشنده‌ها
                <ArrowLeft size={13} />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
