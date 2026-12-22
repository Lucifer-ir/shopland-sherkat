"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Copy, Heart, MessageCircle, Minus, Plus, Scale, Share2, ShieldCheck, ShoppingCart, Truck, X } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { assetPath } from "@/lib/asset-path";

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
  useEffect(() => { try { const saved = localStorage.getItem("shopland-compare-products"); if (saved) setCompareItems(JSON.parse(saved)); } catch {} }, []);
  useEffect(() => { localStorage.setItem("shopland-compare-products", JSON.stringify(compareItems)); }, [compareItems]);
  const compareCatalog = [
    { slug: "daewoo-smart-tv", title: "تلویزیون LED هوشمند دوو مدل ۵۵ اینچ", price: "۲۰۰٬۹۴۹٬۰۰۰", warranty: "۵ سال ضمانت" },
    { slug: "apple-adapter", title: "آداپتور اپل", price: "اطلاعات قیمت ثبت نشده", warranty: "اطلاعات ضمانت ثبت نشده" },
    { slug: "playstation-5-pro", title: "کنسول PlayStation 5 Pro", price: "اطلاعات قیمت ثبت نشده", warranty: "اطلاعات ضمانت ثبت نشده" },
    { slug: "lenovo-ideapad-gaming", title: "لپ‌تاپ Lenovo IdeaPad Gaming", price: "اطلاعات قیمت ثبت نشده", warranty: "اطلاعات ضمانت ثبت نشده" },
  ];
  const isCompared = compareItems.includes(slug);
  const toggleCompare = () => { setCompareItems((items) => items.includes(slug) ? items.filter((item) => item !== slug) : [...items, slug].slice(-4)); setCompareOpen(true); };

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
            <div className="order-2 min-w-0 lg:order-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#E7F2FA] px-3 py-1.5 text-[11px] font-semibold text-[#287FB5]">
                  <Check size={13} /> پیشنهاد ویژه فروشگاه
                </span>
                <span className="rounded-lg bg-[#6B35C8] px-3 py-1.5 text-[11px] font-semibold text-white">محبوب کاربران</span>
              </div>

              <div className="mt-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="mb-2 flex items-center gap-2 text-[12px] font-semibold text-[#303B46]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#F28A24] text-[12px] font-black text-white">D</span>
                    فروشگاه دیجیتال پلاس
                  </div>
                  <h1 className="text-right text-[22px] font-bold leading-[1.7] text-[#202833]" style={{ fontFamily: '"KalamehFaNum", sans-serif' }}>
                    تلویزیون LED هوشمند دوو مدل ۵۵ اینچ
                  </h1>
                  <p className="mt-1 text-[11px] text-[#8B949D]">Daewoo Smart LED TV 55 inch</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button type="button" onClick={() => setFavorite(!favorite)} aria-label="افزودن به علاقه‌مندی‌ها" className={`flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition ${favorite ? "text-rose-500" : "text-[#77818B]"}`}>
                    <Heart size={17} fill={favorite ? "currentColor" : "none"} />
                  </button>
                  <button type="button" aria-label="اشتراک‌گذاری" className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#77818B] shadow-sm">
                    <Share2 size={16} />
                  </button>
                </div>
              </div>

              <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#287C3D] px-3 py-2 text-[11px] font-semibold text-white">
                <ShieldCheck size={14} /> ۵ سال ضمانت
              </div>

              <div className="mt-5 border-t border-[#E4E8EE] pt-4">
                <p className="mb-3 text-[12px] font-semibold text-[#59636E]">انتخاب رنگ:</p>
                <div className="flex items-center gap-2">
                  {["مشکی", "سفید"].map((color) => (
                    <button key={color} type="button" onClick={() => setSelectedColor(color)} className={`flex h-10 min-w-[92px] items-center justify-center gap-2 rounded-xl border bg-white px-3 text-[12px] transition ${selectedColor === color ? "border-[#287FB5] text-[#263746] ring-1 ring-[#287FB5]" : "border-[#E5E9ED] text-[#7C8791]"}`}>
                      <span className={`h-4 w-4 rounded-full border border-black/10 ${color === "مشکی" ? "bg-[#202124]" : "bg-white"}`} />
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-[12px] text-[#4D5964]">
                <span>فروشنده‌های دیگر</span>
                <button type="button" className="inline-flex items-center gap-1 font-semibold text-[#303B46]">۱۲ فروشنده دیگر <ChevronLeft size={14} /></button>
              </div>

              <div className="mt-5 flex items-end justify-between border-t border-[#E4E8EE] pt-4">
                <span className="text-[11px] text-[#929BA5]">بهترین قیمت</span>
                <div className="text-left">
                  <p className="text-[12px] text-[#A5ADB5] line-through">۲۲۰٬۰۰۰٬۰۰۰</p>
                  <p className="text-[24px] font-bold tabular-nums text-[#202833]" style={{ fontFamily: '"Dana", sans-serif' }}>۲۰۰٬۹۴۹٬۰۰۰ <span className="text-[11px] font-normal text-[#7E8993]">تومان</span></p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-11 items-center gap-3 rounded-xl border border-[#E1E6EB] bg-white px-3">
                  <button type="button" onClick={() => setQuantity((value) => value + 1)} aria-label="افزایش تعداد" className="text-[#398BC5]"><Plus size={15} /></button>
                  <span className="min-w-4 text-center text-[13px] font-semibold tabular-nums">{quantity}</span>
                  <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="کاهش تعداد" className="text-[#7C8791]"><Minus size={15} /></button>
                </div>
                <button type="button" className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#1684C4] px-4 text-[13px] font-semibold text-white shadow-[0_5px_14px_rgba(22,132,196,0.18)] transition hover:bg-[#0F73AF]">
                  <ShoppingCart size={17} /> افزودن به سبد خرید
                </button>
              </div>

              <div className="mt-4 rounded-xl border border-[#B7DFF5] bg-[#EAF6FD] p-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[12px] font-bold text-[#263746]">امکان پرداخت اقساطی اسنپ‌پی</p>
                    <p className="mt-1 text-[10px] text-[#6E7E8B]">۴ قسط ماهانه، بدون سود و کارمزد</p>
                  </div>
                  <span className="rounded-lg bg-[#1684C4] px-2 py-1 text-[11px] font-black text-white">Snapp! Pay</span>
                </div>
              </div>

              <div className="mt-4 space-y-3 rounded-xl bg-white/70 p-3">
                <div className="flex items-center gap-2 text-[11px] text-[#52616D]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E7F6EF] text-[#159B70]"><Check size={13} /></span>
                  قیمت این محصول به‌روز شده است
                </div>
                <div className="flex items-center gap-2 text-[11px] text-[#52616D]">
                  <Truck size={16} className="text-[#398BC5]" /> ارسال رایگان برای خریدهای بالای ۵۰۰ هزار تومان
                </div>
                <p className="rounded-lg bg-[#F0F3F6] p-3 text-[10px] leading-6 text-[#89939D]">
                  درخواست مرجوعی کالا تا ۷ روز پس از دریافت، مطابق با شرایط فروشگاه امکان‌پذیر است. مشخصات و اطلاعات محصول به‌زودی تکمیل می‌شود.
                </p>
                <button type="button" className="flex items-center gap-2 text-[10px] text-[#7F8992]"><MessageCircle size={14} /> گزارش مشخصات کالا یا موارد فنی</button>
              </div>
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
          {galleryOpen && (
            <div className="fixed inset-0 z-[500] flex items-center justify-center bg-[#111827]/85 p-3 backdrop-blur-sm animate-in fade-in duration-200" role="dialog" aria-modal="true" aria-label="گالری تصاویر محصول" onClick={() => setGalleryOpen(false)}>
              <div className="w-full max-w-[1050px] overflow-hidden rounded-[24px] bg-white p-4 shadow-2xl animate-in zoom-in-95 duration-300 sm:p-6" onClick={(event) => event.stopPropagation()}>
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
            <div className="fixed inset-0 z-[520] flex items-center justify-center bg-[#101923]/80 p-3 backdrop-blur-sm animate-in fade-in duration-200" role="dialog" aria-modal="true" aria-label="مقایسه محصولات" onClick={() => { setCompareOpen(false); setComparePickerOpen(false); }}>
              <div className="w-full max-w-[1050px] max-h-[92vh] overflow-y-auto rounded-[24px] bg-white p-4 shadow-2xl animate-in zoom-in-95 duration-300 sm:p-6" onClick={(event) => event.stopPropagation()}>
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
            <div className="fixed inset-0 z-[510] flex items-center justify-center bg-[#101923]/95 p-3 backdrop-blur-md animate-in fade-in duration-200" role="dialog" aria-modal="true" aria-label="نمایشگر تصاویر محصول" onClick={() => setZoomOpen(false)}>
              <div className="relative flex h-[94vh] w-full max-w-[1380px] flex-col rounded-[22px] bg-[#17212B] p-3 sm:p-5" onClick={(event) => event.stopPropagation()}>
                <div className="mb-3 flex items-center justify-between text-white">
                  <div><p className="text-[13px] font-bold">نمایش تصاویر محصول</p><p className="mt-1 text-[10px] text-white/55">برای جابه‌جایی، تصویر یا بندانگشتی‌ها را انتخاب کنید.</p></div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => setFavorite((value) => !value)} aria-label="علاقه‌مندی" className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 ${favorite ? "text-rose-400" : "text-white"}`}><Heart size={17} fill={favorite ? "currentColor" : "none"} /></button>
                    <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(window.location.href); setCopied(true); } catch {} }} aria-label="کپی لینک محصول" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20">{copied ? <Check size={17} /> : <Share2 size={17} />}</button>
                    <button type="button" onClick={() => setZoomOpen(false)} aria-label="بستن نمایشگر" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"><X size={18} /></button>
                  </div>
                </div>
                <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl bg-[#111A23]">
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
