"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProductCard, type Product } from "@/components/home/amazing-products";

const bestSellingProducts: Product[] = [
  {
    id: "mobile-best-tv",
    title: "تلویزیون LED هوشمند دوو مدل ۵۵ اینچ",
    image: "/images/home/amazing_product/tv.png",
    category: "samsung",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "دیجیتال پلاس",
    topBadge: "پرفروش",
    href: "/products/daewoo-smart-tv",
  },
  {
    id: "mobile-best-adapter",
    title: "شارژر دیواری اپل مدل USB-C",
    image: "/images/home/amazing_product/adaptour.png",
    category: "iphone",
    price: "۲٬۹۴۹٬۰۰۰",
    oldPrice: "۳٬۴۰۰٬۰۰۰",
    badge: "دیجیتال پلاس",
    topBadge: "پرفروش",
    href: "/products/apple-adapter",
    maxQuantity: 1,
  },
  {
    id: "mobile-best-ps5",
    title: "کنسول بازی سونی مدل PlayStation 5 Pro",
    image: "/images/home/amazing_product/ps5.png",
    category: "samsung",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "دیجیتال پلاس",
    topBadge: "پرفروش",
    href: "/products/playstation-5-pro",
  },
  {
    id: "mobile-best-laptop",
    title: "لپ‌تاپ گیمینگ لنوو IdeaPad Gaming",
    image: "/images/home/amazing_product/laptob.png",
    category: "xiaomi",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "دیجیتال پلاس",
    topBadge: "پرفروش",
    href: "/products/lenovo-ideapad-gaming",
  },
];

export function BestSellingMobile() {
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  return (
    <section
      dir="rtl"
      aria-labelledby="best-selling-mobile-title"
      className="mx-auto w-full max-w-[1580px] px-4 pb-10 pt-2 sm:px-6 sm:pb-12 lg:px-8"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch">
        <aside className="relative flex h-[190px] w-full shrink-0 flex-col justify-center overflow-hidden rounded-[22px] bg-gradient-to-br from-[#55A6D8] via-[#268BCB] to-[#0876B9] px-6 text-white sm:h-[210px] lg:h-[453px] lg:w-[220px] lg:px-5">
          <div className="absolute -left-12 -top-14 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-16 -right-10 h-48 w-48 rounded-full bg-[#075D9A]/20 blur-2xl" />
          <div className="relative z-10">
            <h2
              id="best-selling-mobile-title"
              className="text-right text-[19px] font-extrabold leading-8 sm:text-[22px]"
            >
              پرفروش‌ترین‌های موبایل
            </h2>
            <p className="mt-1 text-right text-[11px] text-white/85 sm:text-[12px]">
              برترین‌ها را بخرید
            </p>
            <Link
              href="/products?category=mobile&sort=best-selling"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-2 text-[10px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
            >
              مشاهده محصولات
              <ArrowLeft size={14} />
            </Link>
          </div>
          <ArrowLeft className="absolute left-5 top-1/2 hidden -translate-y-1/2 text-white/80 lg:block" size={18} />
          <ArrowLeft className="absolute left-5 top-1/2 -translate-y-1/2 text-white/80 lg:hidden" size={18} />
        </aside>

        <div className="hidden min-w-0 flex-1 grid-cols-4 gap-3 lg:grid">
          {bestSellingProducts.map((product) => (
            <div key={product.id} className="min-w-0">
              <ProductCard
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={() =>
                  setFavorites((current) =>
                    current.includes(product.id)
                      ? current.filter((id) => id !== product.id)
                      : [...current, product.id],
                  )
                }
                onQuickView={() => setQuickView(product)}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="best-selling-mobile-track -mx-4 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:hidden">
        {bestSellingProducts.map((product) => (
          <div key={product.id} className="w-[78%] min-w-[78%] snap-start sm:w-[308px] sm:min-w-[308px]">
            <ProductCard
              product={product}
              isFavorite={favorites.includes(product.id)}
              onToggleFavorite={() =>
                setFavorites((current) =>
                  current.includes(product.id)
                    ? current.filter((id) => id !== product.id)
                    : [...current, product.id],
                )
              }
              onQuickView={() => setQuickView(product)}
            />
          </div>
        ))}
      </div>

      {quickView && (
        <div
          className="fixed inset-0 z-[300] flex items-center justify-center bg-[#111827]/45 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="مشاهده سریع محصول"
          onClick={() => setQuickView(null)}
        >
          <div
            className="w-full max-w-[420px] rounded-2xl bg-white p-5 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="text-right text-[13px] font-bold text-[#263746]">{quickView.title}</div>
            <div className="mt-2 text-right text-[12px] font-extrabold text-[#202833]">{quickView.price} ریال</div>
            <div className="mt-4 flex gap-2">
              <Link href={quickView.href} className="flex flex-1 items-center justify-center rounded-xl bg-gradient-to-br from-[#55A9D7] to-[#287FB5] px-4 py-3 text-[11px] font-semibold text-white">
                مشاهده محصول
              </Link>
              <button type="button" onClick={() => setQuickView(null)} className="rounded-xl bg-[#F1F5F8] px-4 text-[10px] font-semibold text-[#66717C]">
                بستن
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .best-selling-mobile-track { scrollbar-width: none; -ms-overflow-style: none; }
        .best-selling-mobile-track::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  );
}
