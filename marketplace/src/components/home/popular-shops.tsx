"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Star } from "lucide-react";
import { useRef } from "react";
import { assetPath } from "@/lib/asset-path";

type Shop = {
  id: number;
  name: string;
  subtitle: string;
  image: string;
  products: number;
  rating: string;
  featured?: boolean;
  verified?: boolean;
};

const shops: Shop[] = [
  {
    id: 1,
    name: "دیجیتال پلاس",
    subtitle: "همراه تو در دنیای تکنولوژی",
    image: "/images/home/shops/1.jpg",
    products: 80,
    rating: "۴.۵",
    featured: true,
    verified: true,
  },
  {
    id: 2,
    name: "خانه مدرن",
    subtitle: "زیبایی و آرامش در خانه",
    image: "/images/home/shops/2.jpg",
    products: 52,
    rating: "۴.۲",
  },
  {
    id: 3,
    name: "مد استایل",
    subtitle: "انتخابی برای سلیقه خاص شما",
    image: "/images/home/shops/3.jpg",
    products: 64,
    rating: "۴.۷",
  },
  {
    id: 4,
    name: "رنگین کمان",
    subtitle: "دنیایی از رنگ و تنوع",
    image: "/images/home/shops/4.jpg",
    products: 38,
    rating: "۴.۳",
  },
  {
    id: 5,
    name: "لوازم و زندگی",
    subtitle: "هر آنچه برای زندگی بهتر نیاز دارید",
    image: "/images/home/shops/5.jpg",
    products: 45,
    rating: "۴.۶",
  },
];

