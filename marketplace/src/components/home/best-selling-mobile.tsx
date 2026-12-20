"use client";

import { useMemo, useState } from "react";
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
  {
    id: "mobile-best-tv-2",
    title: "تلویزیون هوشمند LED دوو مدل ۵۵ اینچ",
    image: "/images/home/amazing_product/tv.png",
    category: "samsung",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "دیجیتال پلاس",
    topBadge: "پرفروش",
    href: "/products/daewoo-smart-tv",
  },
  {
    id: "mobile-best-adapter-2",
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
    id: "mobile-best-ps5-2",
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
    id: "mobile-best-laptop-2",
    title: "لپ‌تاپ گیمینگ لنوو IdeaPad Gaming",
    image: "/images/home/amazing_product/laptob.png",
    category: "xiaomi",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "دیجیتال پلاس",
    topBadge: "پرفروش",
    href: "/products/lenovo-ideapad-gaming",
  },
  {
    id: "mobile-best-tv-3",
    title: "تلویزیون LED هوشمند دوو مدل ۵۵ اینچ",
    image: "/images/home/amazing_product/tv.png",
    category: "samsung",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "دیجیتال پلاس",
    topBadge: "پرفروش",
    href: "/products/daewoo-smart-tv",
  },
];

const filters = [
  { id: "all", label: "همه" },
  { id: "iphone", label: "آیفون" },
  { id: "samsung", label: "سامسونگ" },
  { id: "xiaomi", label: "شیائومی" },
] as const;

export function BestSellingMobile() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  const visibleProducts = useMemo(
    () =>
      activeFilter === "all"
        ? bestSellingProducts
        : bestSellingProducts.filter((product) => product.category === activeFilter),
    [activeFilter],
  );

  const renderProduct = (product: Product) => (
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
  );

  return (
    <section
      dir="rtl"
      aria-labelledby="best-selling-mobile-title"
      className="mx-auto w-full max-w-[1580px] px-4 pb-10 pt-2 sm:px-6 sm:pb-12 lg:px-8"
    >
      <div dir="rtl" className="flex flex-col gap-0 lg:flex-row lg:items-stretch lg:gap-0">
        <aside dir="rtl" className="relative z-0 order-2 mt-5 flex min-h-[150px] w-full shrink-0 flex-col overflow-hidden rounded-[24px] bg-gradient-to-br from-[#55A6D8] via-[#268BCB] to-[#0876B9] px-4 pt-5 text-white sm:min-h-[160px] lg:order-1 lg:mt-0 lg:relative lg:top-0 lg:z-0 lg:h-full lg:min-h-[460px] lg:w-[220px] lg:self-stretch lg:flex-none lg:rounded-[24px] lg:px-5 lg:pt-7">
          <div className="absolute -left-12 -top-14 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-16 -right-10 h-48 w-48 rounded-full bg-[#075D9A]/20 blur-2xl" />
          <div className="relative z-20 ml-auto flex w-full max-w-[145px] shrink-0 flex-col items-end self-start text-right lg:w-full lg:max-w-none">
            <h2 id="best-selling-mobile-title" className="text-right text-[19px] font-extrabold leading-8 sm:text-[22px] lg:text-[18px] lg:leading-7">پرفروش‌ترین‌های موبایل</h2>
            <p className="mt-1 text-right text-[11px] text-white/85 sm:text-[12px]">برترین‌ها را بخرید</p>
            <Link href="/products?category=mobile&sort=best-selling" className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-2 text-[10px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25">
              مشاهده محصولات <ArrowLeft size={14} />
            </Link>
          </div>
        </aside>

        <div dir="rtl" className="relative z-10 order-1 flex min-w-0 w-full flex-col gap-3 lg:order-2 lg:relative lg:z-10 lg:-mr-5 lg:flex-1">
          <div dir="rtl" className="hidden w-full items-center justify-end text-left lg:flex lg:pr-16">
            <div
              role="tablist"
              aria-label="دسته‌بندی پرفروش‌ها"
              className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-[#F3F5F7] p-1"
            >
              {filters.map((filter) => {
                const active = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`shrink-0 rounded-full px-4 py-2.5 text-[10px] font-medium transition-all duration-300 sm:px-5 sm:text-[11px] ${
                      active
                        ? "bg-white text-[#398BC5] shadow-[0_1px_4px_rgba(30,55,75,0.10)]"
                        : "text-[#737D87] hover:text-[#263746]"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div key={`desktop-${activeFilter}`} className="best-selling-products-enter hidden min-w-0 flex-1 grid-cols-4 gap-3 lg:grid">
            {visibleProducts.map((product) => (
              <div key={product.id} className="min-w-0">
                {renderProduct(product)}
              </div>
            ))}
            {visibleProducts.length === 0 && (
              <div className="col-span-4 flex min-h-[220px] items-center justify-center rounded-[18px] bg-[#F5F7F9] text-[12px] text-[#8996A1]">
                محصولی در این دسته‌بندی موجود نیست.
              </div>
            )}
          </div>

          <div key={`mobile-${activeFilter}`} className="best-selling-products-enter best-selling-mobile-track -mx-4 flex snap-x snap-mandatory justify-center gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:hidden">
            {visibleProducts.map((product) => (
              <div key={product.id} className="w-[65%] min-w-[65%] translate-x-[-15px] snap-start sm:w-[308px] sm:min-w-[308px] sm:translate-x-0">
                {renderProduct(product)}
              </div>
            ))}
            {visibleProducts.length === 0 && (
              <div className="flex min-h-[220px] w-full items-center justify-center rounded-[18px] bg-[#F5F7F9] text-[12px] text-[#8996A1]">
                محصولی در این دسته‌بندی موجود نیست.
              </div>
            )}
          </div>
        </div>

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
              <Link
                href={quickView.href}
                className="flex flex-1 items-center justify-center rounded-xl bg-gradient-to-br from-[#55A9D7] to-[#287FB5] px-4 py-3 text-[11px] font-semibold text-white"
              >
                مشاهده محصول
              </Link>
              <button
                type="button"
                onClick={() => setQuickView(null)}
                className="rounded-xl bg-[#F1F5F8] px-4 text-[10px] font-semibold text-[#66717C]"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .best-selling-mobile-track { scrollbar-width: none; -ms-overflow-style: none; }
        .best-selling-mobile-track::-webkit-scrollbar { display: none; }
        .best-selling-products-enter > div { animation: best-selling-card-enter 560ms cubic-bezier(.22,.7,.25,1) both; }
        .best-selling-products-enter > div:nth-child(2) { animation-delay: 45ms; }
        .best-selling-products-enter > div:nth-child(3) { animation-delay: 90ms; }
        .best-selling-products-enter > div:nth-child(4) { animation-delay: 135ms; }
        @keyframes best-selling-card-enter {
          from { opacity: 0; transform: translate3d(0, 16px, 0) scale(.985); filter: blur(3px); }
          to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); filter: blur(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .best-selling-products-enter > div { animation: none !important; }
        }
      `}</style>
    </section>
  );
}
