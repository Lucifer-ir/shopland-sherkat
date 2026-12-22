"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, ChevronLeft, Copy, Heart, MessageCircle, Minus, Plus, Scale, Share2, ShieldCheck, ShoppingCart, Truck } from "lucide-react";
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
  const [compare, setCompare] = useState(false);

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
                  <button key={index} type="button" onClick={() => setActiveImage(index)} aria-label={`تصویر شماره ${index + 1}`} className={`relative h-[73.64px] w-[82.5px] min-w-[82.5px] overflow-hidden rounded-[24px] border bg-white p-[10px] transition lg:h-[96.4px] lg:w-[108px] lg:min-w-[108px] lg:px-6 lg:py-[10px] ${index === 3 ? "hidden lg:block" : "block"} ${activeImage === index ? "border-[#398BC5]" : "border-[#E8EBEF] hover:border-[#C7D7E3]"}`}>
                    <Image src={assetPath(src)} alt="" fill sizes="(max-width: 1024px) 82px, 108px" className="object-contain p-[10px] lg:px-6 lg:py-[10px]" />
                  </button>
                ))}
                <button type="button" onClick={() => setGalleryOpen(true)} aria-label="مشاهده همه تصاویر محصول" className="group relative flex h-[73.64px] w-[82.5px] min-w-[82.5px] flex-col items-center overflow-hidden rounded-[24px] border border-[#E8EBEF] bg-gradient-to-b from-white to-[#F7FBFE] pt-3 text-center shadow-[0_2px_8px_rgba(30,65,90,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8CC8E8] hover:shadow-[0_8px_20px_rgba(22,132,196,0.12)] lg:h-[96.4px] lg:w-[108px] lg:min-w-[108px] lg:pt-3">
                  <span className="z-10 whitespace-nowrap text-[10px] font-bold leading-none text-[#929BA5] lg:text-[16px]" style={{ fontFamily: '"DanaFaNum", sans-serif' }}>مشاهده بیشتر</span>
                  <span className="absolute left-1/2 top-[38px] -translate-x-1/2 whitespace-nowrap text-[39.55px] font-extrabold leading-none text-[#D7EAF5] transition-transform duration-500 group-hover:-translate-y-2 lg:top-[48px] lg:text-[52.61px]" style={{ fontFamily: '"DanaFaNum", sans-serif' }}>+۲۰</span>
                </button>
              </div>
              <div className="group relative order-1 mx-auto flex h-[308.76px] w-full max-w-[354px] items-center justify-center overflow-hidden rounded-[24px] bg-white p-6 lg:order-2 lg:mx-0 lg:h-[546px] lg:w-[626px] lg:max-w-none">
                <Image src={assetPath(productImages[activeImage])} alt="تلویزیون LED هوشمند دوو مدل ۵۵ اینچ" fill priority sizes="(max-width: 1024px) 354px, 626px" className="object-contain p-6 transition-transform duration-500 ease-out group-hover:scale-[1.015]" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[88px] bg-[linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.08)_24%,rgba(0,0,0,0.38)_62%,rgba(0,0,0,0.78)_100%)]" />
                <div className="absolute left-4 top-4 z-10 flex items-center gap-2" dir="ltr">
                  <button type="button" onClick={() => setFavorite(!favorite)} aria-label="افزودن به علاقه‌مندی‌ها" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#687783] shadow-sm backdrop-blur"><Heart size={15} fill={favorite ? "currentColor" : "none"} /></button>
                  <button type="button" onClick={() => setCompare((value) => !value)} aria-pressed={compare} aria-label="مقایسه محصول" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#687783] shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5"><Scale size={15} /></button>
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
            <div className="fixed inset-0 z-[500] flex items-center justify-center bg-[#111827]/80 p-4 animate-in fade-in duration-200" role="dialog" aria-modal="true" aria-label="گالری تصاویر محصول" onClick={() => setGalleryOpen(false)}>
              <div className="w-full max-w-[900px] rounded-[24px] bg-white p-5 shadow-2xl animate-in zoom-in-95 slide-in-from-bottom-2 duration-300" onClick={(event) => event.stopPropagation()}>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-[16px] font-bold text-[#263746]">تصاویر محصول</h2>
                  <button type="button" onClick={() => setGalleryOpen(false)} className="rounded-full bg-[#F1F4F6] px-3 py-2 text-[12px]">بستن</button>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {productImages.map((src, index) => (
                    <button key={index} type="button" onClick={() => { setActiveImage(index); setGalleryOpen(false); }} className="relative aspect-square overflow-hidden rounded-xl border border-[#E8EBEF] bg-white">
                      <Image src={assetPath(src)} alt={"تصویر محصول " + (index + 1)} fill sizes="(max-width: 640px) 45vw, 200px" className="object-contain p-3" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          {zoomOpen && (
            <div className="fixed inset-0 z-[510] flex items-center justify-center bg-[#111827]/90 p-5 animate-in fade-in duration-200" role="dialog" aria-modal="true" aria-label="بزرگ‌نمایی تصویر محصول" onClick={() => setZoomOpen(false)}>
              <button type="button" onClick={() => setZoomOpen(false)} className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 text-[12px] text-[#263746]">بستن</button>
              <div className="relative h-[80vh] w-full max-w-[1100px]" onClick={(event) => event.stopPropagation()}>
                <Image src={assetPath(productImages[activeImage])} alt="نمای بزرگ محصول" fill sizes="90vw" className="object-contain" />
              </div>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
