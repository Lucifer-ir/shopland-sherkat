"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  Plus,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";

type Product = {
  id: string;
  title: string;
  image: string;
  category: "iphone" | "samsung" | "xiaomi";
  price: string;
  oldPrice?: string;
  badge?: string;
  href: string;
};

const products: Product[] = [
  {
    id: "tv",
    title: "تلویزیون LED هوشمند دوو مدل ۵۵ اینچ",
    image: "/images/home/amazing_product/tv.png",
    category: "samsung",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "دیجیتال پلاس",
    href: "/products/daewoo-smart-tv",
  },
  {
    id: "adapter",
    title: "آداپتور شارژر دیواری اپل مدل USB-C",
    image: "/images/home/amazing_product/adaptour.png",
    category: "iphone",
    price: "۲٬۹۴۹٬۰۰۰",
    oldPrice: "۳٬۴۰۰٬۰۰۰",
    badge: "پیشنهاد ویژه",
    href: "/products/apple-adapter",
  },
  {
    id: "ps5",
    title: "کنسول بازی سونی مدل PlayStation 5 Pro",
    image: "/images/home/amazing_product/ps5.png",
    category: "samsung",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "دیجیتال پلاس",
    href: "/products/playstation-5-pro",
  },
  {
    id: "laptop",
    title: "لپ‌تاپ گیمینگ لنوو IdeaPad Gaming",
    image: "/images/home/amazing_product/laptob.png",
    category: "xiaomi",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "پیشنهاد ویژه",
    href: "/products/lenovo-ideapad-gaming",
  },
];

const filters = [
  { id: "iphone", label: "آیفون" },
  { id: "xiaomi", label: "شیائومی" },
  { id: "samsung", label: "سامسونگ" },
  { id: "all", label: "همه" },
] as const;

