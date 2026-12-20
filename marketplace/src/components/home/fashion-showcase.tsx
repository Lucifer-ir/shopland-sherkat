"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProductCard, products, type Product } from "@/components/home/amazing-products";

export function FashionShowcase() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const showcaseProducts = useMemo(() => products.slice(0, 8), []);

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
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="text-right">
          <h2 id="fashion-showcase-title" className="text-[17px] font-extrabold leading-7 text-[#202833] sm:text-[20px]">
            پرفروش‌ترین‌های مد و پوشاک
          </h2>
          <p className="mt-1 text-[10px] leading-5 text-[#9299A1] sm:text-[11px]">
            انتخاب‌های محبوب را با بهترین قیمت ببینید
          </p>
        </div>
        <Link href="/categories/fashion" className="shrink-0 text-[10px] font-semibold text-[#398BC5] transition-colors hover:text-[#176FA9] sm:text-[11px]">
          مشاهده همه
        </Link>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-4">
        <div
          ref={carouselRef}
          dir="rtl"
          className="fashion-showcase-track order-2 flex min-w-0 flex-1 snap-x snap-mandatory gap-3 overflow-x-auto pb-2 lg:order-1"
        >
          {showcaseProducts.map((product) => (
            <div
              key={product.id}
              data-fashion-slide
              className="fashion-showcase-card w-[72%] min-w-[72%] shrink-0 snap-start sm:w-[230px] sm:min-w-[230px] lg:w-[205px] lg:min-w-[205px]"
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
          className="group relative order-1 block h-[132px] w-full shrink-0 overflow-hidden rounded-[18px] bg-[#F32F3B] transition-transform duration-300 hover:-translate-y-0.5 sm:h-[150px] lg:order-2 lg:h-auto lg:min-h-[260px] lg:w-[230px] lg:rounded-[20px]"
        >
          <picture className="absolute inset-0">
            <source media="(max-width: 1023px)" srcSet="/images/home/desgin/1-mobile.png" />
            <Image
              src="/images/home/desgin/1.png"
              alt="پرفروش‌ترین‌های مد و پوشاک"
              fill
              sizes="(max-width: 1023px) 100vw, 230px"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.025]"
            />
          </picture>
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
              <Image src={quickView.image} alt={quickView.title} fill className="object-contain" />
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
        .fashion-showcase-track { scrollbar-width: none; -ms-overflow-style: none; touch-action: pan-y; }
        .fashion-showcase-track::-webkit-scrollbar { display: none; }
        .fashion-showcase-card { flex: 0 0 auto; }
        .fashion-showcase-card :global(article) { height: 260px !important; min-height: 260px !important; padding: 8px !important; border-radius: 14px !important; }
        .fashion-showcase-card :global(article > div:first-child) { height: 132px !important; border-radius: 10px !important; }
        .fashion-showcase-card :global(article > div:nth-child(2)) { margin-top: 5px !important; min-height: 18px !important; }
        .fashion-showcase-card :global(article h3) { font-size: 10px !important; line-height: 1.6 !important; }
        .fashion-showcase-card :global(article button) { }
        @media (max-width: 639px) {
          .fashion-showcase-card :global(article) { height: 248px !important; min-height: 248px !important; }
          .fashion-showcase-card :global(article > div:first-child) { height: 122px !important; }
        }
      `}</style>
    </section>
  );
}
