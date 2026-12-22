"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Copy, Heart, MessageCircle, Minus, Plus, Scale, Share2, ShieldCheck, ShoppingCart, Truck, X, AlertCircle, CreditCard, Star, Trash2, LoaderCircle, ThumbsUp, ThumbsDown } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { assetPath } from "@/lib/asset-path";
import { ProductCard, products as amazingProducts } from "@/components/home/amazing-products";

const productImages = [
  "/images/home/amazing_product/tv.png",
  "/images/home/amazing_product/tv.png",
  "/images/home/amazing_product/tv.png",
  "/images/home/amazing_product/tv.png",
];

export function ProductDetail({ slug }: { slug: string }) {
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [favorite, setFavorite] = useState(false);
  const [selectedColor, setSelectedColor] = useState("مشکی");
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [compareItems, setCompareItems] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [comparePickerOpen, setComparePickerOpen] = useState(false);
  const [sellerOpen, setSellerOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [recommendedFavorites, setRecommendedFavorites] = useState<string[]>([]);
  const [chatOpen, setChatOpen] = useState(false);
  const [installmentOpen, setInstallmentOpen] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [selectedSellerId, setSelectedSellerId] = useState("digital-plus");
  useEffect(() => { try { const saved = localStorage.getItem("shopland-compare-products"); if (saved) setCompareItems(JSON.parse(saved)); } catch {} }, []);
  useEffect(() => { localStorage.setItem("shopland-compare-products", JSON.stringify(compareItems)); }, [compareItems]);
  const sellerOptions = [
    { id: "digital-plus", name: "دیجیتال پلاس", price: "۲٬۰۵۰٬۰۰۰", priceValue: 2050000, tags: ["محبوب کاربران", "ارسال سریع", "ضمانت فروشگاه"], delivery: "ارسال فوری", warranty: "۵ سال ضمانت", best: true },
    { id: "techland", name: "تک‌لند", price: "۲٬۰۸۰٬۰۰۰", priceValue: 2080000, tags: ["ضمانت اصالت"], delivery: "ارسال ۲ تا ۳ روز کاری", warranty: "ضمانت اصالت کالا", best: false },
    { id: "mobile-center", name: "موبایل سنتر", price: "۲٬۱۲۰٬۰۰۰", priceValue: 2120000, tags: ["ارسال سریع"], delivery: "ارسال سریع", warranty: "ضمانت سلامت کالا", best: false },
    { id: "iran-digital", name: "ایران دیجیتال", price: "۲٬۱۵۰٬۰۰۰", priceValue: 2150000, tags: ["ضمانت فروشگاه", "ارسال سریع"], delivery: "ارسال سریع", warranty: "ضمانت فروشگاه", best: false },
    { id: "smart-shop", name: "اسمارت‌شاپ", price: "۲٬۱۸۰٬۰۰۰", priceValue: 2180000, tags: ["ضمانت اصالت"], delivery: "ارسال ۲ تا ۴ روز کاری", warranty: "ضمانت اصالت کالا", best: false },
  ];
  const selectedSeller = sellerOptions.find((seller) => seller.id === selectedSellerId) ?? sellerOptions[0];
  const scrollToSellers = () => document.getElementById("product-sellers")?.scrollIntoView({ behavior: "smooth", block: "start" });
  const compareCatalog = [
    { slug: "daewoo-smart-tv", title: "تلویزیون LED هوشمند دوو مدل ۵۵ اینچ", price: "۲۰۰٬۹۴۹٬۰۰۰", warranty: "۵ سال ضمانت" },
    { slug: "apple-adapter", title: "آداپتور اپل", price: "اطلاعات قیمت ثبت نشده", warranty: "اطلاعات ضمانت ثبت نشده" },
    { slug: "playstation-5-pro", title: "کنسول PlayStation 5 Pro", price: "اطلاعات قیمت ثبت نشده", warranty: "اطلاعات ضمانت ثبت نشده" },
    { slug: "lenovo-ideapad-gaming", title: "لپ‌تاپ Lenovo IdeaPad Gaming", price: "اطلاعات قیمت ثبت نشده", warranty: "اطلاعات ضمانت ثبت نشده" },
  ];
  const isCompared = compareItems.includes(slug);
  const toggleCompare = () => { setCompareItems((items) => items.includes(slug) ? items.filter((item) => item !== slug) : [...items, slug].slice(-4)); setCompareOpen(true); };
  const updateSellerCart = (seller: (typeof sellerOptions)[number], nextQuantity: number, showLoading = false) => {
    try {
      const current = JSON.parse(localStorage.getItem("shopland-cart") || "[]") as Array<{id:string; sellerId?:string}>;
      const filtered = current.filter((item) => !(item.id === slug && item.sellerId === seller.id));
      if (nextQuantity > 0) {
        const entry = { id: slug, title: "Android TV Box Xiaomi TV Box S 3rd Gen", price: seller.priceValue, sellerId: seller.id, sellerName: seller.name, quantity: nextQuantity, color: selectedColor, image: productImages[0] };
        filtered.push(entry);
      }
      localStorage.setItem("shopland-cart", JSON.stringify(filtered));
      if (showLoading) {
        setSellerCartLoading((values) => ({...values, [seller.id]: true}));
        window.setTimeout(() => {
          setSellerCartQuantities((values) => ({...values, [seller.id]: nextQuantity}));
          setSellerCartLoading((values) => ({...values, [seller.id]: false}));
        }, 750);
      } else {
        setSellerCartQuantities((values) => ({...values, [seller.id]: nextQuantity}));
      }
    } catch {}
  };
  const [sellerCartQuantities, setSellerCartQuantities] = useState<Record<string, number>>({});
  const [sellerCartLoading, setSellerCartLoading] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try {
      const current = JSON.parse(localStorage.getItem("shopland-cart") || "[]") as Array<{id:string; sellerId?:string; quantity?:number}>;
      const values: Record<string, number> = {};
      current.filter((item) => item.id === slug && item.sellerId).forEach((item) => { values[item.sellerId as string] = item.quantity ?? 1; });
      setSellerCartQuantities(values);
    } catch {}
  }, [slug]);
  const addToCart = (seller = selectedSeller) => updateSellerCart(seller, (sellerCartQuantities[seller.id] ?? 0) + quantity);

  return (
    <>
      <SiteHeader />
      <main dir="rtl" data-product-slug={slug} className="min-h-screen bg-white pb-12">
        <div className="mx-auto w-full max-w-[1580px] px-4 pt-5 sm:px-6 lg:px-8">
          <nav aria-label="مسیر صفحه" className="mb-4 flex items-center gap-3 overflow-hidden whitespace-nowrap text-[12px] text-[#929BA5]" style={{ fontFamily: '"Dana", sans-serif' }}>
            <Link href="/" className="transition-colors hover:text-[#398BC5]">خانه</Link>
            <span aria-hidden="true" className="h-3.5 w-px shrink-0 bg-[#D8DDE3]" />
            <Link href="/categories/digital" className="transition-colors hover:text-[#398BC5]">کالای دیجیتال</Link>
            <span aria-hidden="true" className="h-3.5 w-px shrink-0 bg-[#D8DDE3]" />
            <Link href="/categories/digital" className="transition-colors hover:text-[#398BC5]">صوتی و تصویری</Link>
            <span aria-hidden="true" className="h-3.5 w-px shrink-0 bg-[#D8DDE3]" />
            <span className="truncate font-semibold text-[#303B46]">تلویزیون هوشمند دوو مدل ۵۵ اینچ</span>
          </nav>

          <section className="grid grid-cols-1 gap-4 bg-white p-0 lg:gap-6 lg:rounded-[24px] lg:bg-[#F4F6FA] lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.82fr)] lg:p-5 xl:p-6">

            <div className="order-2 min-w-0 rounded-[18px] bg-[#F5F7FA] px-3 py-3 lg:order-2 lg:px-6 lg:py-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[11px] font-semibold text-[#303B46]"><img src={assetPath("/images/logo-brand/xiaomi.svg")} alt="لوگوی شیائومی" width={24} height={24} className="h-6 w-6 object-contain" /> شیائومی برند</div>
                <div className="flex items-center gap-2"><span className="rounded-lg bg-[#6B35C8] px-3 py-1.5 text-[10px] font-semibold text-white">محبوب کاربران</span><span className="inline-flex items-center gap-1 rounded-lg bg-[#087A91] px-3 py-1.5 text-[10px] font-semibold text-white"><img src={assetPath("/images/icons/Content.svg")} alt="" width={16} height={16} className="h-4 w-4 object-contain"/> ضمانت از طرف فروشگاه</span></div>
              </div>
              <h1 className="mt-3 text-right text-[19px] font-bold leading-[1.65] text-[#202833] sm:text-[21px]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>اندروید باکس شیائومی مدل TV Box S 3rd Gen global version</h1>
              <div className="mt-4 flex justify-start"><span className="inline-flex items-center gap-1 rounded-lg bg-[#477C27] px-3 py-1.5 text-[10px] font-semibold text-white transition-all duration-300"><ShieldCheck size={12}/> {selectedSeller.warranty}</span></div>
              <div className="mt-4"><p className="mb-2 text-right text-[11px] font-medium text-[#3F4851]">انتخاب رنگ:</p><div className="flex items-center justify-start gap-2">{["مشکی","سفید"].map((color)=><button key={color} type="button" onClick={()=>setSelectedColor(color)} aria-pressed={selectedColor===color} className={"flex h-[38px] min-w-[74px] items-center justify-center gap-2 rounded-xl border bg-white px-3 text-[11px] transition-all "+(selectedColor===color?"border-[#1684C4] ring-1 ring-[#1684C4] text-[#263746]":"border-transparent text-[#687783]")}>{color}<span className={"h-3.5 w-3.5 rounded-full border border-black/10 "+(color==="مشکی"?"bg-black":"bg-white")}/></button>)}</div></div>
              <button type="button" onClick={scrollToSellers} className="mt-5 flex w-full items-center justify-start gap-2 text-[12px] font-semibold text-[#1684C4] transition-all duration-300 hover:gap-3">۱۲ فروشنده دیگر <ChevronLeft size={15}/></button>
              <div className="mt-4 flex items-end justify-between"><div className="text-right"><p className="text-[10px] text-[#A5ADB5] line-through">۲٬۳۵۰٬۰۰۰</p><p key={selectedSeller.id} className="animate-in fade-in slide-in-from-bottom-1 duration-300 text-[22px] font-bold tabular-nums text-[#202833]" style={{fontFamily: '"Dana",sans-serif'}}>{selectedSeller.price} <span className="text-[10px] font-normal text-[#7E8993]">تومان</span></p></div><span className="pb-1 text-[10px] text-[#929BA5]">بهترین قیمت</span></div>
              <div className="mt-3 flex items-center gap-3"><button type="button" onClick={()=>setChatOpen(true)} className="flex h-[42px] min-w-[112px] items-center justify-center gap-2 rounded-full bg-white px-4 text-[12px] font-semibold text-[#303B46] transition hover:bg-[#EAF3F8]"><MessageCircle size={16}/> گفت و گو</button><button type="button" onClick={() => addToCart()} className="flex h-[42px] flex-1 items-center justify-center gap-2 rounded-full bg-[#1684C4] px-4 text-[12px] font-semibold text-white shadow-[0_4px_12px_rgba(22,132,196,0.18)] transition hover:bg-[#0F73AF]">{addedToCart?<><Check size={16}/> به سبد خرید اضافه شد</>:<><ShoppingCart size={16}/> افزودن به سبد خرید</>}</button></div>
              <button type="button" onClick={()=>setInstallmentOpen(true)} className="mt-3 flex w-full items-center justify-center gap-3 rounded-[13px] border border-[#1684C4] bg-[#B9E3FF] px-2 py-2.5 text-right transition hover:bg-[#A9DAFA]"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1684C4] text-[9px] font-black leading-3 text-white">Snapp!<br/>Pay</span><span className="min-w-0 flex-1"><span className="block text-[11px] font-bold text-[#263746]">امکان پرداخت اقساطی اسنپ‌پی</span><span className="mt-1 block text-[9px] text-[#627987]">۴ قسط ماهیانه بدون سود و کارمزد</span></span><CreditCard size={17} className="shrink-0 text-[#1684C4]"/></button>
              <div dir="rtl" className="mt-4 space-y-2.5 px-1"><div dir="rtl" className="flex flex-row items-center justify-between gap-2 text-right text-[10px] text-[#367B62]"><span className="flex items-center gap-1 text-right"><Check size={12}/> قیمت این محصول به‌روز می‌باشد</span><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#159B70]"/></div><div dir="rtl" className="flex flex-row items-center justify-between gap-2 text-right text-[10px] text-[#4E5962]"><span className="text-right">ارسال رایگان برای خریدهای بالای ۵۰۰٬۰۰۰ تومان از فروشگاه</span><Truck size={14} className="shrink-0 text-[#1684C4]"/></div><p dir="rtl" className="rounded-xl bg-[#E9EDF1] px-3 py-3 text-right text-[9px] leading-[1.9] text-[#7B858E]">درخواست مرجوعی کالا مطابق با شرایط اعلام‌شده از طرف فروشگاه امکان‌پذیر است.</p><button type="button" dir="rtl" onClick={()=>setReportOpen(true)} className="flex w-full flex-row items-center justify-start gap-1 pt-1 text-right text-[10px] text-[#727E88] transition hover:text-[#1684C4]"><AlertCircle size={13}/> گزارش مشخصات کالا یا موارد قانونی</button></div>
            </div>
            <div className="order-1 flex min-w-0 flex-col gap-[10px] lg:sticky lg:top-32 lg:order-1 lg:grid lg:grid-cols-[108px_626px] lg:self-start lg:items-start lg:gap-3">
              <div className="order-2 flex w-full flex-row gap-[10px] overflow-x-auto lg:order-1 lg:h-[546px] lg:w-[108px] lg:flex-col lg:justify-between lg:gap-0 lg:overflow-visible">
                {productImages.map((src, index) => (
                  <button key={index} type="button" onClick={() => setActiveImage(index)} aria-label={`تصویر شماره ${index + 1}`} className={`relative h-[73.64px] w-[82.5px] min-w-[82.5px] overflow-hidden rounded-[12px] border bg-white p-[10px] transition-all duration-300 ease-out lg:h-[96.4px] lg:w-[108px] lg:min-w-[108px] lg:px-6 lg:py-[10px] ${index === 3 ? "hidden lg:block" : "block"} ${activeImage === index ? "border-[#398BC5]" : "border-[#E8EBEF] hover:border-[#C7D7E3]"}`}>
                    <Image src={assetPath(src)} alt="" fill sizes="(max-width: 1024px) 82px, 108px" className="object-contain p-[10px] lg:px-6 lg:py-[10px]" />
                  </button>
                ))}
                <button type="button" onClick={() => setGalleryOpen(true)} aria-label="مشاهده همه تصاویر محصول" className="group relative flex h-[73.64px] w-[82.5px] min-w-[82.5px] flex-col items-center overflow-hidden rounded-[12px] border border-[#E8EBEF] bg-gradient-to-b from-white to-[#F7FBFE] pt-3 text-center shadow-[0_2px_8px_rgba(30,65,90,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8CC8E8] hover:shadow-[0_8px_20px_rgba(22,132,196,0.12)] lg:h-[96.4px] lg:w-[108px] lg:min-w-[108px] lg:pt-3">
                  <span className="z-10 whitespace-nowrap text-[10px] font-bold leading-none text-[#929BA5] lg:text-[16px]" style={{ fontFamily: '"DanaFaNum", sans-serif' }}>مشاهده بیشتر</span>
                  <span className="absolute left-1/2 top-[38px] -translate-x-1/2 whitespace-nowrap text-[39.55px] font-extrabold leading-none text-[#D7EAF5] transition-transform duration-500 group-hover:-translate-y-2 lg:top-[48px] lg:text-[52.61px]" style={{ fontFamily: '"DanaFaNum", sans-serif' }}>+۲۰</span>
                </button>
              </div>
              <div className="group relative order-1 mx-auto flex h-[308.76px] w-full max-w-[354px] items-center justify-center overflow-hidden rounded-[24px] bg-white p-6 lg:order-2 lg:mx-0 lg:h-[546px] lg:w-[626px] lg:max-w-none">
                <button type="button" onClick={() => setZoomOpen(true)} aria-label="نمایش تمام‌صفحه تصویر محصول" className="absolute inset-0 z-0 cursor-zoom-in"><Image key={activeImage} src={assetPath(productImages[activeImage])} alt="تلویزیون LED هوشمند دوو مدل ۵۵ اینچ" fill priority sizes="(max-width: 1024px) 354px, 626px" className="object-contain p-6 animate-in fade-in duration-300 transition-transform ease-in-out group-hover:scale-[1.015]" /></button>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[88px] bg-[linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.08)_24%,rgba(0,0,0,0.38)_62%,rgba(0,0,0,0.78)_100%)]" />
                <div className="absolute left-4 top-4 z-10 flex items-center gap-2" dir="ltr">
                  <button type="button" onClick={() => setFavorite(!favorite)} aria-label="افزودن به علاقه‌مندی‌ها" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#687783] shadow-sm backdrop-blur"><Heart size={15} fill={favorite ? "currentColor" : "none"} /></button>
                  <button type="button" onClick={toggleCompare} aria-pressed={isCompared} aria-label="مقایسه محصول" className={`flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 ${isCompared ? "text-[#1684C4]" : "text-[#687783]"}`}><Scale size={15} /></button>
                  <button type="button" onClick={() => setShareOpen((value) => !value)} aria-expanded={shareOpen} aria-label="اشتراک‌گذاری" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#687783] shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5"><Share2 size={15} /></button>
                </div>
                {shareOpen && (
                  <div dir="rtl" className="absolute left-4 top-14 z-30 w-[220px] rounded-2xl border border-[#E8EDF1] bg-white p-3 text-right shadow-[0_14px_40px_rgba(25,42,58,0.18)]">
                    <p className="mb-2 text-[12px] font-bold text-[#263746]">اشتراک‌گذاری محصول</p>
                    <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(window.location.href); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch {} }} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1684C4] px-3 py-2.5 text-[11px] font-semibold text-white transition hover:bg-[#0F73AF]">{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "لینک کپی شد" : "کپی لینک محصول"}</button>
                    <button type="button" onClick={async () => { if (navigator.share) await navigator.share({ title: "تلویزیون LED هوشمند دوو مدل ۵۵ اینچ", url: window.location.href }); else { await navigator.clipboard.writeText(window.location.href); setCopied(true); } setShareOpen(false); }} className="mt-2 w-full rounded-xl bg-[#F2F5F7] px-3 py-2.5 text-[11px] font-semibold text-[#53616D] transition hover:bg-[#E8EDF1]">اشتراک‌گذاری با برنامه‌ها</button>
                  </div>
                )}
                <div className="absolute bottom-5 left-1/2 z-10 flex h-5 w-[116px] -translate-x-1/2 items-center justify-between gap-6 text-white" dir="ltr">
                  <button type="button" onClick={() => setActiveImage((value) => (value + productImages.length - 1) % productImages.length)} aria-label="تصویر قبلی" className="flex h-10 w-10 items-center justify-center"><ChevronLeft size={18} strokeWidth={2.5} /></button>
                  <span className="whitespace-nowrap text-[14px] font-normal leading-none tracking-[0] text-right text-white" style={{ fontFamily: '"DanaFaNum", sans-serif' }}>{activeImage + 1} / {productImages.length}</span>
                  <button type="button" onClick={() => setActiveImage((value) => (value + 1) % productImages.length)} aria-label="تصویر بعدی" className="flex h-10 w-10 items-center justify-center"><ChevronLeft size={18} strokeWidth={2.5} className="rotate-180" /></button>
                </div>
              </div>
            </div>
          </section>


          <section dir="rtl" className="mt-5 grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] lg:gap-5 xl:gap-6">
            <div className="order-1 min-w-0 lg:order-1 lg:sticky lg:top-28 lg:self-start">
              <section id="product-sellers" className="scroll-mt-28 rounded-[22px] bg-[#F4F6FA] p-3 sm:p-5">
                <div dir="rtl" className="mb-4 flex flex-col items-start gap-2 text-right"><h2 className="text-right text-[18px] font-bold leading-none text-[#202833] sm:text-xl" style={{fontFamily: '"KalamehFaNum", sans-serif'}}>فروشندگان این کالا</h2><span className="text-right text-[12px] font-bold leading-none text-[#89949E]" style={{fontFamily: '"DanaFaNum", sans-serif'}}>از ۱۵ فروشنده معتبر</span><p className="text-right text-[10px] font-normal leading-[1.8] text-[#89949E]" style={{fontFamily: '"DanaFaNum", sans-serif'}}>دسترسی به محصولات متنوع از فروشگاه‌های مختلف.</p></div>
                {sellerOptions.map((seller,index)=><article key={seller.id} className={`mb-3 flex h-auto min-h-0 w-full min-w-0 max-w-full flex-col overflow-visible rounded-[24px] border border-transparent bg-white px-4 py-4 shadow-[0_2px_10px_rgba(30,55,75,0.035)] transition-all duration-300 hover:shadow-[0_8px_22px_rgba(30,55,75,0.08)] sm:rounded-[17px] sm:px-4 sm:py-3.5 ${selectedSellerId===seller.id?"border-[#D7EAF5]":""}`}>
                  <div className="flex min-w-0 flex-col items-start gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3" dir="rtl">
                    <div className="flex min-w-0 shrink-0 items-center gap-2 text-right text-[16px] font-medium leading-none text-[#202833]" style={{fontFamily: '"DanaFaNum", sans-serif'}}>
                      <img src={assetPath("/images/logo-brand/xiaomi.svg")} alt="شیائومی" width={24} height={24} className="h-6 w-6 shrink-0 object-contain"/>
                      <div className="flex min-w-0 flex-col items-start gap-2">
                        <span className="whitespace-nowrap">{seller.name}</span>
                        <span className="text-[12px] font-normal leading-none text-[#202833]">تهران</span>
                      </div>
                    </div>
                    <div className="flex w-fit max-w-full flex-wrap items-center justify-start gap-2 sm:mr-auto sm:max-w-[70%] sm:flex-nowrap sm:gap-2" dir="rtl">
                      {seller.tags.filter((tag)=>!tag.includes("ضمانت")&&!tag.includes("ارسال")).map((tag)=><span key={tag} className={`inline-flex h-8 w-fit flex-none items-center justify-center whitespace-nowrap rounded-[8px] px-2 text-[12px] font-semibold leading-none text-white ${tag.includes("محبوب")?"bg-[#6B35C8]":"bg-[#087A91]"}`} style={{fontFamily: '"DanaFaNum", sans-serif'}}>{tag}</span>)}
                      <span className="inline-flex h-8 w-fit flex-none items-center justify-center gap-1 whitespace-nowrap rounded-[8px] bg-[#087A91] px-2 text-[12px] font-semibold leading-none text-white" style={{fontFamily: '"DanaFaNum", sans-serif'}}><img src={assetPath("/images/icons/Content.svg")} alt="" width={16} height={16} className="h-4 w-4 shrink-0 object-contain"/>ضمانت از طرف فروشگاه</span>
                      {seller.best&&<span className="inline-flex h-8 w-fit flex-none items-center justify-center whitespace-nowrap rounded-[8px] bg-[#477C27] px-2 text-[12px] font-semibold leading-none text-white" style={{fontFamily: '"DanaFaNum", sans-serif'}}>۵ سال عضویت</span>}
                    </div>
                  </div>
                  <p className="mt-4 min-w-0 break-words text-right text-[16px] font-bold leading-[1.35] text-[#202833] sm:mt-3" dir="rtl" style={{fontFamily: '"DanaFaNum", sans-serif'}}>اندرویدباکس شیائومی مدل TV Box S 3rd Gen global version</p>
                  <div className="mt-4 flex min-w-0 items-start justify-start gap-2 text-right text-[12px] leading-[1.5] text-[#35434F] sm:mt-4 sm:items-center" dir="rtl" style={{fontFamily: '"DanaFaNum", sans-serif'}}>
                    <Truck size={16} className="mt-0.5 shrink-0 text-[#1684C4] sm:mt-0"/>
                    <span>ارسال رایگان {seller.delivery} برای خرید از فروشگاه</span>
                  </div>
                  <div className="mt-auto hidden items-center justify-between gap-3 pt-3 sm:flex" dir="rtl">
                    <p className="shrink-0 text-right text-[24px] font-bold leading-none tabular-nums text-[#202833]" style={{fontFamily: '"DanaFaNum", sans-serif'}}>{seller.price}<span className="mr-1 text-[12px] font-normal text-[#89949E]">تومان</span></p>
                    <div className="flex items-center gap-3" dir="ltr">
                      <button type="button" onClick={()=>setChatOpen(true)} aria-label="گفت‌وگو با فروشنده" className="flex h-12 w-[68px] shrink-0 items-center justify-center rounded-full bg-[#F3F6F8] text-[#263746] transition-all duration-300 hover:bg-[#E5F2FA] hover:text-[#1684C4]"><MessageCircle size={17}/></button>
                      {((sellerCartQuantities[seller.id] ?? 0) > 0) ? (
                        <div className="flex h-11 w-[112px] items-center justify-between rounded-full border border-[#1684C4] bg-white px-1 text-[#1684C4]" dir="rtl">
                          <button type="button" onClick={()=>updateSellerCart(seller,(sellerCartQuantities[seller.id] ?? 1)+1,true)} className="flex h-full w-8 items-center justify-center rounded-full transition-colors hover:bg-[#EAF5FB]"><Plus size={19}/></button>
                          <span className="min-w-[28px] text-center text-[18px] font-medium tabular-nums" style={{fontFamily: '"DanaFaNum",sans-serif'}}>{sellerCartLoading[seller.id]?<span className="inline-flex items-center justify-center gap-0.5"><i className="h-1 w-1 animate-bounce rounded-full bg-[#1684C4] [animation-delay:-0.24s]"/><i className="h-1 w-1 animate-bounce rounded-full bg-[#1684C4] [animation-delay:-0.12s]"/><i className="h-1 w-1 animate-bounce rounded-full bg-[#1684C4]"/></span>:sellerCartQuantities[seller.id].toLocaleString("fa-IR")}</span>
                          <button type="button" onClick={()=>updateSellerCart(seller,Math.max(0,(sellerCartQuantities[seller.id] ?? 1)-1))} className="flex h-full w-8 items-center justify-center rounded-full rounded-full transition-colors hover:bg-[#EAF5FB]">{sellerCartQuantities[seller.id]===1?<Trash2 size={21}/>:<Minus size={21}/>}</button>
                        </div>
                      ) : (
                        <button type="button" onClick={()=>updateSellerCart(seller,1,true)} disabled={!!sellerCartLoading[seller.id]} className="flex h-12 min-w-[184px] items-center justify-center gap-2 rounded-full bg-[#1684C4] px-6 text-[14px] font-semibold text-white transition-all duration-300 hover:bg-[#0F73AF] disabled:opacity-70">{sellerCartLoading[seller.id]?<span className="inline-flex items-center gap-1" aria-label="در حال افزودن"><i className="h-1.5 w-1.5 animate-bounce rounded-full bg-white [animation-delay:-0.24s]"/><i className="h-1.5 w-1.5 animate-bounce rounded-full bg-white [animation-delay:-0.12s]"/><i className="h-1.5 w-1.5 animate-bounce rounded-full bg-white"/></span>:<>افزودن به سبد خرید <ShoppingCart size={16}/></>}</button>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 flex flex-col gap-4 sm:hidden">
                    <p className="text-right text-[24px] font-bold leading-none tabular-nums text-[#202833]" dir="rtl" style={{fontFamily: '"DanaFaNum", sans-serif'}}>{seller.price}<span className="mr-1 text-[12px] font-normal text-[#89949E]">تومان</span></p>
                    <div className="flex items-center justify-between gap-3" dir="rtl">
                      {((sellerCartQuantities[seller.id] ?? 0) > 0) ? (
                        <div className="flex h-12 w-[112px] flex-none items-center justify-between rounded-full border border-[#1684C4] bg-white px-1 text-[#1684C4]">
                          <button type="button" onClick={()=>updateSellerCart(seller,(sellerCartQuantities[seller.id] ?? 1)+1,true)} disabled={!!sellerCartLoading[seller.id]} className="flex h-full w-8 items-center justify-center rounded-full transition-colors hover:bg-[#EAF5FB]"><Plus size={19}/></button>
                          <span className="min-w-[28px] text-center text-[18px] font-medium tabular-nums" style={{fontFamily: '"DanaFaNum",sans-serif'}}>{sellerCartLoading[seller.id]?<span className="inline-flex items-center justify-center gap-0.5"><i className="h-1 w-1 animate-bounce rounded-full bg-[#1684C4] [animation-delay:-0.24s]"/><i className="h-1 w-1 animate-bounce rounded-full bg-[#1684C4] [animation-delay:-0.12s]"/><i className="h-1 w-1 animate-bounce rounded-full bg-[#1684C4]"/></span>:sellerCartQuantities[seller.id].toLocaleString("fa-IR")}</span>
                          <button type="button" onClick={()=>updateSellerCart(seller,Math.max(0,(sellerCartQuantities[seller.id] ?? 1)-1),true)} disabled={!!sellerCartLoading[seller.id]} className="flex h-full w-8 items-center justify-center rounded-full transition-colors hover:bg-[#EAF5FB]">{sellerCartLoading[seller.id]?<span className="inline-flex items-center justify-center gap-0.5"><i className="h-1 w-1 animate-bounce rounded-full bg-[#1684C4] [animation-delay:-0.24s]"/><i className="h-1 w-1 animate-bounce rounded-full bg-[#1684C4] [animation-delay:-0.12s]"/><i className="h-1 w-1 animate-bounce rounded-full bg-[#1684C4]"/></span>:sellerCartQuantities[seller.id]===1?<Trash2 size={21}/>:<Minus size={21}/>}</button>
                        </div>
                      ) : (
                        <button type="button" onClick={()=>updateSellerCart(seller,1,true)} disabled={!!sellerCartLoading[seller.id]} className="flex h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-[#1684C4] px-4 text-[14px] font-semibold text-white transition-all duration-300 hover:bg-[#0F73AF] disabled:opacity-70">{sellerCartLoading[seller.id]?<span className="inline-flex items-center gap-1"><i className="h-1.5 w-1.5 animate-bounce rounded-full bg-white [animation-delay:-0.24s]"/><i className="h-1.5 w-1.5 animate-bounce rounded-full bg-white [animation-delay:-0.12s]"/><i className="h-1.5 w-1.5 animate-bounce rounded-full bg-white"/></span>:<>افزودن به سبد خرید <ShoppingCart size={16}/></>}</button>
                      )}
                      <button type="button" onClick={()=>setChatOpen(true)} aria-label="گفت‌وگو با فروشنده" className="flex h-12 w-[68px] shrink-0 items-center justify-center rounded-full bg-[#F3F6F8] text-[#263746] transition-all duration-300 hover:bg-[#E5F2FA]"><MessageCircle size={17}/></button>
                    </div>
                  </div>
               </article>)}
                <button type="button" onClick={()=>setSellerOpen(true)} className="mt-1 flex w-full items-center justify-center gap-1 py-2 text-[10px] font-semibold text-[#1684C4] transition hover:gap-2">مشاهده همه فروشندگان <ChevronLeft size={13}/></button>
              </section>
            </div>

            <aside className="order-2 min-w-0 space-y-4 lg:order-2 lg:self-start">
              <article id="product-description" className="scroll-mt-28 rounded-[22px] bg-[#F4F6FA] p-4 sm:p-5">
                <h2 className="text-right text-[18px] font-bold leading-none text-[#202833] sm:text-[20px]" style={{fontFamily: '"KalamehFaNum", sans-serif'}}>معرفی محصول</h2>
                <p className={`mt-4 text-right text-[14px] font-normal leading-[1.9] text-[#77838D] transition-all duration-300 ${descriptionExpanded?"":"line-clamp-4"}`} style={{fontFamily: '"DanaFaNum", sans-serif'}}>
                  اگر از تلویزیون‌تان فقط برای تماشای شبکه‌های معمولی استفاده می‌کنید، وقتشه تغییری اساسی بدید. با اندروید باکس شیائومی نسل سوم یا همون Xiaomi TV Box S 3rd Gen، می‌توانید تلویزیون‌ رو به یک مرکز پخش حرفه‌ای تبدیل کرد. یکی از ویژگی‌های برجسته این دستگاه، پشتیبانی از پخش تصویر 4K UHD با کیفیت خیره‌کننده‌ست. اگر اهل تماشای سریال هستید، تفاوت کیفیت رو فوراً احساس می‌کنید. این باکس از فناوری‌های Dolby Vision و HDR10+ هم پشتیبانی می‌کند که باعث می‌شود روشنایی، کنتراست و رنگ‌ها بهتر نمایش داده شوند.
                </p>
                <button type="button" onClick={()=>setDescriptionExpanded(!descriptionExpanded)} className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#1684C4] transition-all duration-300 hover:gap-2" style={{fontFamily: '"DanaFaNum", sans-serif'}}>
                  {descriptionExpanded?"بستن":"بیشتر"}
                  <ChevronLeft size={13} className={`transition-transform duration-300 ${descriptionExpanded?"-rotate-90":"rotate-0"}`}/>
                </button>
                <div id="product-specifications" className="mt-6 scroll-mt-28">
                  <h3 className="mb-4 text-right text-[18px] font-bold leading-none text-[#263746] sm:text-[20px]" style={{fontFamily: '"KalamehFaNum", sans-serif'}}>مشخصات محصول</h3>
                  <div className="grid grid-cols-1 items-stretch gap-2 sm:gap-2.5" style={{fontFamily: '"DanaFaNum", sans-serif'}}>
                    {[
                      ["ابعاد","سانتی‌متر ۹.۵ × ۹.۵ × ۱.۷"],
                      ["ظرفیت حافظه داخلی","۳۲ گیگابایت"],
                      ["فناوری‌های ارتباطی",<>Wi-Fi<br/>بلوتوث<br/>پورت HDMI<br/>پورت USB</>],
                      ["رزولوشن","4K"],
                      ["پردازنده","Quad-Core Cortex-A55"],
                    ].map(([label,value])=><div key={String(label)} className="grid min-w-0 grid-cols-2 items-start gap-2 text-right" dir="rtl">
                      <div className="h-fit min-h-0 min-w-0 rounded-[14px] bg-white px-3 py-3 text-right text-[12px] font-medium leading-[1.6] text-[#89949E] sm:text-[13px]" dir="rtl">{label}</div>
                      <div className="h-fit min-h-0 min-w-0 rounded-[14px] bg-white px-3 py-3 text-right text-[12px] font-semibold leading-[1.8] text-[#35434F] sm:text-[13px]" dir="rtl">{value}</div>
                    </div>)}
                  </div>
                  <button type="button" onClick={()=>setReportOpen(true)} className="mt-3 text-[10px] text-[#89949E] transition hover:text-[#1684C4]" style={{fontFamily: '"DanaFaNum", sans-serif'}}>گزارش مغایرت در مشخصات</button>
                </div>
              </article>

              <article id="product-reviews" className="scroll-mt-28 rounded-[22px] bg-[#F4F6FA] p-4 sm:p-5">
                <div className="flex flex-col items-stretch gap-3">
                  <div className="w-full text-right" dir="rtl">
                    <h2 className="text-[18px] font-bold leading-none text-[#202833] sm:text-[20px]" style={{fontFamily: '"KalamehFaNum", sans-serif'}}>تجربه خریدها</h2>
                    <p className="mt-3 text-[12px] font-medium leading-none text-[#687681]" style={{fontFamily: '"DanaFaNum", sans-serif'}}>نظرات برای محصول اندروید باکس <span className="mr-1 text-[#F5B544]">★</span><span className="text-[#35434F]">۴.۸</span> <span className="text-[#89949E]">از ۵ امتیاز</span></p>
                  </div>
                  <button type="button" onClick={()=>setChatOpen(true)} className="inline-flex h-9 w-fit shrink-0 items-center gap-2 self-end rounded-full bg-[#1684C4] px-4 text-[11px] font-semibold text-white transition-all duration-300 hover:bg-[#0F73AF] hover:shadow-md" style={{fontFamily: '"DanaFaNum", sans-serif'}}><MessageCircle size={14}/>ثبت نظر</button>
                </div>
                {[
                  ["احمد رضایی","سلام کیفیت و ارسال و همه چیز اوکیه پیگیریشونم خداروشکر خوبه سفارش بدید","۱۹ آذر ۱۴۰۵"],
                  ["احمد رضایی","اول که به دستم رسید بسیار تمیز و به‌دقت همه چیز بسته‌بندی شده بود. کیفیت تصویر و عملکرد دستگاه هم عالیه.","۱۷ آذر ۱۴۰۵"],
                  ["احمد رضایی","برای تلویزیون قدیمی‌ام تهیه کردم و خیلی راحت هوشمند شد. از خریدم راضی‌ام.","۱۵ آذر ۱۴۰۵"]
                ].map(([name,body,date])=><div key={date} className="mt-3 rounded-[18px] bg-white p-4 transition-all duration-300 hover:shadow-[0_8px_22px_rgba(30,55,75,0.07)]">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF3F9] text-[13px] font-bold text-[#1684C4]">{name.slice(0,1)}</span>
                      <div className="min-w-0 text-right">
                        <p className="text-[14px] font-bold leading-none text-[#35434F] sm:text-[16px]" style={{fontFamily: '"DanaFaNum", sans-serif'}}>{name}</p>
                        <p className="mt-1.5 text-[10px] font-medium text-[#89949E]" style={{fontFamily: '"DanaFaNum", sans-serif'}}>★ ۵.۰ امتیاز</p>
                      </div>
                    </div>
                    <div className="shrink-0 text-left">
                      <div className="flex items-center gap-1 text-[10px] font-medium text-[#35434F]" style={{fontFamily: '"DanaFaNum", sans-serif'}}><img src={assetPath("/images/logo-brand/xiaomi.svg")} alt="شیائومی" width={14} height={14} className="h-3.5 w-3.5"/>شیائومی برند</div>
                      <span className="mt-1 block text-[9px] text-[#A0A9B1]" style={{fontFamily: '"DanaFaNum", sans-serif'}}>{date}</span>
                    </div>
                  </div>
                  <p className="mt-3 text-right text-[12px] font-normal leading-[1.9] text-[#687681]" style={{fontFamily: '"DanaFaNum", sans-serif'}}>{body}</p>
                  <div className="mt-3 flex items-center justify-between gap-2 text-[12px] font-normal text-[#89949E]" style={{fontFamily: '"DanaFaNum", sans-serif'}}>
                    <span>آیا این نظر برایتان مفید بود؟</span>
                    <div className="flex items-center gap-3">
                      <button type="button" aria-label="این نظر مفید بود" className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F7F9FB] transition-colors hover:bg-[#EAF4FA] hover:text-[#1684C4]"><ThumbsUp size={14}/></button>
                      <button type="button" aria-label="این نظر مفید نبود" className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F7F9FB] transition-colors hover:bg-[#EAF4FA] hover:text-[#1684C4]"><ThumbsDown size={14}/></button>
                    </div>
                  </div>
                </div>)}
                <button type="button" dir="rtl" onClick={()=>setChatOpen(true)} className="mt-4 flex w-full items-center justify-end gap-2 text-left text-[11px] font-medium text-[#1684C4] transition-all duration-300 hover:gap-3" style={{fontFamily: '"DanaFaNum", sans-serif'}}>مشاهده همه نظرات <ArrowLeft size={14} className="shrink-0"/></button>
              </article>
              <a href="#recommended-products" className="group block w-full overflow-hidden rounded-[16px] bg-[#202936] text-white transition-transform duration-300 hover:-translate-y-1 sm:rounded-[22px] lg:h-[638px] lg:w-[514px] lg:max-w-full lg:rounded-[24px]">
                <div className="relative flex min-h-[430px] flex-col justify-between overflow-hidden bg-[#202936] px-4 pt-6 sm:min-h-[310px] sm:px-5 sm:pt-5 lg:h-full lg:min-h-0 lg:px-6 lg:pt-6">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_75%,rgba(105,119,151,0.55),transparent_48%),linear-gradient(145deg,#303947,#171E2A)]"/>
                  <div className="relative z-10 w-full shrink-0 text-right" dir="rtl">
                    <p className="text-[12px] font-bold leading-[1.5] text-white" style={{fontFamily: '"DanaFaNum", sans-serif'}}>هر چیزی که دنبالش هستی، همین‌جاست!</p>
                    <h2 className="mt-4 text-[32px] font-bold leading-[1.05] text-white" style={{fontFamily: '"KalamehFaNum", sans-serif'}}>خرید به روز ترین گوشی ها،</h2>
                    <p className="mt-4 text-[16px] font-medium leading-[1.6] text-white/80" style={{fontFamily: '"DanaFaNum", sans-serif'}}>از جدیدترین محصولات دیجیتال تا لوازم خانه، پوشاک و سبک زندگی؛ هر چیزی که نیاز داری با چند کلیک پیدا کن.</p>
                  </div>
                  <div className="relative z-[1] mx-auto mt-4 min-h-[260px] w-[80%] flex-1 sm:mt-2 sm:min-h-0 sm:w-full lg:relative lg:bottom-auto lg:left-auto lg:mt-4 lg:h-[470px] lg:w-[80%] lg:max-w-full lg:translate-x-0 lg:flex-none">
                    <Image src={assetPath("/images/home/herro/iphone_18.png")} alt="گوشی آیفون ۱۸" fill sizes="(max-width: 640px) 80vw, 80vw" className="object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.02]"/>
                  </div>
                </div>
              </a>
            </aside>
          </section>

          <section id="recommended-products" className="mt-12 scroll-mt-28" dir="rtl">
            <div className="mb-5 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between" dir="rtl">
              <h2 className="shrink-0 text-right text-[18px] font-bold leading-none text-[#202833] sm:text-[20px]" style={{fontFamily: '"KalamehFaNum", sans-serif'}}>پیشنهادهای مشابه</h2>
              <div className="flex w-full items-center justify-start gap-2 sm:w-auto sm:gap-3" dir="rtl">
                <div className="flex shrink-0 items-center pr-1" dir="rtl" aria-label="بیش از ۱۵ فروشنده معتبر">
                  <span className="relative z-50 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-white text-[8px] font-extrabold text-[#303944] shadow-[0_2px_8px_rgba(20,30,40,0.12)] sm:h-9 sm:w-9 sm:text-[9px]">+۱۰</span>
                  <span className="relative z-40 -mr-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#E8AD18] text-[11px] font-black text-white shadow-sm sm:h-9 sm:w-9 sm:text-[13px]">✦</span>
                  <span className="relative z-30 -mr-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#5652D9] text-[11px] font-black text-white shadow-sm sm:h-9 sm:w-9 sm:text-[13px]">◆</span>
                  <span className="relative z-20 -mr-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#D92B8A] text-[11px] font-black text-white shadow-sm sm:h-9 sm:w-9 sm:text-[13px]">⌁</span>
                  <span className="relative z-10 -mr-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#17191D] text-[11px] font-black text-white shadow-sm sm:h-9 sm:w-9 sm:text-[13px]">✦</span>
                </div>
                <div className="min-w-0 text-right" dir="rtl">
                  <p className="whitespace-nowrap text-right text-[10px] font-bold leading-[1.2] text-[#303944] sm:text-[12px]" style={{fontFamily: '"DanaFaNum", sans-serif'}}>از ۱۵ فروشنده معتبر</p>
                  <p className="mt-1 whitespace-nowrap text-right text-[8px] font-normal leading-[1.2] text-[#9299A1] sm:text-[10px]" style={{fontFamily: '"DanaFaNum", sans-serif'}}>دسترسی به محصولات متنوع از فروشگاه‌های مختلف.</p>
                </div>
              </div>
            </div>
            <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-3 sm:gap-4 lg:grid lg:grid-cols-4 lg:gap-x-4 lg:gap-y-5 lg:overflow-visible lg:pb-0" style={{scrollbarWidth:"none"}}>
              {[
                amazingProducts[3], amazingProducts[2], amazingProducts[1], amazingProducts[0],
                amazingProducts[5], amazingProducts[6], amazingProducts[7], amazingProducts[8],
                amazingProducts[9], amazingProducts[10], amazingProducts[11], amazingProducts[12],
              ].map((product, index)=>(
                <div key={`similar-${index}-${product.id}`} className="shrink-0 snap-start lg:flex lg:justify-center">
                  <ProductCard
                    product={{...product,id:`similar-${index}-${product.id}`}}
                    isFavorite={recommendedFavorites.includes(product.id)}
                    onToggleFavorite={()=>setRecommendedFavorites((current)=>current.includes(product.id)?current.filter((id)=>id!==product.id):[...current,product.id])}
                    onQuickView={()=>{window.location.href=product.href;}}
                  />
                </div>
              ))}
            </div>
          </section>
          {sellerOpen && <div className="fixed inset-0 z-[600] flex items-start justify-center overflow-y-auto overscroll-contain bg-black/50 p-3 py-4 sm:items-center sm:p-4" onClick={()=>setSellerOpen(false)}><div className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-[480px] overflow-y-auto overscroll-contain rounded-2xl bg-white p-5 shadow-xl" onClick={e=>e.stopPropagation()}><div className="mb-4 flex items-center justify-between"><h2 className="text-[15px] font-bold text-[#263746]">فروشندگان دیگر</h2><button type="button" onClick={()=>setSellerOpen(false)} className="rounded-full bg-[#F1F4F6] p-2"><X size={16}/></button></div>{["دیجیتال پلاس","موبایل سنتر","تک‌لند"].map((name,index)=><div key={name} className="flex items-center justify-between border-t border-[#EDF0F2] py-3"><div><p className="text-[12px] font-semibold text-[#35424D]">{name}</p><p className="mt-1 text-[10px] text-[#89949E]">{index===0?"ارسال فوری و ضمانت فروشگاه":"ارسال ۲ تا ۳ روز کاری"}</p></div><div className="text-left"><p className="text-[12px] font-bold text-[#263746]">{["۲٬۰۵۰٬۰۰۰","۲٬۱۲۰٬۰۰۰","۲٬۱۸۰٬۰۰۰"][index]} تومان</p><button type="button" onClick={()=>{setSellerOpen(false);addToCart();}} className="mt-1 text-[10px] font-semibold text-[#1684C4]">انتخاب فروشنده</button></div></div>)}</div></div>}
          {chatOpen && <div className="fixed inset-0 z-[600] flex items-center justify-center bg-black/50 p-4" onClick={()=>setChatOpen(false)}><div className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-[420px] overflow-y-auto overscroll-contain rounded-2xl bg-white p-5 shadow-xl" onClick={e=>e.stopPropagation()}><div className="mb-3 flex items-center justify-between"><h2 className="text-[14px] font-bold text-[#263746]">گفت‌وگو با فروشگاه</h2><button type="button" onClick={()=>setChatOpen(false)} className="rounded-full bg-[#F1F4F6] p-2"><X size={16}/></button></div><p className="text-[11px] leading-6 text-[#75818B]">برای پرسش درباره موجودی، رنگ یا شرایط ارسال، پیام خود را ثبت کنید.</p><textarea id="product-chat-message" className="mt-3 min-h-[100px] w-full rounded-xl border border-[#E1E7EC] p-3 text-[12px] outline-none focus:border-[#1684C4]" placeholder="پیام شما..."/><button type="button" onClick={()=>{const field=document.getElementById("product-chat-message") as HTMLTextAreaElement|null;if(field?.value.trim()){window.location.href="mailto:support@shopland.com?subject=پرسش درباره محصول&body="+encodeURIComponent(field.value);setChatOpen(false);}}} className="mt-3 w-full rounded-xl bg-[#1684C4] py-3 text-[12px] font-semibold text-white">ارسال پیام</button></div></div>}
          {installmentOpen && <div className="fixed inset-0 z-[600] flex items-center justify-center bg-black/50 p-4" onClick={()=>setInstallmentOpen(false)}><div className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-[400px] overflow-y-auto overscroll-contain rounded-2xl bg-white p-5 shadow-xl" onClick={e=>e.stopPropagation()}><div className="mb-3 flex items-center justify-between"><h2 className="text-[14px] font-bold text-[#263746]">پرداخت اقساطی اسنپ‌پی</h2><button type="button" onClick={()=>setInstallmentOpen(false)} className="rounded-full bg-[#F1F4F6] p-2"><X size={16}/></button></div><p className="text-[11px] leading-7 text-[#75818B]">مبلغ خرید در ۴ قسط ماهانه تقسیم می‌شود. فعال‌بودن این روش پرداخت و شرایط اعتبارسنجی پس از اتصال درگاه بررسی خواهد شد.</p><div className="mt-3 rounded-xl bg-[#EFF8FD] p-3 text-[12px] font-bold text-[#1684C4]">هر قسط: ۵۱۲٬۵۰۰ تومان</div></div></div>}
          {reportOpen && <div className="fixed inset-0 z-[600] flex items-center justify-center bg-black/50 p-4" onClick={()=>setReportOpen(false)}><div className="w-full max-w-[420px] rounded-2xl bg-white p-5 shadow-xl" onClick={e=>e.stopPropagation()}><div className="mb-3 flex items-center justify-between"><h2 className="text-[14px] font-bold text-[#263746]">گزارش مشخصات محصول</h2><button type="button" onClick={()=>setReportOpen(false)} className="rounded-full bg-[#F1F4F6] p-2"><X size={16}/></button></div><select id="product-report-type" className="w-full rounded-xl border border-[#E1E7EC] p-3 text-[11px]"><option>اطلاعات یا مشخصات اشتباه</option><option>قیمت نادرست</option><option>تصویر نامرتبط</option><option>مغایرت قانونی یا محتوایی</option></select><textarea id="product-report-detail" className="mt-3 min-h-[90px] w-full rounded-xl border border-[#E1E7EC] p-3 text-[11px]" placeholder="توضیحات تکمیلی..."/><button type="button" onClick={()=>{setReportOpen(false);window.alert("گزارش در نسخه نمایشی ثبت شد.");}} className="mt-3 w-full rounded-xl bg-[#1684C4] py-3 text-[12px] font-semibold text-white">ثبت گزارش</button></div></div>}
          {galleryOpen && (
            <div className="fixed inset-0 z-[500] flex items-start justify-center overflow-y-auto overscroll-contain bg-[#111827]/85 p-3 py-4 backdrop-blur-sm animate-in fade-in duration-200 sm:items-center" role="dialog" aria-modal="true" aria-label="گالری تصاویر محصول" onClick={() => setGalleryOpen(false)}>
              <div className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-[1050px] overflow-y-auto overscroll-contain rounded-[24px] bg-white p-4 shadow-2xl animate-in zoom-in-95 duration-300 sm:p-6" onClick={(event) => event.stopPropagation()}>
                <div className="mb-4 flex items-center justify-between">
                  <div><h2 className="text-[16px] font-bold text-[#263746]">گالری تصاویر محصول</h2><p className="mt-1 text-[11px] text-[#929BA5]">برای مشاهده جزئیات، تصویر را انتخاب کنید.</p></div>
                  <button type="button" onClick={() => setGalleryOpen(false)} aria-label="بستن گالری" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F1F4F6] text-[#53616D] transition hover:bg-[#E5EBEF]"><X size={18} /></button>
                </div>
                <div className="relative mx-auto h-[48vh] min-h-[260px] max-h-[560px] w-full overflow-hidden rounded-2xl bg-[#F8FAFC]">
                  <Image key={`gallery-${activeImage}`} src={assetPath(productImages[activeImage])} alt={`تصویر اصلی محصول ${activeImage + 1}`} fill sizes="90vw" className="object-contain p-5 animate-in fade-in duration-300" />
                  <button type="button" onClick={() => setActiveImage((value) => (value + productImages.length - 1) % productImages.length)} aria-label="تصویر قبلی" className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#34495A] shadow-md transition hover:scale-105"><ChevronRight size={20} /></button>
                  <button type="button" onClick={() => setActiveImage((value) => (value + 1) % productImages.length)} aria-label="تصویر بعدی" className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#34495A] shadow-md transition hover:scale-105"><ChevronLeft size={20} /></button>
                  <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#17212B]/65 px-3 py-1 text-[11px] text-white" dir="ltr">{activeImage + 1} / {productImages.length}</span>
                </div>
                <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                  {productImages.map((src, index) => (
                    <button key={index} type="button" onClick={() => setActiveImage(index)} aria-label={`نمایش تصویر ${index + 1}`} className={`relative h-[76px] w-[86px] shrink-0 overflow-hidden rounded-xl border bg-white p-2 transition-all duration-300 ${activeImage === index ? "border-[#1684C4] ring-2 ring-[#1684C4]/15" : "border-[#E8EBEF] opacity-75 hover:opacity-100"}`}>
                      <Image src={assetPath(src)} alt={`تصویر بندانگشتی ${index + 1}`} fill sizes="86px" className="object-contain p-2" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          {compareOpen && (
            <div className="fixed inset-0 z-[520] flex items-start justify-center overflow-y-auto overscroll-contain bg-[#101923]/80 p-3 py-4 backdrop-blur-sm animate-in fade-in duration-200 sm:items-center" role="dialog" aria-modal="true" aria-label="مقایسه محصولات" onClick={() => { setCompareOpen(false); setComparePickerOpen(false); }}>
              <div className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-[1050px] overflow-y-auto overscroll-contain rounded-[24px] bg-white p-4 shadow-2xl animate-in zoom-in-95 duration-300 sm:p-6" onClick={(event) => event.stopPropagation()}>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div><h2 className="text-[18px] font-bold text-[#263746]">مقایسه محصولات</h2><p className="mt-1 text-[11px] text-[#89949E]">محصولات انتخاب‌شده را کنار هم بررسی کنید.</p></div>
                  <button type="button" onClick={() => { setCompareOpen(false); setComparePickerOpen(false); }} aria-label="بستن مقایسه" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F1F4F6] text-[#53616D] transition hover:bg-[#E5EBEF]"><X size={18} /></button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {compareItems.map((item) => {
                    const product = compareCatalog.find((entry) => entry.slug === item);
                    if (!product) return null;
                    return <article key={item} className="relative rounded-2xl border border-[#E8EDF1] bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                      <button type="button" onClick={() => setCompareItems((items) => items.filter((value) => value !== item))} aria-label="حذف از مقایسه" className="absolute left-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#F2F5F7] text-[#7B8791] transition hover:bg-rose-50 hover:text-rose-500"><X size={14} /></button>
                      <div className="relative mb-3 h-[150px] overflow-hidden rounded-xl bg-[#F7F9FB]"><Image src={assetPath(productImages[0])} alt={product.title} fill sizes="220px" className="object-contain p-3" /></div>
                      <h3 className="min-h-[42px] text-[12px] font-bold leading-6 text-[#263746]">{product.title}</h3>
                      <p className="mt-2 text-[13px] font-bold text-[#1684C4]">{product.price}{product.price !== "اطلاعات قیمت ثبت نشده" && <span className="mr-1 text-[10px] font-normal text-[#7E8993]">تومان</span>}</p>
                      <p className="mt-2 border-t border-[#EEF1F3] pt-2 text-[10px] text-[#77838D]">{product.warranty}</p>
                      <Link href={`/products/${item}`} onClick={() => setCompareOpen(false)} className="mt-3 flex items-center justify-center gap-1 rounded-lg bg-[#F1F7FB] px-3 py-2 text-[10px] font-semibold text-[#287FB5] transition hover:bg-[#E4F2FA]">مشاهده محصول <ArrowLeft size={12} /></Link>
                    </article>;
                  })}
                  {compareItems.length < 4 && <button type="button" onClick={() => setComparePickerOpen((value) => !value)} className="flex min-h-[270px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#AFCFE2] bg-[#F7FBFE] p-5 text-center transition-all duration-300 hover:border-[#1684C4] hover:bg-[#EFF8FD]">
                    <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#1684C4] shadow-sm"><Plus size={22} /></span>
                    <span className="text-[13px] font-bold text-[#344957]">افزودن محصول</span>
                    <span className="mt-1 text-[10px] text-[#89949E]">انتخاب محصول دیگر برای مقایسه</span>
                  </button>}
                </div>
                {comparePickerOpen && <div className="mt-5 rounded-2xl border border-[#E8EDF1] bg-[#FAFCFD] p-4 animate-in fade-in duration-200">
                  <div className="mb-3 flex items-center justify-between"><h3 className="text-[13px] font-bold text-[#344957]">انتخاب محصول برای مقایسه</h3><button type="button" onClick={() => setComparePickerOpen(false)} className="text-[11px] text-[#1684C4]">بستن</button></div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {compareCatalog.filter((product) => !compareItems.includes(product.slug)).map((product) => <button key={product.slug} type="button" onClick={() => { setCompareItems((items) => [...items, product.slug].slice(0, 4)); setComparePickerOpen(false); }} className="flex items-center gap-3 rounded-xl border border-[#E8EDF1] bg-white p-2 text-right transition hover:border-[#8CC8E8] hover:shadow-sm">
                      <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#F5F7F9]"><Image src={assetPath(productImages[0])} alt="" fill sizes="56px" className="object-contain p-1" /></span>
                      <span className="min-w-0 flex-1"><span className="block text-[11px] font-semibold text-[#344957]">{product.title}</span><span className="mt-1 block text-[10px] text-[#89949E]">{product.price}</span></span>
                      <Plus size={16} className="shrink-0 text-[#1684C4]" />
                    </button>)}
                  </div>
                </div>}
                <div className="mt-5 overflow-x-auto rounded-xl border border-[#E8EDF1]">
                  <table className="w-full min-w-[520px] border-separate border-spacing-0 text-right text-[11px]">
                    <thead><tr><th className="w-[145px] bg-[#F4F7F9] p-3 text-[#66737E]">ویژگی‌ها</th>{compareItems.map((item) => <th key={item} className="bg-[#F4F7F9] p-3 text-[#263746]">{compareCatalog.find((product) => product.slug === item)?.title ?? item}</th>)}</tr></thead>
                    <tbody>{[["قیمت", (item: string) => compareCatalog.find((product) => product.slug === item)?.price ?? "—"], ["گارانتی", (item: string) => compareCatalog.find((product) => product.slug === item)?.warranty ?? "—"], ["فروشنده", () => "فروشگاه دیجیتال پلاس"], ["دسته‌بندی", () => "کالای دیجیتال"]].map(([label, getter]) => <tr key={label as string}><th className="border-t border-[#E9EDF0] bg-[#FAFBFC] p-3 font-semibold text-[#697681]">{label as string}</th>{compareItems.map((item) => <td key={item} className="border-t border-[#E9EDF0] p-3 text-[#35434F]">{(getter as (item: string) => string)(item)}</td>)}</tr>)}</tbody>
                  </table>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><p className="text-[10px] text-[#929BA5]">حداکثر ۴ محصول قابل مقایسه است. اطلاعات ناقص پس از اتصال بک‌اند تکمیل می‌شود.</p><button type="button" onClick={() => setCompareItems([])} className="rounded-xl bg-[#F2F5F7] px-4 py-2.5 text-[11px] font-semibold text-[#65727D] transition hover:bg-[#E8EDF1]">پاک‌کردن همه محصولات</button></div>
              </div>
            </div>
          )}
          {zoomOpen && (
            <div className="fixed inset-0 z-[510] flex items-start justify-center overflow-y-auto overscroll-contain bg-[#101923]/95 p-3 py-4 backdrop-blur-md animate-in fade-in duration-200 sm:items-center" role="dialog" aria-modal="true" aria-label="نمایشگر تصاویر محصول" onClick={() => setZoomOpen(false)}>
              <div className="relative my-auto flex max-h-[calc(100dvh-2rem)] min-h-[420px] w-full max-w-[1380px] flex-col overflow-hidden rounded-[22px] bg-[#17212B] p-3 sm:p-5" onClick={(event) => event.stopPropagation()}>
                <div className="mb-3 flex items-center justify-between text-white">
                  <div><p className="text-[13px] font-bold">نمایش تصاویر محصول</p><p className="mt-1 text-[10px] text-white/55">برای جابه‌جایی، تصویر یا بندانگشتی‌ها را انتخاب کنید.</p></div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => setFavorite((value) => !value)} aria-label="علاقه‌مندی" className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 ${favorite ? "text-rose-400" : "text-white"}`}><Heart size={17} fill={favorite ? "currentColor" : "none"} /></button>
                    <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(window.location.href); setCopied(true); } catch {} }} aria-label="کپی لینک محصول" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20">{copied ? <Check size={17} /> : <Share2 size={17} />}</button>
                    <button type="button" onClick={() => setZoomOpen(false)} aria-label="بستن نمایشگر" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"><X size={18} /></button>
                  </div>
                </div>
                <div className="relative min-h-[220px] flex-1 overflow-hidden rounded-xl bg-[#111A23]">
                  <Image key={`full-${activeImage}`} src={assetPath(productImages[activeImage])} alt={`تصویر محصول ${activeImage + 1}`} fill sizes="95vw" className="object-contain p-3 animate-in fade-in duration-300" />
                  <button type="button" onClick={() => setActiveImage((value) => (value + productImages.length - 1) % productImages.length)} aria-label="تصویر قبلی" className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#263746] shadow-lg transition hover:scale-105"><ChevronRight size={22} /></button>
                  <button type="button" onClick={() => setActiveImage((value) => (value + 1) % productImages.length)} aria-label="تصویر بعدی" className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#263746] shadow-lg transition hover:scale-105"><ChevronLeft size={22} /></button>
                  <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/55 px-3 py-1.5 text-[11px] text-white" dir="ltr">{activeImage + 1} / {productImages.length}</span>
                </div>
                <div className="mt-3 flex shrink-0 items-center gap-3 overflow-x-auto pb-1">
                  {productImages.map((src, index) => <button key={index} type="button" onClick={() => setActiveImage(index)} aria-label={`انتخاب تصویر ${index + 1}`} className={`relative h-[66px] w-[76px] shrink-0 overflow-hidden rounded-xl border bg-white/5 p-1 transition-all duration-300 ${activeImage === index ? "border-[#55B8EF] ring-2 ring-[#55B8EF]/25" : "border-white/15 opacity-65 hover:opacity-100"}`}><Image src={assetPath(src)} alt="" fill sizes="76px" className="object-contain p-1" /></button>)}
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
      <SiteFooter />
    </>
  );
}