export function AmazingProducts() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]["id"]>("iphone");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cartItems, setCartItems] = useState<string[]>([]);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const visibleProducts = useMemo(
    () =>
      activeFilter === "all"
        ? products
        : products.filter((product) => product.category === activeFilter),
    [activeFilter],
  );

  const scrollCarousel = (direction: "next" | "prev") => {
    const element = carouselRef.current;
    if (!element) return;
    const distance = Math.max(element.clientWidth * 0.78, 220);
    element.scrollBy({
      left: direction === "next" ? -distance : distance,
      behavior: "smooth",
    });
  };

  const toggleFavorite = (id: string) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const addToCart = (id: string) => {
    setCartItems((current) =>
      current.includes(id) ? current : [...current, id],
    );
  };

  return (
    <section
      aria-labelledby="amazing-products-title"
      dir="rtl"
      className="mx-auto w-full max-w-[1580px] px-4 pb-10 pt-2 sm:px-6 sm:pb-12 lg:px-8"
    >
      <div className="mb-4 flex flex-col gap-4 sm:mb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h2
            id="amazing-products-title"
            className="text-[16px] font-extrabold leading-7 text-[#202833] sm:text-[19px]"
          >
            پیشنهادهای شگفت‌انگیز
          </h2>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-[10px] font-bold text-[#333D48] sm:text-[11px]">
              از ما فروشنده معتبر
            </span>
            <span className="text-[9px] text-[#9AA1A9]">دنیایی از محصولات متنوع با پیشنهادهای ویژه</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <div className="flex items-center gap-1 rounded-full bg-[#F4F6F8] p-1">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={activeFilter === filter.id}
                className={`rounded-full px-3 py-2 text-[9px] font-medium transition-all duration-300 sm:px-4 sm:text-[10px] ${
                  activeFilter === filter.id
                    ? "bg-white text-[#398BC5] shadow-sm"
                    : "text-[#737D87] hover:text-[#263746]"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <div className="hidden items-center gap-1.5 sm:flex" dir="ltr">
            <button
              type="button"
              onClick={() => scrollCarousel("prev")}
              aria-label="محصولات قبلی"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8ECF0] text-[#68737E] transition hover:border-[#398BC5] hover:text-[#398BC5]"
            >
              <ArrowLeft size={15} />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel("next")}
              aria-label="محصولات بعدی"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8ECF0] text-[#68737E] transition hover:border-[#398BC5] hover:text-[#398BC5]"
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={carouselRef}
        className="amazing-products-track flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 sm:gap-4"
      >
        {visibleProducts.map((product) => {
          const isFavorite = favorites.includes(product.id);
          const isAdded = cartItems.includes(product.id);

          return (
            <article
              key={product.id}
              className="group relative flex w-[72%] min-w-[72%] snap-start flex-col rounded-[17px] border border-[#F0F2F4] bg-white p-2.5 shadow-[0_3px_16px_rgba(25,42,58,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(25,42,58,0.09)] sm:w-[42%] sm:min-w-[42%] sm:p-3 md:w-[calc(25%-12px)] md:min-w-[calc(25%-12px)]"
            >
              <div className="relative h-[170px] overflow-hidden rounded-[13px] bg-[#F8F9FA] sm:h-[190px] md:h-[150px] lg:h-[180px]">
                <Link href={product.href} className="absolute inset-0">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 640px) 72vw, (max-width: 1024px) 42vw, 25vw"
                    className="object-contain p-2 transition-transform duration-700 group-hover:scale-[1.045]"
                  />
                </Link>

                {product.badge && (
                  <span className="absolute bottom-2 right-2 rounded-md bg-[#EAF4FB] px-2 py-1 text-[8px] font-medium text-[#398BC5]">
                    {product.badge}
                  </span>
                )}

                <div className="absolute left-2 top-2 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleFavorite(product.id)}
                    aria-label={isFavorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
                    aria-pressed={isFavorite}
                    className={`flex h-7 w-7 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:scale-110 ${
                      isFavorite ? "text-rose-500" : "text-[#7E8790]"
                    }`}
                  >
                    <Heart size={14} fill={isFavorite ? "currentColor" : "none"} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickView(product)}
                    aria-label="مشاهده سریع محصول"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#7E8790] shadow-sm backdrop-blur transition hover:scale-110 hover:text-[#398BC5]"
                  >
                    <Search size={14} />
                  </button>
                </div>
              </div>

              <Link href={product.href} className="mt-2 min-h-[48px]">
                <h3 className="line-clamp-2 text-[10px] font-semibold leading-5 text-[#303B46] transition-colors group-hover:text-[#398BC5] sm:text-[11px]">
                  {product.title}
                </h3>
              </Link>

              <div className="mt-auto flex items-end justify-between gap-2 border-t border-[#F0F2F4] pt-2">
                <button
                  type="button"
                  onClick={() => addToCart(product.id)}
                  aria-label={isAdded ? "محصول به سبد اضافه شده" : "افزودن به سبد خرید"}
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                    isAdded
                      ? "bg-emerald-500 text-white"
                      : "bg-[#398BC5] text-white hover:scale-105 hover:bg-[#287BAF]"
                  }`}
                >
                  {isAdded ? <Check size={16} /> : <Plus size={17} />}
                </button>

                <div className="min-w-0 text-left">
                  {product.oldPrice && (
                    <p className="text-[8px] text-[#A6ADB4] line-through">{product.oldPrice} ریال</p>
                  )}
                  <p className="whitespace-nowrap text-[10px] font-extrabold tabular-nums text-[#202833] sm:text-[11px]">
                    {product.price} <span className="text-[8px] font-normal text-[#8B949D]">ریال</span>
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <p className="text-[9px] text-[#9AA1A9]">
          {cartItems.length > 0 ? `${cartItems.length} محصول به سبد خرید اضافه شد` : "برای دیدن محصولات بیشتر، اسلاید کنید"}
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-[9px] font-medium text-[#398BC5] transition-all hover:gap-3 sm:text-[10px]"
        >
          مشاهده همه پیشنهادها
          <ArrowLeft size={13} />
        </Link>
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
            className="relative w-full max-w-[420px] rounded-2xl bg-white p-5 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuickView(null)}
              aria-label="بستن"
              className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F5F7] text-[#66717C]"
            >
              <X size={16} />
            </button>
            <div className="relative mx-auto h-[190px] w-full">
              <Image src={quickView.image} alt={quickView.title} fill className="object-contain" />
            </div>
            <h3 className="mt-3 text-[13px] font-bold text-[#263746]">{quickView.title}</h3>
            <p className="mt-2 text-[12px] font-extrabold text-[#202833]">{quickView.price} ریال</p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  addToCart(quickView.id);
                  setQuickView(null);
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#398BC5] px-4 py-3 text-[11px] font-semibold text-white transition hover:bg-[#287BAF]"
              >
                <ShoppingCart size={15} />
                افزودن به سبد خرید
              </button>
              <Link
                href={quickView.href}
                className="flex items-center justify-center rounded-xl bg-[#F1F5F8] px-4 text-[10px] font-semibold text-[#398BC5]"
              >
                جزئیات
              </Link>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .amazing-products-track {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .amazing-products-track::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
