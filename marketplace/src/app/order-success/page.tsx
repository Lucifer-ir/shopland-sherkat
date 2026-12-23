"use client";

import Link from "next/link";
import { Check, ArrowLeft, ArrowRight, PackageCheck, ShoppingBag, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";

const money = (value: number) => new Intl.NumberFormat("fa-IR").format(value);
const toman = (value: number) => `${money(value)} تومان`;

export default function OrderSuccessPage() {
  const total = 305384110;
  return (
    <main dir="rtl" className="order-success min-h-screen bg-white text-[#252D35]">
      <SiteHeader />
      <div className="mx-auto flex min-h-[calc(100vh-180px)] w-full max-w-[1440px] items-center justify-center px-4 py-10 sm:px-6">
        <section className="success-card w-full max-w-[560px] overflow-hidden rounded-[24px] bg-[#F5F6F9] p-4 shadow-[0_12px_40px_rgba(27,48,67,.055)] sm:rounded-[28px] sm:p-7">
          <div className="flex flex-col items-center text-center">
            <span className="success-check flex h-14 w-14 items-center justify-center rounded-full bg-[#1684C4] text-white shadow-[0_7px_18px_rgba(22,132,196,.2)] sm:h-[62px] sm:w-[62px]"><Check size={30} strokeWidth={2.6}/></span>
            <h1 className="mt-4 text-[17px] font-extrabold tracking-tight text-[#202830] sm:text-[21px]">خرید شما با موفقیت انجام شد</h1>
            <p className="mt-2 text-[10px] leading-6 text-[#89939D] sm:text-[11px]">پرداخت شما تأیید شد و سفارشتان ثبت شد.</p>
          </div>

          <div id="order-summary" className="success-summary mt-5 rounded-[17px] bg-white px-4 py-3.5 sm:mt-6 sm:px-5 sm:py-4">
            <div className="mb-2 flex items-center gap-2 text-[11px] font-bold text-[#303A43] sm:text-[12px]"><PackageCheck size={16} className="text-[#1684C4]"/> خلاصه سفارش</div>
            <div className="flex items-center justify-between gap-3 border-b border-[#EDF0F3] py-3 text-[10px] sm:text-[11px]">
              <span className="text-[#89939D]">مبلغ پرداخت‌شده</span>
              <strong className="font-bold text-[#303A43]">{toman(total)}</strong>
            </div>
            <div className="flex items-center justify-between gap-3 pt-3 text-[10px] sm:text-[11px]">
              <span className="text-[#89939D]">محتوای سفارش</span>
              <strong className="font-semibold text-[#303A43]">۳ کالا در ۲ مرسوله</strong>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-3">
            <Link href="#order-summary" className="success-secondary flex h-11 items-center justify-center gap-2 rounded-full bg-white px-3 text-[10px] font-bold text-[#1684C4] transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:text-[11px]">مشاهده سفارش <ShoppingBag size={14}/></Link>
            <Link href="/" className="success-primary flex h-11 items-center justify-center gap-2 rounded-full bg-[#1684C4] px-3 text-[10px] font-bold text-white shadow-[0_5px_14px_rgba(22,132,196,.16)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#0877B8] sm:text-[11px]">بازگشت به فروشگاه <ArrowLeft size={14}/></Link>
          </div>
          <div className="mt-4 flex items-center justify-center gap-1.5 text-[9px] text-[#9AA3AB]"><ShieldCheck size={13}/> اطلاعات سفارش شما با موفقیت ثبت شد</div>
        </section>
      </div>
      <style>{`@keyframes successPop{0%{opacity:0;transform:translateY(18px) scale(.98)}100%{opacity:1;transform:translateY(0) scale(1)}}@keyframes successCheck{0%{opacity:0;transform:scale(.55)}70%{transform:scale(1.08)}100%{opacity:1;transform:scale(1)}}.success-card{animation:successPop .65s cubic-bezier(.2,.75,.25,1) both}.success-check{animation:successCheck .55s .18s cubic-bezier(.2,.8,.25,1) both}.success-summary{animation:successPop .55s .25s both}.success-primary,.success-secondary{animation:successPop .5s .35s both}@media(prefers-reduced-motion:reduce){.order-success *{animation:none!important;transition:none!important}}`}</style>
      <SiteFooter/>
    </main>
  );
}
