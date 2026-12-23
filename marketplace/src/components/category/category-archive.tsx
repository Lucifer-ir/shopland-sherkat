"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SlidersHorizontal, ChevronDown, ChevronUp, Search, X } from "lucide-react";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { ProductCard, products } from "@/components/home/amazing-products";

const brandOptions = [
  { label: "شیائومی", en: "Xiaomi" },
  { label: "سامسونگ", en: "Samsung" },
  { label: "اپل", en: "Apple" },
  { label: "اچ تی سی", en: "HTC" },
];

const categoryOptions = ["تلویزیون", "لپ‌تاپ", "کنسول بازی", "لوازم جانبی"];

export function CategoryArchive({ slug, embedded = false, productIds }: { slug: string; embedded?: boolean; productIds?: string[] }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [appliedMinPrice, setAppliedMinPrice] = useState("");
  const [appliedMaxPrice, setAppliedMaxPrice] = useState("");
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("best");
  const [query, setQuery] = useState("");
  const [brandQuery, setBrandQuery] = useState("");
  const [availableOnly, setAvailableOnly] = useState(true);
  const [discountOnly, setDiscountOnly] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filterCountLoading, setFilterCountLoading] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);
  const [loadingMore, setLoadingMore] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const [expanded, setExpanded] = useState({ price: true, brand: true, color: false, category: false, seller: false });

  const categoryTitles: Record<string, string> = { digital: "کالای دیجیتال", "audio-visual": "صوتی و تصویری", mobile: "موبایل و تبلت", laptops: "لپ‌تاپ", gaming: "بازی و سرگرمی", fashion: "مد و پوشاک", home: "خانه و آشپزخانه", beauty: "زیبایی و سلامت", sports: "ورزش و سفر", supermarket: "کالاهای سوپرمارکتی", shop: "فروشگاه" };
  const categoryTitle = categoryTitles[slug] ?? "محصولات";
  const sourceProducts = useMemo(() => productIds ? products.filter((product) => productIds.includes(product.id)) : products, [productIds]);
  const filteredProducts = useMemo(() => sourceProducts.filter((product) => {
    const brandMatch = selectedBrands.length === 0 || selectedBrands.some((brand) =>
      brand === "شیائومی" ? product.category === "xiaomi" :
      brand === "سامسونگ" ? product.category === "samsung" :
      brand === "اپل" ? product.category === "iphone" : false
    );
    const categoryMatch = selectedCategories.length === 0 || selectedCategories.some((category) =>
      category === "تلویزیون" ? product.id.includes("tv") :
      category === "لپ‌تاپ" ? product.id.includes("laptop") :
      category === "کنسول بازی" ? product.id.includes("ps5") : product.id.includes("adapter")
    );
    const searchMatch = !query.trim() || product.title.toLowerCase().includes(query.trim().toLowerCase());
    const price = Number(product.price.replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[^0-9]/g, ""));
    const min = Number(appliedMinPrice.replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[^0-9]/g, ""));
    const max = Number(appliedMaxPrice.replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[^0-9]/g, ""));
    const priceMatch = (!appliedMinPrice || price >= min) && (!appliedMaxPrice || price <= max);
    const discountMatch = !discountOnly || Boolean(product.oldPrice);
    const colorLabels: Record<string, string> = { black: "مشکی", white: "سفید", silver: "نقره‌ای", gray: "خاکستری" };
    const colorMatch = selectedColors.length === 0 || selectedColors.some((color) => product.options?.some((option) => option.label.includes(colorLabels[color])));
    return brandMatch && categoryMatch && searchMatch && priceMatch && discountMatch && colorMatch;
  }), [sourceProducts, selectedBrands, selectedCategories, query, appliedMinPrice, appliedMaxPrice, discountOnly, availableOnly, selectedColors]);

  useEffect(() => { setVisibleCount(9); }, [selectedBrands, selectedCategories, query, appliedMinPrice, appliedMaxPrice, selectedColors, discountOnly, availableOnly, sortBy]);

  useEffect(() => {
    if (!filtersOpen) return;
    setFilterCountLoading(true);
    const timeout = window.setTimeout(() => setFilterCountLoading(false), 550);
    return () => window.clearTimeout(timeout);
  }, [filtersOpen, selectedBrands, selectedCategories, selectedColors, appliedMinPrice, appliedMaxPrice, minPrice, maxPrice, availableOnly, discountOnly]);

  useEffect(() => {
    const node = loadMoreRef.current;
    if (!node || visibleCount >= filteredProducts.length) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting) && !loadingMore) {
        setLoadingMore(true);
        window.setTimeout(() => { setVisibleCount((count) => Math.min(count + 6, filteredProducts.length)); setLoadingMore(false); }, 3000);
      }
    }, { rootMargin: "240px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [visibleCount, filteredProducts.length, loadingMore]);

  const toggleBrand = (brand: string) => setSelectedBrands((current) => current.includes(brand) ? current.filter((item) => item !== brand) : [...current, brand]);
  const toggleColor = (color: string) => setSelectedColors((current) => current.includes(color) ? current.filter((item) => item !== color) : [...current, color]);
  const toggleCategory = (category: string) => setSelectedCategories((current) => current.includes(category) ? current.filter((item) => item !== category) : [...current, category]);
  const toggleSection = (key: keyof typeof expanded) => setExpanded((current) => ({ ...current, [key]: !current[key] }));

  const renderFilters = () => (
    <aside className="rounded-[22px] bg-[#F4F6FA] p-5 lg:rounded-[24px] lg:p-6" dir="rtl">
      <div className="mb-6 flex items-center justify-start"><h2 className="text-[18px] font-bold text-[#202833]" style={{fontFamily:"KalamehFaNum,sans-serif"}}>فیلترها</h2></div>
      <div className="border-b border-[#E5E9EE] pb-5">
        <button type="button" onClick={()=>toggleSection("price")} className="flex w-full items-center justify-between text-right text-[13px] font-bold text-[#303B46]"><span>محدوده قیمت</span>{expanded.price?<ChevronUp size={15}/>:<ChevronDown size={15}/>}</button>
        {expanded.price && <div className="archive-reveal mt-4 space-y-3">
          <label dir="rtl" className="flex items-center gap-2 text-right text-[11px] text-[#687681]"><span className="w-7">از</span><input value={minPrice} onChange={e=>setMinPrice(e.target.value)} inputMode="numeric" placeholder="حداقل قیمت" className="h-10 min-w-0 flex-1 rounded-full border border-[#E2E7EC] bg-white px-3 text-right outline-none focus:border-[#1684C4]"/><span>تومان</span></label>
          <label className="flex items-center gap-2 text-[11px] text-[#687681]"><span className="w-7">تا</span><input value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} inputMode="numeric" placeholder="حداکثر قیمت" className="h-10 min-w-0 flex-1 rounded-full border border-[#E2E7EC] bg-white px-3 text-right outline-none focus:border-[#1684C4]"/><span>تومان</span></label>
          <div className="flex flex-row-reverse gap-2 pt-1"><button type="button" onClick={() => {setMinPrice("");setMaxPrice("");setAppliedMinPrice("");setAppliedMaxPrice("");}} className="h-10 w-[30%] rounded-full border border-[#303B46] text-[12px] font-semibold">حذف</button><button type="button" onClick={() => {setAppliedMinPrice(minPrice);setAppliedMaxPrice(maxPrice);}} className="h-10 flex-1 rounded-full bg-[#1684C4] text-[12px] font-semibold text-white">اعمال فیلتر</button></div>
        </div>}
      </div>
      <div className="border-b border-[#E5E9EE] py-5">
        <button type="button" onClick={()=>toggleSection("brand")} className="flex w-full items-center justify-between text-[13px] font-bold text-[#303B46]"><span>برند</span>{expanded.brand?<ChevronUp size={15}/>:<ChevronDown size={15}/>}</button>
        {expanded.brand && <><div className="archive-reveal relative mt-4"><Search size={15} className="absolute right-3 top-3 text-[#89949E]"/><input value={brandQuery} onChange={e=>setBrandQuery(e.target.value)} placeholder="جست‌وجو در برندها" className="h-10 w-full rounded-full border border-[#E2E7EC] bg-white py-2 pl-3 pr-9 text-right text-[11px] outline-none transition-colors focus:border-[#1684C4]" dir="rtl"/></div>
          <div className="archive-reveal mt-3 space-y-3">{brandOptions.filter((brand)=>`${brand.label} ${brand.en}`.toLowerCase().includes(brandQuery.trim().toLowerCase())).map((brand)=><label key={brand.label} className="flex cursor-pointer flex-row items-center justify-between gap-3 text-[12px]" dir="rtl"><span className="flex min-w-0 flex-row items-center gap-1.5 text-right text-[#303B46]" dir="rtl"><span className="truncate">{brand.label}</span><span className="shrink-0 text-[#89949E]" dir="ltr">({brand.en})</span></span><span className={`flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-full border transition-colors ${selectedBrands.includes(brand.label)?"border-[#1684C4]":"border-[#D5DCE3]"}`}>{selectedBrands.includes(brand.label) && <span className="h-2 w-2 rounded-full bg-[#1684C4]"/>}</span><input type="checkbox" checked={selectedBrands.includes(brand.label)} onChange={()=>toggleBrand(brand.label)} className="sr-only"/></label>)}</div>
        </>}
      </div>
      {(["color","category","seller"] as const).map((key,index)=><div key={key} className="border-b border-[#E5E9EE] py-4 last:border-0">
        <button type="button" onClick={()=>toggleSection(key)} className="flex w-full items-center justify-between text-[13px] font-bold text-[#303B46]"><span>{["رنگ","دسته‌بندی","فروشنده"][index]}</span>{expanded[key]?<ChevronUp size={15}/>:<ChevronDown size={15}/>}</button>
        {key==="category" && expanded.category && <div className="archive-reveal mt-3 space-y-3">{categoryOptions.map(item=><label key={item} className="flex cursor-pointer items-center justify-between text-right text-[12px] text-[#303B46]" dir="rtl"><span>{item}</span><span className={`flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-full border transition-colors ${selectedCategories.includes(item)?"border-[#1684C4]":"border-[#C9D1D9] bg-white"}`}>{selectedCategories.includes(item) && <span className="h-2 w-2 rounded-full bg-[#1684C4]"/>}</span><input type="checkbox" checked={selectedCategories.includes(item)} onChange={()=>toggleCategory(item)} className="sr-only"/></label>)}</div>}
        {key==="color" && expanded.color && <div className="archive-reveal mt-3 space-y-3">{[{label:"مشکی",value:"black"},{label:"سفید",value:"white"},{label:"نقره‌ای",value:"silver"},{label:"خاکستری",value:"gray"}].map((color)=><label key={color.value} className="flex cursor-pointer flex-row items-center justify-between text-right text-[12px] text-[#303B46]" dir="rtl"><span>{color.label}</span><span className={`flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-full border transition-colors ${selectedColors.includes(color.value)?"border-[#1684C4]":"border-[#C9D1D9] bg-white"}`}>{selectedColors.includes(color.value) && <span className="h-2 w-1 rotate-45 border-b-2 border-r-2 border-white mb-0.5"/>}</span><input type="checkbox" checked={selectedColors.includes(color.value)} onChange={()=>toggleColor(color.value)} className="sr-only"/></label>)}</div>}
        {key==="seller" && expanded.seller && <p className="archive-reveal mt-3 text-[11px] text-[#89949E]">فروشندگان معتبر و منتخب</p>}
      </div>)}
      <label dir="rtl" className="mt-3 flex flex-row items-center justify-between text-right text-[12px] font-semibold text-[#303B46]"><span>فقط کالاهای موجود</span><input type="checkbox" checked={availableOnly} onChange={e=>setAvailableOnly(e.target.checked)} className="peer sr-only"/><span aria-hidden="true" className="relative h-[22px] w-[40px] shrink-0 rounded-full bg-[#D7DDE3] transition-colors duration-300 peer-checked:bg-[#1684C4] after:absolute after:left-[3px] after:top-[3px] after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm after:transition-transform after:duration-300 peer-checked:after:translate-x-[18px]"/></label>
      <label dir="rtl" className="mt-4 flex flex-row items-center justify-between text-right text-[12px] font-semibold text-[#303B46]"><span>تخفیف‌دارها</span><input type="checkbox" checked={discountOnly} onChange={e=>setDiscountOnly(e.target.checked)} className="peer sr-only"/><span aria-hidden="true" className="relative h-[22px] w-[40px] shrink-0 rounded-full bg-[#D7DDE3] transition-colors duration-300 peer-checked:bg-[#1684C4] after:absolute after:left-[3px] after:top-[3px] after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm after:transition-transform after:duration-300 peer-checked:after:translate-x-[18px]"/></label>
    </aside>
  );

  return (
    <main dir="rtl" className={embedded ? "w-full min-w-0 bg-white" : "min-h-screen bg-white pb-12"}>
      {!embedded && <SiteHeader/>}
      <div className={embedded ? "w-full min-w-0" : "mx-auto w-full max-w-[1580px] px-4 pt-5 sm:px-6 lg:px-8"}>
        {!embedded && <nav aria-label="مسیر صفحه" className="mb-5 flex items-center gap-3 overflow-hidden whitespace-nowrap text-[12px] text-[#929BA5]" style={{fontFamily:'"Dana",sans-serif'}}>
          <Link href="/" className="transition-colors hover:text-[#398BC5]">خانه</Link><span className="h-3.5 w-px shrink-0 bg-[#D8DDE3]"/>
          <Link href="/categories/digital/" className="transition-colors hover:text-[#398BC5]">کالای دیجیتال</Link><span className="h-3.5 w-px shrink-0 bg-[#D8DDE3]"/>
          <span className="truncate font-semibold text-[#303B46]">{categoryTitle}</span>
        </nav>}
        <div className="mb-4 lg:hidden">
          <button type="button" onClick={()=>setFiltersOpen(true)} className="flex h-10 w-full items-center justify-between rounded-[16px] bg-[#F4F6FA] px-4 text-right text-[13px] font-bold text-[#202833] transition-colors active:bg-[#EAF0F5]"><span>فیلترها</span><SlidersHorizontal size={15} className="text-[#303B46]"/></button>
        </div>
        <div className={embedded ? "grid w-full min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[312px_minmax(0,1fr)]" : "mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[312px_944px] lg:justify-center"}>
          <div className="hidden lg:sticky lg:top-28 lg:col-start-1 lg:row-start-1 lg:block lg:self-start">{renderFilters()}</div>
          <section className="order-2 min-w-0 lg:order-none lg:col-start-2 lg:row-start-1">
            <div className="archive-sortbar mb-4 flex items-center gap-3 overflow-x-auto whitespace-nowrap pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mb-0 lg:gap-6 lg:overflow-visible lg:pb-4" key={sortBy} dir="rtl"><div className="flex items-center gap-3 whitespace-nowrap text-[12px]"><span className="font-bold text-[#303B46]">مرتب‌سازی:</span>{[{value:"best",label:"پرفروش‌ترین"},{value:"discount",label:"بیشترین تخفیف"},{value:"cheap",label:"ارزان‌ترین"},{value:"expensive",label:"گران‌ترین"},{value:"newest",label:"جدیدترین"}].map((option)=><button key={option.value} type="button" onClick={()=>setSortBy(option.value)} className={`rounded-full px-1.5 py-1 transition-all duration-300 ${sortBy===option.value?"bg-[#EAF5FC] font-bold text-[#1684C4]":"text-[#687681] hover:bg-[#F3F7FA] hover:text-[#1684C4]"}`}>{option.label}</button>)}</div><span className="shrink-0 text-[11px] text-[#89949E]">{filteredProducts.length} کالا</span></div>
            <div className="grid w-full grid-cols-1 justify-items-stretch gap-4 sm:grid-cols-2 sm:justify-items-center lg:grid-cols-3 lg:justify-items-start">
              {[...filteredProducts].sort((a,b)=>{const pa=Number(a.price.replace(/[۰-۹]/g,(digit)=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[^0-9]/g,""));const pb=Number(b.price.replace(/[۰-۹]/g,(digit)=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[^0-9]/g,""));if(sortBy==="cheap")return pa-pb;if(sortBy==="expensive")return pb-pa;if(sortBy==="discount"){const da=Number(a.oldPrice?.replace(/[۰-۹]/g,(digit)=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[^0-9]/g,"")||0)-pa;const db=Number(b.oldPrice?.replace(/[۰-۹]/g,(digit)=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[^0-9]/g,"")||0)-pb;return db-da;}return 0;}).slice(0, visibleCount).map((product,index)=><div key={product.id + "-" + sortBy + "-" + JSON.stringify([selectedBrands,selectedCategories,query,appliedMinPrice,appliedMaxPrice,selectedColors,discountOnly,availableOnly])} className="archive-product-enter w-full lg:w-auto" style={{animationDelay: (index % 9) * 45 + "ms"}}><ProductCard product={product} archiveCard isFavorite={favoriteIds.includes(product.id)} onToggleFavorite={()=>setFavoriteIds(current=>current.includes(product.id)?current.filter(id=>id!==product.id):[...current,product.id])} onQuickView={()=>{window.location.href=product.href;}}/></div>)}
            </div>
            {visibleCount < filteredProducts.length && <div ref={loadMoreRef} className="flex min-h-16 items-center justify-center py-5 text-[#1684C4]" aria-live="polite">{loadingMore ? <span className="flex items-center gap-1.5" aria-label="در حال بارگذاری"><i className="h-2 w-2 animate-bounce rounded-full bg-[#1684C4]" style={{animationDelay:"0ms"}}/><i className="h-2 w-2 animate-bounce rounded-full bg-[#1684C4]" style={{animationDelay:"140ms"}}/><i className="h-2 w-2 animate-bounce rounded-full bg-[#1684C4]" style={{animationDelay:"280ms"}}/></span> : <span className="flex items-center gap-1"><i className="h-1.5 w-1.5 rounded-full bg-[#1684C4]"/><i className="h-1.5 w-1.5 rounded-full bg-[#1684C4]"/><i className="h-1.5 w-1.5 rounded-full bg-[#1684C4]"/></span>}</div>}
            {filteredProducts.length > 0 && visibleCount >= filteredProducts.length && <p className="py-5 text-center text-[11px] text-[#9AA4AD]">همه محصولات نمایش داده شدند</p>}
            {filteredProducts.length===0 && <div className="rounded-2xl bg-[#F4F6FA] p-10 text-center text-[13px] text-[#89949E]">محصولی با این فیلترها پیدا نشد.</div>}
          </section>
        </div>
      </div>
      {filtersOpen && <div className="fixed inset-0 z-[9999] bg-white" role="dialog" aria-modal="true" aria-label="فیلترها" onClick={()=>setFiltersOpen(false)}>
        <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-white pt-[env(safe-area-inset-top)]" onClick={e=>e.stopPropagation()}>
          <div className="flex shrink-0 items-center justify-between border-b border-[#E9EDF1] px-5 py-4"><h2 className="font-bold">فیلترها</h2><button onClick={()=>setFiltersOpen(false)} aria-label="بستن" className="rounded-full p-2 transition hover:bg-[#F3F5F7]"><X size={20}/></button></div>
          <div className="min-h-0 flex-1 overflow-y-auto p-4">{renderFilters()}</div>
          <div className="shrink-0 border-t border-[#E9EDF1] bg-white p-4"><button type="button" onClick={()=>setFiltersOpen(false)} disabled={filterCountLoading} className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1684C4] text-[13px] font-semibold text-white transition-colors disabled:cursor-wait"><span>{filterCountLoading ? "در حال محاسبه" : "مشاهده " + filteredProducts.length.toLocaleString("fa-IR") + " محصول"}</span>{filterCountLoading && <span className="flex items-center gap-1" aria-label="در حال بارگذاری"><i className="h-1 w-1 animate-bounce rounded-full bg-white [animation-delay:-0.2s]"/><i className="h-1 w-1 animate-bounce rounded-full bg-white [animation-delay:-0.1s]"/><i className="h-1 w-1 animate-bounce rounded-full bg-white"/></span>}</button><p className="mt-2 text-center text-[10px] text-[#89949E]">تعداد محصولات با فیلترهای فعال</p></div>
        </div>
      </div>}
      {!embedded && <div className="h-12 lg:h-16" aria-hidden="true"/>}
      {!embedded && <SiteFooter/>}
      <style jsx global>{`@keyframes archiveRiseIn { from { opacity: 0; transform: translate3d(0, 18px, 0); } to { opacity: 1; transform: translate3d(0, 0, 0); } } .archive-product-enter { min-width: 0; animation: archiveRiseIn 520ms cubic-bezier(.2,.75,.25,1) both; } .archive-sortbar { animation: archiveRiseIn 320ms cubic-bezier(.2,.75,.25,1) both; } .archive-reveal { transform-origin: top; animation: archiveRiseIn 260ms cubic-bezier(.2,.75,.25,1) both; } @media (prefers-reduced-motion: reduce) { .archive-product-enter, .archive-reveal, .archive-sortbar { animation: none; } }`}</style>
    </main>
  );
}
