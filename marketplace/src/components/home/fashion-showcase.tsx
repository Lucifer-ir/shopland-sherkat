"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronLeft } from "lucide-react";
import { ProductCard, products, type Product } from "@/components/home/amazing-products";
import { assetPath } from "@/lib/asset-path";

export function FashionShowcase() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const dragState = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false });
  const suppressClick = useRef(false);
  const showcaseProducts = useMemo(() => products.slice(0, 8), []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    // لمس موبایل را به اسکرول طبیعی مرورگر می‌سپاریم تا با انگشت روان ورق بخورد.
    if (event.pointerType === "touch" || event.pointerType === "pen") return;
    if (event.button !== 0 || (event.target as HTMLElement).closest("button, a, input")) return;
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
    if (dragState.current.moved) {
      event.preventDefault();
      element.scrollLeft = dragState.current.startScrollLeft + distance;
    }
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
    const card = element.querySelector<HTMLElement>("[data-fashion-slide]");
    const distance = (card?.getBoundingClientRect().width ?? 220) + 12;
    element.scrollBy({ left: direction === "next" ? -distance : distance, behavior: "smooth" });
  };

  return (
    <section
      dir="rtl"
      aria-labelledby="fashion-showcase-title"
      className="mx-auto w-full max-w-[1580px] px-4 pb-10 pt-2 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-4" dir="ltr">
        <div
          ref={carouselRef}
          dir="rtl"
          onPointerDown={handlePointerDown}\n          onPointerMove={handlePointerMove}\n          onPointerUp={handlePointerUp}\n          onPointerCancel={handlePointerUp}\n          onDragStart={(event) => event.preventDefault()}\n          onClickCapture={(event) => {\n            if (suppressClick.current) {\n              event.preventDefault();\n              event.stopPropagation();\n              suppressClick.current = false;\n            }\n          }}\n          className="fashion-showcase-track order-2 flex min-w-0 flex-1 snap-x snap-mandatory gap-3 overflow-x-auto pb-2 cursor-grab select-none active:cursor-grabbing lg:order-1"
        >
          {showcaseProducts.map((product, index) => (
            <div
              key={product.id}
              data-fashion-slide
              style={{ animationDelay: `${Math.min(index * 70, 560)}ms` }}\n              className="fashion-showcase-card fashion-showcase-card-enter w-[262px] min-w-[262px] shrink-0 snap-start"
            >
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

        <Link
          href="/categories/fashion"
          aria-label="مشاهده پرفروش‌ترین‌های مد و پوشاک"
          className="group relative order-1 block h-[132px] w-full shrink-0 overflow-hidden rounded-[9px] bg-[#F32F3B] text-white transition-transform duration-300 hover:-translate-y-0.5 sm:h-[150px] lg:order-2 lg:h-[392px] lg:w-[262px] lg:rounded-[12px]"
        >
          <ChevronLeft
            aria-hidden="true"
            className="pointer-events-none absolute -left-7 -top-8 z-[1] h-[230px] w-[230px] rotate-[32deg] text-white/15"
            strokeWidth={1.5}
          />
          <div className="pointer-events-none absolute bottom-0 left-0 h-[88%] w-[82%] sm:h-[90%] sm:w-[84%] lg:h-[86%] lg:w-[84%]">
            <picture className="absolute inset-0">
              <source media="(max-width: 1023px)" srcSet={assetPath("/images/home/desgin/1-mobile.png")} />
              <Image
                src={assetPath("/images/home/desgin/1.png")}
                alt="پرفروش‌ترین‌های مد و پوشاک"
                fill
                sizes="(max-width: 1023px) 82vw, 220px"
                className="object-contain object-left-bottom transition-transform duration-700 group-hover:scale-[1.025]"
              />
            </picture>
          </div>
          <span className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />
          <span className="absolute right-4 top-4 z-10 flex max-w-[72%] flex-col text-right sm:right-6 sm:top-6">
            <span className="text-[13px] font-extrabold leading-6 sm:text-[17px] sm:leading-7">پرفروش‌ترین‌های مد و پوشاک</span>
            <span className="mt-1 text-[9px] leading-5 text-white/90 sm:text-[11px]">انتخاب‌های محبوب را با بهترین قیمت ببینید</span>
          </span>
        </Link>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <p className="text-[9px] text-[#9AA1A9]">برای دیدن محصولات بیشتر، اسلایدر را بکشید.</p>
        <div className="flex items-center gap-2" dir="ltr">
          <button type="button" onClick={() => moveSlide("previous")} aria-label="اسلاید قبلی" className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8EDF1] bg-white text-[#687783] transition-colors hover:border-[#398BC5] hover:text-[#398BC5]">
            <ArrowLeft size={15} />
          </button>
          <button type="button" onClick={() => moveSlide("next")} aria-label="اسلاید بعدی" className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8EDF1] bg-white text-[#687783] transition-colors hover:border-[#398BC5] hover:text-[#398BC5]">
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {quickView && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-[#111827]/45 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="مشاهده سریع محصول" onClick={() => setQuickView(null)}>
          <div className="w-full max-w-[420px] rounded-2xl bg-white p-5 shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="relative mx-auto h-[190px] w-full">
              <Image src={assetPath(quickView.image)} alt={quickView.title} fill className="object-contain" />
            </div>
            <h3 className="mt-3 text-right text-[13px] font-bold text-[#263746]">{quickView.title}</h3>
            <p className="mt-2 text-right text-[12px] font-extrabold text-[#202833]">{quickView.price} ریال</p>
            <div className="mt-4 flex gap-2">
              <Link href={quickView.href} className="flex flex-1 items-center justify-center rounded-xl bg-gradient-to-br from-[#55A9D7] to-[#287FB5] px-4 py-3 text-[11px] font-semibold text-white">مشاهده محصول</Link>
              <button type="button" onClick={() => setQuickView(null)} className="rounded-xl bg-[#F1F5F8] px-4 text-[10px] font-semibold text-[#66717C]">بستن</button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .fashion-showcase-track { scrollbar-width: none; -ms-overflow-style: none; touch-action: auto; -webkit-overflow-scrolling: touch; }
        .fashion-showcase-track::-webkit-scrollbar { display: none; }
        .fashion-showcase-card { flex: 0 0 auto; }
        .fashion-showcase-card-enter { animation: fashion-card-enter 560ms cubic-bezier(.2,.75,.25,1) both; will-change: transform, opacity; }
        @keyframes fashion-card-enter {
          from { opacity: 0; transform: translate3d(0, 16px, 0) scale(.985); filter: blur(3px); }
          to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); filter: blur(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .fashion-showcase-card-enter { animation: none !important; }
        }
        .fashion-showcase-card :global(article) { height: 392px !important; min-height: 392px !important; padding: 12px !important; border-radius: 18px !important; }
        .fashion-showcase-card :global(article > div:first-child) { height: 235px !important; border-radius: 14px !important; }
        .fashion-showcase-card :global(article > div:nth-child(2)) { margin-top: 7px !important; min-height: 20px !important; }
        .fashion-showcase-card :global(article h3) { font-size: 10px !important; line-height: 1.6 !important; }
        .fashion-showcase-card :global(article button) { }
        @media (max-width: 639px) {
          .fashion-showcase-card :global(article) { height: 392px !important; min-height: 392px !important; }
          .fashion-showcase-card :global(article > div:first-child) { height: 235px !important; }
        }
      `}</style>
    </section>
  );
}