function ShopCard({ shop, large = false }: { shop: Shop; large?: boolean }) {
  return (
    <Link
      href={`/shops/${shop.id}`}
      className={`group relative isolate block min-w-0 overflow-hidden rounded-[20px] bg-[#202B38] text-white ${large ? "h-[290px] sm:h-[360px] lg:col-start-3 lg:row-span-2 lg:h-full" : "h-[220px] sm:h-[235px]"}`}
    >
      <Image
        src={assetPath(shop.image)}
        alt={shop.name}
        fill
        priority={shop.featured}
        draggable={false}
        onDragStart={(event) => event.preventDefault()}
        sizes={large ? "(max-width: 640px) 86vw, (max-width: 1024px) 70vw, 34vw" : "(max-width: 640px) 86vw, 30vw"}
        className="pointer-events-none select-none object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
      />
      <span className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-[#101722]/85 via-[#101722]/20 to-[#101722]/15" />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[38%] bg-gradient-to-t from-white/20 via-white/7 to-transparent backdrop-blur-[1.5px]" />
      <div className="absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1.5 text-[9px] font-semibold text-[#303944] shadow-sm backdrop-blur-md sm:text-[10px]">
            <Star size={11} className="fill-[#EABF36] text-[#EABF36]" />
            {shop.rating}
          </span>
          <span className="rounded-full bg-white/95 px-2.5 py-1.5 text-[9px] font-semibold text-[#303944] shadow-sm backdrop-blur-md sm:text-[10px]">
            {new Intl.NumberFormat("fa-IR").format(shop.products)} محصول
          </span>
        </div>
        {shop.verified && (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#087FA5]/90 px-2.5 py-1.5 text-[9px] font-semibold text-white backdrop-blur-md sm:text-[10px]">
            <ShieldCheck size={13} />
            ضمانت از طرف فروشگاه
          </span>
        )}
      </div>
      <div className={`absolute inset-x-4 bottom-4 z-10 text-right sm:inset-x-5 sm:bottom-5 ${large ? "sm:bottom-7" : ""}`}>
        <h3 className="text-[20px] font-bold leading-[1] text-white drop-shadow-sm" style={{ fontFamily: '"KalamehFaNum", sans-serif', fontWeight: 700 }}>
          {shop.name}
        </h3>
        <p className="mt-1 text-[14px] font-normal leading-[1] text-white/90 drop-shadow-sm" style={{ fontFamily: '"DanaFaNum", sans-serif', fontWeight: 400 }}>
          {shop.subtitle}
        </p>
      </div>
    </Link>
  );
}

export function PopularShops() {
  const mobileTrack = useRef<HTMLDivElement>(null);

  return (
    <section
      aria-labelledby="popular-shops-title"
      dir="rtl"
      className="mx-auto w-full max-w-[1580px] overflow-hidden px-4 pb-10 pt-5 sm:px-6 sm:pb-12 sm:pt-7 lg:px-8"
    >
      <header className="mb-5 text-right sm:mb-6 sm:text-center">
        <h2
          id="popular-shops-title"
          className="text-[18px] font-bold leading-[1] text-right text-[#202833] sm:text-center sm:text-[20px]" style={{ fontFamily: '"KalamehFaNum", sans-serif', fontWeight: 700 }}
        >
          فروشگاه‌های محبوب و معتبر
        </h2>
        <p className="mt-2 max-w-[560px] text-[14px] font-normal leading-[1] text-right text-[#8A929A] sm:mx-auto sm:text-center" style={{ fontFamily: '"DanaFaNum", sans-serif', fontWeight: 400 }}>
          با فروشگاه‌های مختلف آشنا شو و از بین محصولات متنوعشون انتخاب کن.
        </p>
      </header>

      <div dir="ltr" className="hidden grid-cols-[1fr_1fr_1.08fr] grid-rows-2 gap-3 lg:grid lg:gap-4">
        <div className="col-start-3 row-span-2 min-h-0"><ShopCard shop={shops[0]} large /></div>
        <div className="col-start-2 row-start-1 min-h-0"><ShopCard shop={shops[1]} /></div>
        <div className="col-start-1 row-start-1 min-h-0"><ShopCard shop={shops[2]} /></div>
        <div className="col-start-2 row-start-2 min-h-0"><ShopCard shop={shops[3]} /></div>
        <div className="col-start-1 row-start-2 min-h-0"><ShopCard shop={shops[4]} /></div>
      </div>

      <div
        ref={mobileTrack}
        className="popular-shops-track -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:hidden"
      >
        {shops.map((shop) => (
          <div key={shop.id} className="w-[86%] min-w-[86%] snap-start sm:w-[62%] sm:min-w-[62%]">
            <ShopCard shop={shop} large />
          </div>
        ))}
      </div>

      <div dir="ltr" className="mt-6 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/shops"
          className="order-2 inline-flex flex-row-reverse items-center gap-2 self-start text-[10px] font-medium text-[#398BC5] transition-colors hover:text-[#176FA9] sm:order-1 sm:self-auto sm:text-[11px]"
        >
          مشاهده همه فروشگاه‌ها
          <ArrowLeft size={14} />
        </Link>

        <div className="order-1 flex items-center gap-3 sm:order-2" dir="rtl">
          <div className="flex -space-x-3 [direction:rtl]">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#17191F] text-[13px] font-bold text-white shadow-sm">✦</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#D52B8A] text-[13px] font-bold text-white shadow-sm">◆</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#5750D8] text-[13px] font-bold text-white shadow-sm">✦</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#E4B51E] text-[13px] font-bold text-white shadow-sm">✦</span>
            <span className="flex h-9 min-w-9 items-center justify-center rounded-full border-2 border-white bg-white px-1 text-[10px] font-extrabold text-[#252B33] shadow-md">+۱۰</span>
          </div>
          <div className="text-right">
            <p className="text-[12px] font-bold leading-[1] text-right text-[#252B33]" style={{ fontFamily: '"DanaFaNum", sans-serif', fontWeight: 700 }}>از ۱۵ فروشنده معتبر</p>
            <p className="mt-1 text-[10px] font-normal leading-6 text-right text-[#9299A1]" style={{ fontFamily: '"DanaFaNum", sans-serif', fontWeight: 400 }}>دسترسی به محصولات متنوع از فروشگاه‌های مختلف</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .popular-shops-track { scrollbar-width: none; -ms-overflow-style: none; }
        .popular-shops-track::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  );
}
