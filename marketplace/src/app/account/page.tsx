"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Bell, ChevronLeft, CircleUserRound, ClipboardList, Heart, House, LogOut, MapPin, Package, Search, ShoppingBag, UserRound, Wallet } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { assetPath } from "@/lib/asset-path";

const money = (value:number) => new Intl.NumberFormat("fa-IR").format(value);
const toman = (value:number) => `${money(value)} تومان`;

const orders = [
  { id:"۱۲۸۴۵۴",date:"۱۸ آذر",amount:128000000,status:"پرداخت شده",tone:"green" },
  { id:"۱۲۸۴۶۲",date:"۱۵ آذر",amount:87000000,status:"در انتظار پرداخت",tone:"amber" },
  { id:"۱۲۸۴۱۸",date:"۱۰ آذر",amount:44900000,status:"پرداخت شده",tone:"green" },
  { id:"۱۲۸۴۵۴",date:"۱۸ آذر",amount:128000000,status:"پرداخت شده",tone:"green" },
  { id:"۱۲۸۴۵۴",date:"۱۸ آذر",amount:128000000,status:"پرداخت شده",tone:"green" },
  { id:"۱۲۸۴۵۴",date:"۱۸ آذر",amount:128000000,status:"پرداخت شده",tone:"green" },
];

const favorites = [
  { id:1,title:"کنسول بازی سونی مدل PlayStation 5 Pro",price:200949000,image:"/images/home/amazing_product/ps5.png" },
  { id:2,title:"تلویزیون ال ای دی هوشمند دوو مدل ۵۵ اینچ",price:200949000,image:"/images/home/amazing_product/tv.png" },
  { id:3,title:"شارژر دیواری ۲۰ وات اپل مدل USB-C",price:200949000,image:"/images/home/amazing_product/charger.png" },
];

const menu = [
  {label:"داشبورد",href:"/account",icon:ClipboardList,active:true},
  {label:"سفارش‌ها",href:"/account/orders",icon:ShoppingBag},
  {label:"علاقه‌مندی‌ها",href:"/account/favorites",icon:Heart},
  {label:"آدرس‌ها",href:"/account/addresses",icon:MapPin},
  {label:"اطلاعات حساب",href:"/account/profile",icon:UserRound},
];

