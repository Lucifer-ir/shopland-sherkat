"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProductCard, type Product } from "@/components/home/amazing-products";
import { assetPath } from "@/lib/asset-path";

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
  const carouselRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false });
  const suppressClick = useRef(false);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    // لمس موبایل را به اسکرول طبیعی مرورگر می‌سپاریم تا با انگشت روان ورق بخورد.
    if (event.pointerType === "touch" || event.pointerType === "pen") return;
    if (event.button !== 0) return;
    if ((event.target as HTMLElement).closest("button, a, input")) return;
    const element = carouselRef.current;
    if (!element) return;
    dragState.current = { active: true, startX: event.clientX, startScrollLeft: element.scrollLeft, moved: false };
    suppressClick.current = false;
    element.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || event.pointerType === "pen") return;
    const element = carouselRef.current;
    if (!element || !dragState.current.active) return;
    const distance = event.clientX - dragState.current.startX;
    if (Math.abs(distance) > 5) dragState.current.moved = true;
    if (dragState.current.moved) { event.preventDefault(); element.scrollLeft = dragState.current.startScrollLeft + distance; }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || event.pointerType === "pen") return;
    const element = carouselRef.current;
    if (element?.hasPointerCapture(event.pointerId)) element.releasePointerCapture(event.pointerId);
    suppressClick.current = dragState.current.moved;
    dragState.current.active = false;
    if (suppressClick.current) window.setTimeout(() => { suppressClick.current = false; }, 0);
  };

  const moveSlide = (direction: "next" | "previous") => {
    const element = carouselRef.current;
    if (!element) return;
    const card = element.querySelector<HTMLElement>("[data-best-selling-slide]");
    const distance = (card?.getBoundingClientRect().width ?? 300) + 16;
    element.scrollBy({ left: direction === "next" ? -distance : distance, behavior: "smooth" });
  };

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
      <div className="relative z-20 mb-4 flex flex-col gap-3 sm:mb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 text-right">
          <h2 id="best-selling-mobile-title" className="text-right text-[20px] font-bold leading-[1] text-[#202833] lg:text-white" style={{ fontFamily: '"KalamehFaNum", sans-serif', fontWeight: 700 }}>پرفروش‌ترین محصولات فروشگاه</h2>
          <p className="mt-[15px] mb-[10px] text-right text-[16px] font-medium leading-[1] text-[#9299A1] lg:text-white/85" style={{ fontFamily: '"DanaFaNum", sans-serif', fontWeight: 500 }}>انتخابی متنوع از محصولات پرفروش برای هر سلیقه و هر خانه.</p>
        </div>
        <div role="tablist" aria-label="دسته‌بندی پرفروش‌ها" className="flex h-[50px] w-full items-center gap-0 overflow-x-auto rounded-[22px] border border-[#E8EAED] bg-[#F5F6F8] p-[4px] sm:h-auto sm:w-auto sm:gap-1 sm:rounded-full sm:border-0 sm:bg-[#F4F6F8] sm:p-1">
          {filters.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button key={filter.id} type="button" role="tab" aria-selected={active} onClick={() => setActiveFilter(filter.id)}
                className={`flex h-full flex-1 shrink-0 items-center justify-center rounded-[17px] px-2 py-1 text-[14px] font-semibold leading-5 transition-all duration-300 sm:h-auto sm:flex-none sm:rounded-full sm:px-4 sm:py-2 ${active ? "bg-white text-[#398BC5] shadow-sm" : "text-[#737D87] hover:text-[#263746]"}`}>
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative isolate w-full">
        <aside aria-hidden="true" className="pointer-events-none absolute -bottom-1 -right-4 -top-[92px] z-0 hidden w-[276px] rounded-[24px] bg-gradient-to-br from-[#55A6D8] via-[#268BCB] to-[#0876B9] lg:block" />
        <div ref={carouselRef} dir="rtl" onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerCancel={handlePointerUp}
          onDragStart={(event) => event.preventDefault()}
          onClickCapture={(event) => {
            if (suppressClick.current) {
              event.preventDefault();
              event.stopPropagation();
              suppressClick.current = false;
            }
          }}
          className="best-selling-track relative z-10 flex w-full snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-2 pt-5 cursor-grab select-none active:cursor-grabbing sm:gap-4">
          {visibleProducts.map((product, index) => (
            <div
              key={`${activeFilter}-${product.id}`}
              data-best-selling-slide
              style={{ animationDelay: `${Math.min(index * 70, 560)}ms` }}
              className="best-selling-card-enter w-[calc(100vw-32px)] min-w-[calc(100vw-32px)] shrink-0 snap-start sm:w-[302px] sm:min-w-[302px]"
            >
              {renderProduct(product)}
            </div>
          ))}
          {visibleProducts.length === 0 && (
            <div className="flex min-h-[220px] w-full shrink-0 items-center justify-center rounded-[18px] bg-[#F5F7F9] text-[12px] text-[#8996A1]">محصولی در این دسته‌بندی موجود نیست.</div>
          )}
        </div>
      </div>

      <div className="mt-3 hidden items-center justify-between sm:flex">
        <p className="text-[9px] text-[#9AA1A9]">برای جابه‌جایی محصولات، اسلایدر را بکشید یا از دکمه‌ها استفاده کنید.</p>
        <div className="flex items-center gap-2" dir="ltr">
          <button type="button" onClick={() => moveSlide("previous")} aria-label="اسلاید قبلی" className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8EDF1] bg-white text-[#687783] transition-colors hover:border-[#398BC5] hover:text-[#398BC5]"><ArrowLeft size={15} /></button>
          <button type="button" onClick={() => moveSlide("next")} aria-label="اسلاید بعدی" className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8EDF1] bg-white text-[#687783] transition-colors hover:border-[#398BC5] hover:text-[#398BC5]"><ArrowRight size={15} /></button>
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
        .best-selling-track { scrollbar-width: none; -ms-overflow-style: none; touch-action: pan-x pan-y; -webkit-overflow-scrolling: touch; }
        .best-selling-track::-webkit-scrollbar { display: none; }
        .best-selling-card-enter { animation: best-selling-card-enter 560ms cubic-bezier(.2,.75,.25,1) both; will-change: transform, opacity; }
        @keyframes best-selling-card-enter {
          from { opacity: 0; transform: translate3d(0, 16px, 0) scale(.985); filter: blur(3px); }
          to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); filter: blur(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .best-selling-card-enter { animation: none !important; }
        }
      `}</style>
    </section>
  );
}
