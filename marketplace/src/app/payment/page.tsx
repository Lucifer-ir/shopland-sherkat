"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BadgeCheck, Banknote, Check, ChevronLeft, CreditCard, MapPin, ShieldCheck, ShoppingBag, Wallet } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { assetPath } from "@/lib/asset-path";

const money = (value: number) => new Intl.NumberFormat("fa-IR").format(value);
const toman = (value: number) => `${money(value)} تومان`;

const products = [
  { id: 1, title: "یخچال فریزر سامسونگ RT62", image: "/images/home/top-category/Refrigerator.png", price: 78500000 },
  { id: 2, title: "یخچال فریزر سامسونگ RT62", image: "/images/home/top-category/Refrigerator.png", price: 78500000 },
  { id: 3, title: "یخچال فریزر سامسونگ RT62", image: "/images/home/top-category/Refrigerator.png", price: 78500000 },
];

type PaymentMethod = "gateway" | "credit";

export default function PaymentPage() {
  const [method, setMethod] = useState<PaymentMethod>("gateway");
  const subtotal = products.reduce((sum, product) => sum + product.price, 0);
  const shipping = 1650000;
  const insurance = 5094110;
  const discount = 167910000;
  const payable = subtotal + shipping + insurance - discount;

  return (
    <main dir="rtl" className="min-h-screen bg-white text-[#252D35]">
      <SiteHeader />
      <div className="mx-auto w-full max-w-[1440px] px-3 pb-12 pt-5 sm:px-5 sm:pt-8 lg:px-8">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[11px] text-[#8A949D] sm:text-xs">
            <Link href="/checkout" className="inline-flex items-center gap-1 transition hover:text-[#1684C4]"><ArrowRight size={14}/> بازگشت</Link>
            <span className="text-[#D5DCE1]">/</span>
            <span className="font-semibold text-[#35414B]">روش پرداخت را انتخاب کنید</span>
          </div>
          <div className="hidden items-center gap-2 text-[10px] text-[#89939D] sm:flex"><ShieldCheck size={15} className="text-[#1684C4]"/> پرداخت امن و محافظت‌شده</div>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-6">
          <section className="min-w-0 space-y-5">
            <div className="space-y-3">
              <h1 className="text-[13px] font-bold sm:text-[15px]">روش پرداخت را انتخاب کنید</h1>
              <button type="button" onClick={() => setMethod("gateway")} className={`group flex w-full items-center gap-3 rounded-[18px] border p-3.5 text-right transition-all duration-200 sm:gap-4 sm:px-5 sm:py-4 ${method === "gateway" ? "border-[#1684C4] bg-[#F3F9FD] shadow-[0_5px_18px_rgba(22,132,196,.07)]" : "border-transparent bg-[#F6F7F9] hover:border-[#D9E7EF]"}`}>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] transition-colors sm:h-12 sm:w-12 ${method === "gateway" ? "bg-white text-[#1684C4]" : "bg-white text-[#65727D]"}`}><CreditCard size={21}/></span>
                <span className="min-w-0 flex-1"><span className="flex items-center gap-2 text-[11px] font-bold sm:text-[13px]">پرداخت اینترنتی از درگاه بانکی</span><span className="mt-1 block text-[9px] leading-5 text-[#89939D] sm:text-[10px]">پرداخت آنلاین از طریق درگاه امن بانکی</span></span>
                <span className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border ${method === "gateway" ? "border-[#1684C4] bg-[#1684C4] text-white" : "border-[#CCD4DA] bg-white text-transparent"}`}><Check size={12}/></span>
              </button>
              <button type="button" onClick={() => setMethod("credit")} className={`group flex w-full items-center gap-3 rounded-[18px] border p-3.5 text-right transition-all duration-200 sm:gap-4 sm:px-5 sm:py-4 ${method === "credit" ? "border-[#1684C4] bg-[#F3F9FD] shadow-[0_5px_18px_rgba(22,132,196,.07)]" : "border-transparent bg-[#F6F7F9] hover:border-[#D9E7EF]"}`}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-white text-[#1684C4] sm:h-12 sm:w-12"><Wallet size={21}/></span>
                <span className="min-w-0 flex-1"><span className="flex items-center gap-2 text-[11px] font-bold sm:text-[13px]">پرداخت اقساطی و اعتباری</span><span className="mt-1 block text-[9px] leading-5 text-[#89939D] sm:text-[10px]">پرداخت با اعتبار خرید و امکان بازپرداخت اقساطی</span></span>
                <span className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border ${method === "credit" ? "border-[#1684C4] bg-[#1684C4] text-white" : "border-[#CCD4DA] bg-white text-transparent"}`}><Check size={12}/></span>
              </button>
              {method === "credit" && <div className="flex items-center gap-3 rounded-[14px] border border-[#E8EDF1] bg-white p-3.5 text-[10px] text-[#78848E] animate-[paymentFade_.22s_ease-out]"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#087FC4] text-[10px] font-black leading-3 text-white">Shoppy<br/>Pay</span><span className="flex-1">برای ادامه، شرایط اعتبارسنجی و اقساط در درگاه ارائه‌دهنده نمایش داده می‌شود.</span><BadgeCheck size={17} className="text-[#1684C4]"/></div>}
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2"><h2 className="text-[13px] font-bold sm:text-[15px]">سفارش شما در یک نگاه</h2><span className="text-[9px] text-[#929CA5] sm:text-[10px]">{money(products.length)} محصول</span></div>
              <div className="flex items-center gap-3 rounded-[16px] border border-[#EDF0F3] bg-white p-3 sm:p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F1F5F7] text-[#596671]"><MapPin size={18}/></span>
                <div className="min-w-0 flex-1"><p className="text-[10px] font-semibold sm:text-[11px]">ارسال به آدرس انتخاب‌شده</p><p className="mt-1 truncate text-[9px] text-[#89939D] sm:text-[10px]">تهران، خیابان ولیعصر، پلاک ۱۲، واحد ۱</p></div>
                <Link href="/checkout" className="shrink-0 text-[9px] font-semibold text-[#1684C4] transition hover:text-[#086FA9]">ویرایش</Link>
              </div>

              <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:thin] sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0">
                {products.map((product) => <article key={product.id} className="w-[142px] min-w-[142px] shrink-0 snap-start rounded-[15px] border border-[#EDF0F3] bg-white p-2.5 transition duration-200 hover:-translate-y-0.5 hover:border-[#D6E6EF] hover:shadow-[0_6px_18px_rgba(30,60,80,.06)] sm:w-auto sm:min-w-0 sm:shrink sm:p-3">
                  <div className="flex h-[104px] items-center justify-center rounded-[11px] bg-[#F8F9FA] sm:h-[126px]"><Image src={assetPath(product.image)} alt={product.title} width={120} height={120} className="h-full w-full object-contain p-2"/></div>
                  <p className="mt-2 line-clamp-2 min-h-8 text-[9px] font-semibold leading-4 sm:text-[10px]">{product.title}</p>
                  <p className="mt-1 text-[9px] font-bold sm:text-[10px]">{toman(product.price)}</p>
                </article>)}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EDF0F3] pt-3 text-[9px] text-[#89939D] sm:text-[10px]"><span>زمان تقریبی تحویل: <strong className="text-[#46525D]">جمعه ۱۲ دی تا شنبه ۱۳ دی</strong></span><span>هزینه ارسال: <strong className="text-[#46525D]">{toman(shipping)}</strong></span></div>
            </div>
          </section>

          <aside className="rounded-[20px] bg-[#F5F6F8] p-4 sm:p-5 lg:sticky lg:top-24">
            <h2 className="mb-4 text-[12px] font-bold sm:text-[13px]">خلاصه پرداخت</h2>
            <div className="space-y-3 text-[10px] sm:text-[11px]">
              <div className="flex items-center justify-between gap-2"><span className="text-[#687580]">قیمت محصولات</span><strong>{toman(subtotal)}</strong></div>
              <div className="flex items-center justify-between gap-2"><span className="text-[#687580]">هزینه بیمه مرسوله‌ها</span><strong>{toman(insurance)}</strong></div>
              <div className="flex items-center justify-between gap-2"><span className="text-[#D44E4E]">تخفیف محصولات</span><strong className="text-[#D44E4E]">− {toman(discount)}</strong></div>
              <div className="flex items-center justify-between gap-2"><span className="text-[#687580]">هزینه ارسال</span><strong>{toman(shipping)}</strong></div>
              <div className="border-t border-[#E0E5E9] pt-4"><div className="flex items-center justify-between gap-2 text-[11px] font-bold sm:text-[12px]"><span>مبلغ قابل پرداخت</span><span className="text-[#1684C4]">{toman(payable)}</span></div></div>
            </div>
            <button type="button" onClick={() => window.alert(method === "gateway" ? "درگاه پرداخت هنوز به سرویس بانکی متصل نشده است." : "درگاه پرداخت اعتباری هنوز متصل نشده است.")} className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1684C4] px-4 text-[10px] font-bold text-white shadow-[0_5px_14px_rgba(22,132,196,.16)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#0877B8] active:translate-y-0 sm:text-[11px]">ادامه فرایند خرید <ArrowLeft size={15}/></button>
            <div className="mt-4 flex items-center justify-center gap-2 border-t border-[#E0E5E9] pt-3 text-[9px] text-[#89939D]"><ShieldCheck size={14} className="text-[#1684C4]"/> اطلاعات پرداخت شما محفوظ می‌ماند</div>
          </aside>
        </div>
      </div>
      <style>{`@keyframes paymentFade{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:translateY(0)}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;animation-duration:.01ms!important;transition-duration:.01ms!important}}`}</style>
      <SiteFooter/>
    </main>
  );
}