export default function AccountDashboardPage(){
  const [activePage,setActivePage]=useState("داشبورد");\n  const [mobileMenuOpen,setMobileMenuOpen]=useState(false);
  return <main dir="rtl" className="account-page min-h-screen bg-white text-[#252D35]">
    <SiteHeader/>
    <div className="mx-auto grid w-full max-w-[1440px] gap-3 px-3 py-4 sm:px-5 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-5 lg:px-7 lg:py-6">
      <div className="account-in relative flex items-center gap-3 rounded-[18px] bg-[#F5F6F9] p-3 lg:hidden">
        <button type="button" onClick={()=>setMobileMenuOpen(v=>!v)} aria-label="باز کردن منوی حساب" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#1684C4] text-white text-xl">☰</button><Link href="/" aria-label="خانه" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#4E5B65]"><House size={16}/></Link><button type="button" aria-label="اعلان‌ها" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#4E5B65]"><Bell size={16}/></button><div className="min-w-0 flex-1 text-left"><p className="text-[11px] font-extrabold">ارمیا</p><p className="mt-1 text-[8px] text-[#89939D]">شماره همراه: ۰۹۱۲۱۲۳۴۵۶۷</p></div><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#89939D]"><CircleUserRound size={28}/></div>
        {mobileMenuOpen&&<nav className="absolute inset-x-0 top-[calc(100%+8px)] z-30 grid grid-cols-2 gap-2 rounded-[15px] border border-[#E8EDF1] bg-white p-3 shadow-xl">{menu.map(item=><Link key={item.label} href={item.href} onClick={()=>{setActivePage(item.label);setMobileMenuOpen(false)}} className={`flex items-center gap-2 rounded-full px-3 py-3 text-[10px] font-semibold ${activePage===item.label?"bg-[#318CCB] text-white":"bg-[#F5F6F9] text-[#46525D]"}`}><item.icon size={14}/>{item.label}</Link>)}</nav>}
      </div>
      <section className="account-main min-w-0 space-y-3 text-[12px] sm:space-y-4">
        <div className="account-in rounded-[17px] bg-[#F5F6F9] px-4 py-4 sm:px-6 sm:py-5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0"><h1 className="text-[15px] font-extrabold sm:text-[18px]">سلام، عرفان عزیز!</h1><p className="mt-1.5 text-[10px] leading-6 text-[#89939D] sm:text-[11px]">به پنل کاربری خودتون خوش اومدی. از اینجا می‌تونی وضعیت خریدها و سفارش‌هات رو دنبال کنی.</p></div>
            <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#1684C4] sm:flex"><Bell size={17}/></div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {[{label:"کل سفارش‌ها",value:"۲۵",icon:ShoppingBag},{label:"در حال پردازش",value:"۲",icon:Package},{label:"تحویل‌شده",value:"۱۰",icon:ClipboardList},{label:"محصولات موردعلاقه",value:"۲۵",icon:Heart}].map((stat,i)=><div key={stat.label} style={{animationDelay:`${i*65}ms`}} className="account-in rounded-[15px] bg-[#F5F6F9] px-3 py-3 sm:px-4 sm:py-4"><div className="flex items-center justify-between gap-2"><span className="text-[10px] text-[#7D8993] sm:text-[11px]">{stat.label}</span><stat.icon size={14} className="text-[#1684C4]"/></div><strong className="mt-2 block text-[19px] font-extrabold sm:text-[22px]">{stat.value}</strong></div>)}
        </div>

        <section className="account-in rounded-[17px] bg-[#F5F6F9] p-3 sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2"><h2 className="text-[13px] font-extrabold sm:text-[15px]">آخرین سفارش‌ها</h2><Link href="/account/orders" className="text-[10px] font-semibold text-[#1684C4] transition hover:text-[#086FA9]">مشاهده همه سفارش‌ها</Link></div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[510px] text-right text-[9px] sm:text-[10px]">
              <thead><tr className="text-[#89939D]"><th className="px-2 py-3 font-medium">شماره سفارش</th><th className="px-2 py-3 font-medium">تاریخ</th><th className="px-2 py-3 font-medium">مبلغ</th><th className="px-2 py-3 font-medium">وضعیت</th></tr></thead>
              <tbody>{orders.map((order,i)=><tr key={i} className="border-t border-[#E8ECF0] transition-colors hover:bg-white/60"><td className="px-2 py-3.5 font-semibold">#{order.id}</td><td className="px-2 py-3.5 text-[#697680]">{order.date}</td><td className="px-2 py-3.5 text-[#46525D]">{toman(order.amount)}</td><td className="px-2 py-3.5"><span className={`inline-flex items-center gap-1 rounded-md border border-[#E7EBEF] bg-white px-2 py-1 text-[8px] ${order.tone==="green"?"text-[#4D9A73]":"text-[#C58B36]"}`}><span className={`h-1 w-1 rounded-full ${order.tone==="green"?"bg-[#43B77A]":"bg-[#E4A33B]"}`}/>{order.status}</span></td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <div className="grid gap-3 sm:grid-cols-2">
          <section className="account-in order-2 rounded-[17px] bg-[#F5F6F9] p-4 sm:order-none sm:p-4"><h2 className="mb-3 text-[13px] font-extrabold sm:text-[12px]">سفارش در حال ارسال</h2><div className="rounded-[14px] bg-white p-3"><div className="flex items-center gap-3"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F6F7F8]"><Image src={assetPath("/images/home/top-category/Refrigerator.png")} alt="یخچال فریزر سامسونگ RT32" width={48} height={48} className="h-full w-full object-contain p-1"/></div><div className="min-w-0 flex-1"><p className="line-clamp-1 text-[10px] font-bold">یخچال فریزر سامسونگ RT32</p><p className="mt-1 text-[8px] text-[#89939D]">شماره سفارش #۱۲۸۴۵۴ · فروشگاه خانه مدرن</p></div></div><div className="mt-3 flex items-center justify-between gap-2"><span className="rounded-md bg-[#EAF7F0] px-2 py-1 text-[9px] text-[#43966D]">پرداخت شده</span><Link href="/account/orders" className="text-[9px] font-semibold text-[#1684C4]">پیگیری سفارش</Link></div></div></section>
          <section className="account-in order-1 rounded-[17px] bg-[#F5F6F9] p-4 sm:order-none sm:p-4"><div className="mb-3 flex items-center justify-between"><h2 className="text-[13px] font-extrabold sm:text-[12px]">آدرس پیش‌فرض</h2><Link href="/account/addresses" className="text-[10px] font-semibold text-[#1684C4]">مدیریت آدرس‌ها</Link></div><div className="flex min-h-[104px] items-center gap-3 rounded-[14px] bg-white p-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2F5F7] text-[#687580]"><MapPin size={17}/></span><div className="min-w-0"><p className="text-[10px] font-semibold">ارسال به آدرس انتخاب‌شده</p><p className="mt-1.5 line-clamp-2 text-[9px] leading-5 text-[#89939D]">تهران، خیابان ولیعصر، پلاک ۱۲، واحد ۱</p></div></div></section>
        </div>

        <section className="account-in overflow-hidden rounded-[17px] bg-[#F5F6F9] p-3 sm:p-5">
          <div className="mb-3 flex items-center justify-between"><h2 className="text-[12px] font-extrabold sm:text-[14px]">علاقه‌مندی‌های من</h2><Link href="/account/favorites" className="text-[9px] font-semibold text-[#1684C4]">مشاهده همه</Link></div>
          <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:thin] sm:grid sm:grid-cols-3 sm:overflow-visible">
            {favorites.map((product,i)=><article key={product.id} style={{animationDelay:`${i*80}ms`}} className="account-product w-[88%] min-w-[88%] shrink-0 snap-start rounded-[14px] bg-white p-2.5 transition duration-200 hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(30,60,80,.07)] sm:w-auto sm:min-w-0 sm:shrink sm:p-3"><div className="relative flex h-[190px] items-center justify-center rounded-[11px] border border-[#F0F2F4] bg-white sm:h-[150px]"><Image src={assetPath(product.image)} alt={product.title} width={140} height={140} className="h-full w-full object-contain p-2"/><button type="button" aria-label="جستجوی محصول" className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#6D7983] shadow-sm"><Search size={13}/></button><span className="absolute right-2 top-2 rounded-full bg-[#EAF6FC] px-2 py-1 text-[8px] text-[#1684C4]">دیجی‌کالا پلاس</span></div><p className="mt-2 line-clamp-2 min-h-8 text-[10px] font-semibold leading-5">{product.title}</p><div className="mt-2 flex items-center justify-between gap-2"><span className="text-[9px] font-bold">{toman(product.price)}</span><button type="button" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1684C4] text-white transition hover:scale-105"><span className="text-[17px] leading-none">+</span></button></div></article>)}
          </div>
        </section>
      </section>

      <aside className="account-in order-first hidden min-w-0 flex-col rounded-[18px] bg-[#F5F6F9] p-3 lg:order-first lg:sticky lg:top-24 lg:flex lg:h-[calc(100vh-7rem)] lg:min-h-[560px] lg:p-4">
        <div className="mb-4 flex items-center gap-3 px-1 py-1"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#8A969F]"><CircleUserRound size={25}/></div><div className="min-w-0 flex-1"><p className="text-[11px] font-extrabold">ارمیا</p><p className="mt-1 text-[8px] text-[#89939D]">شماره همراه: ۰۹۱۲۱۲۳۴۵۶۷</p></div><div className="flex gap-2 text-[#65727D]"><House size={13}/><Bell size={13}/></div></div>
        <nav className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-col lg:overflow-visible">
          {menu.map(item=><Link key={item.label} href={item.href} onClick={()=>setActivePage(item.label)} className={`flex min-w-fit items-center gap-2 rounded-full px-3 py-2.5 text-[10px] font-semibold transition-all duration-200 lg:w-full lg:px-3.5 ${activePage===item.label?"bg-[#318CCB] text-white shadow-[0_5px_13px_rgba(49,140,203,.18)]":"bg-white text-[#46525D] hover:bg-[#EAF4FA] hover:text-[#1684C4]"}`}><item.icon size={14}/>{item.label}</Link>)}
        </nav>
        <div className="mt-3 hidden flex-1 lg:block"/>
        <button type="button" className="mt-3 hidden w-full items-center justify-between rounded-full bg-[#FBEAEC] px-3.5 py-3 text-[10px] font-semibold text-[#D16A70] transition hover:bg-[#F8DDE0] lg:flex"><span className="flex items-center gap-2"><LogOut size={14}/> خروج از حساب</span><ChevronLeft size={14}/></button>
      </aside>
    </div>
    <style>{`@keyframes accountRise{from{opacity:0;transform:translate3d(0,14px,0)}to{opacity:1;transform:translate3d(0,0,0)}}.account-in{animation:accountRise .55s cubic-bezier(.2,.75,.25,1) both}.account-product{animation:accountRise .6s cubic-bezier(.2,.75,.25,1) both}@media(prefers-reduced-motion:reduce){.account-page *{animation:none!important;transition:none!important}}`}</style>
    <SiteFooter/>
  </main>;
}
