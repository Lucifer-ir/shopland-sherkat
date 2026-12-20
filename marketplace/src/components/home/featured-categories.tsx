"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownLeft,
  ArrowDownRight,
  ArrowUpLeft,
  ArrowUpRight,
  ArrowLeft,
} from "lucide-react";

const featuredCategories = [
  {
    id: "mobile",
    title: "موبایل و دیجیتال",
    description: "همراه تو در دنیای تکنولوژی",
    image: "/images/home/category/موبایل.png",
    href: "/categories/mobile",
    featured: true,
    arrow: ArrowUpLeft,
    arrowPosition: "left-7 top-7",
  },
  {
    id: "fashion",
    title: "مد و پوشاک",
    description: "استایل تازه، انتخاب‌های جذاب",
    image: "/images/home/category/مد-و-پوشاک.png",
    href: "/categories/fashion",
    arrow: ArrowDownRight,
    arrowPosition: "right-6 top-6",
  },
  {
    id: "home",
    title: "خانه و آشپزخانه",
    description: "زیبایی و آرامش در خانه",
    image: "/images/home/category/ماشین-لباسشویی.png",
    href: "/categories/home",
    arrow: ArrowUpRight,
    arrowPosition: "left-6 bottom-7",
  },
  {
    id: "supermarket",
    title: "سوپرمارکت",
    description: "خرید روزانه، ساده و سریع",
    image: "/images/home/category/سوپر مارکت.png",
    href: "/categories/supermarket",
    arrow: ArrowDownLeft,
    arrowPosition: "right-7 bottom-7",
  },
  {
    id: "stationery",
    title: "لوازم و زندگی",
    description: "برای ایده‌ها و لحظه‌های خلاقانه",
    image: "/images/home/category/لوازم-التحریر.png",
    href: "/categories/stationery",
    arrow: ArrowUpLeft,
    arrowPosition: "left-7 top-6",
  },
];

function CategoryFeatureCard({
  item,
}: {
  item: (typeof featuredCategories)[number];
}) {
  const Icon = item.arrow;

  return (
    <Link
      href={item.href}
      className={`group relative isolate block min-w-0 overflow-hidden rounded-[22px] bg-[#E9EEF2] ${item.featured ? "min-h-[300px] sm:min-h-[360px] lg:row-span-2 lg:min-h-[492px]" : "min-h-[190px] sm:min-h-[210px]"}`}
    >
      <Image
        src={item.image}
        alt={item.title}
        fill
        priority={item.featured}
        sizes={item.featured ? "(max-width: 767px) 100vw, 34vw" : "(max-width: 767px) 100vw, 32vw"}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#101820]/85 via-[#17232D]/25 to-[#17232D]/5" />
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10" />

      <Icon
        aria-hidden="true"
        className={`pointer-events-none absolute ${item.arrowPosition} h-20 w-20 rotate-[-8deg] text-white/[0.22] transition-all duration-500 group-hover:scale-110 group-hover:rotate-0 sm:h-24 sm:w-24`}
        strokeWidth={1.35}
      />

      <div className={`absolute inset-x-0 bottom-0 z-10 flex flex-col items-start p-5 text-right sm:p-6 ${item.featured ? "sm:p-7" : ""}`}>
        {item.featured && (
          <span className="mb-3 inline-flex items-center rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[9px] font-medium text-white shadow-sm backdrop-blur-md">
            انتخاب محبوب کاربران
          </span>
        )}
        <h3 className={`font-extrabold leading-7 text-white drop-shadow-sm ${item.featured ? "text-[19px] sm:text-[22px]" : "text-[15px] sm:text-[17px]"}`}>
          {item.title}
        </h3>
        <p className="mt-1 text-[10px] leading-5 text-white/85 drop-shadow-sm sm:text-[11px]">
          {item.description}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#1688C8]/90 px-4 py-2 text-[9px] font-semibold text-white shadow-[0_6px_18px_rgba(0,0,0,.14)] backdrop-blur-md transition-all duration-300 group-hover:gap-3 group-hover:bg-[#0878B8] sm:text-[10px]">
          مشاهده فروشگاه‌ها
          <ArrowLeft size={13} />
        </span>
      </div>

      <div className="pointer-events-none absolute inset-x-3 bottom-3 h-24 rounded-[18px] bg-gradient-to-t from-white/[0.10] to-transparent opacity-70 blur-xl" />
    </Link>
  );
}

export function FeaturedCategories() {
  const featured = featuredCategories[0];
  const secondary = featuredCategories.slice(1);

  return (
    <section
      dir="rtl"
      aria-labelledby="featured-categories-title"
      className="mx-auto w-full max-w-[1580px] px-4 pb-12 pt-5 sm:px-6 sm:pb-14 lg:px-8"
    >
      <header className="mb-5 text-center sm:mb-7">
        <h2
          id="featured-categories-title"
          className="text-[17px] font-extrabold leading-8 text-[#202833] sm:text-[20px]"
        >
          پیشنهادهای محبوب و معتبر
        </h2>
        <p className="mx-auto mt-1 max-w-[520px] text-[10px] leading-6 text-[#9299A1] sm:text-[11px]">
          با فروشگاه‌های مختلف آشنا شو و از بین محصولات متنوع، انتخاب کن.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-3 lg:grid-rows-2">
        <CategoryFeatureCard item={featured} />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:col-span-2 lg:row-span-2 lg:grid-cols-2 lg:grid-rows-2">
          {secondary.map((item) => (
            <CategoryFeatureCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
