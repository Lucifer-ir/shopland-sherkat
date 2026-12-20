"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronDownLeft,
  ChevronDownRight,
  ChevronUpLeft,
  ChevronUpRight,
} from "lucide-react";

const categoryCards = [
  {
    id: "stationery",
    title: "حس بهتر",
    description: "محصولات مدرسه و دانشگاه برای رسیدگی بیشتر به خودت.",
    tag: "لوازم تحریر",
    image: "/images/home/top-category/خودکار.png",
    href: "/categories/stationery",
    DirectionIcon: ChevronUpLeft,
  },
  {
    id: "home",
    title: "خانه‌ای زیباتر",
    description: "لوازم خانه و آشپزخانه برای داشتن فضایی دلنشین‌تر.",
    tag: "خانه و آشپزخانه",
    image: "/images/home/top-category/دیجیتال.png",
    href: "/categories/home",
    DirectionIcon: ChevronDownRight,
  },
  {
    id: "fashion",
    title: "استایل تو، انتخاب تو",
    description: "جدیدترین انتخاب‌ها برای ساختن استایلی متفاوت.",
    tag: "مد و پوشاک",
    image: "/images/home/top-category/پوشاک.png",
    href: "/categories/fashion",
    DirectionIcon: ChevronUpRight,
  },
  {
    id: "television",
    title: "تلویزیون",
    description: "تجربه تماشای هوشمند با انتخابی متناسب با خانه تو.",
    tag: "تکنولوژی",
    image: "/images/home/top-category/تلویزیون.png",
    href: "/categories/television",
    DirectionIcon: ChevronDownLeft,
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
          const DirectionIcon = item.DirectionIcon;

          return (
            <Link
              key={item.id}
              href={item.href}
              className="group relative isolate flex aspect-[308/362] min-h-[330px] flex-col overflow-hidden rounded-[20px] bg-[#F4F6F9] px-5 pt-5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(27,48,68,0.10)] sm:min-h-0"
            >
              {/* لایه روشن و هندسی پس‌زمینه */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(155deg,#F7F8FA_0%,#F1F3F7_56%,#F8F9FB_100%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-10 top-[28%] h-36 w-[125%] rotate-[-12deg] bg-white/35"
              />

              {/* متن بالای کارت */}
              <div className="relative z-20 flex items-start justify-between gap-2">
                <span className="shrink-0 rounded-full bg-white px-3 py-1.5 text-[10px] font-medium text-[#7D858E] shadow-[0_2px_8px_rgba(30,45,60,0.04)]">
                  {item.tag}
                </span>

                <div className="max-w-[72%] text-right">
                  <h3 className="text-[17px] font-extrabold leading-7 text-[#20252D] sm:text-[18px]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[10px] leading-[1.9] text-[#747D87] sm:text-[11px]">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* آیکون جهت‌دار بزرگ، بدون خط و دنباله */}
              <DirectionIcon
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[78px] left-4 z-10 h-[76px] w-[76px] text-[#AEB5BD]"
                strokeWidth={1.7}
              />

              {/* تصویر از نیمه کارت شروع می‌شود و تا لبه‌ها ادامه دارد */}
              <div className="absolute inset-x-0 bottom-0 z-10 h-[58%]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  priority={false}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#F4F6F9] to-transparent" />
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
