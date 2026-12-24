"use client";

import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";
import { Bell, ChevronLeft, ClipboardList, Heart, House, LogOut, MapPin, ShoppingBag, UserRound, Menu } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";

const items=[
  {label:"داشبورد",href:"/account",icon:ClipboardList},
  {label:"سفارش‌ها",href:"/account/orders",icon:ShoppingBag},
  {label:"علاقه‌مندی‌ها",href:"/account/favorites",icon:Heart},
  {label:"آدرس‌ها",href:"/account/addresses",icon:MapPin},
  {label:"اطلاعات حساب",href:"/account/profile",icon:UserRound},
];

export function AccountLayout({active,title,description,children}:{active:string;title:string;description?:string;children:ReactNode}){
 const [mobileMenuOpen,setMobileMenuOpen]=useState(false);
 return <main dir="rtl" className="min-h-screen bg-white text-[#252D35]">
  <SiteHeader/>
  <div className="relative mx-auto mt-3 flex w-[calc(100%-24px)] items-center gap-3 rounded-[18px] bg-[#F5F6F9] p-3 lg:hidden">
   <button type="button" onClick={()=>setMobileMenuOpen(v=>!v)} aria-label="باز کردن منوی حساب" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#1684C4] text-white"><Menu size={19}/></button><Link href="/" aria-label="خانه" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#4E5B65]"><House size={16}/></Link><button type="button" aria-label="اعلان‌ها" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#4E5B65]"><Bell size={16}/></button><div className="min-w-0 flex-1 text-left"><p className="text-[11px] font-extrabold">ارمیا</p><p className="mt-1 text-[8px] text-[#89939D]">شماره همراه: ۰۹۱۲۱۲۳۴۵۶۷</p></div><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#89939D]"><UserRound size={25}/></div>
   {mobileMenuOpen&&<nav className="absolute inset-x-0 top-[calc(100%+8px)] z-30 grid grid-cols-2 gap-2 rounded-[15px] border border-[#E8EDF1] bg-white p-3 shadow-xl">{items.map(item=><Link key={item.href} href={item.href} onClick={()=>setMobileMenuOpen(false)} className={`flex items-center gap-2 rounded-full px-3 py-3 text-[10px] font-semibold ${active===item.label?"bg-[#318CCB] text-white":"bg-[#F5F6F9] text-[#46525D]"}`}><item.icon size={14}/>{item.label}</Link>)}</nav>}
  </div>
  <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-3 px-3 py-4 sm:px-5 lg:grid-cols-[250px_minmax(0,1fr)] lg:items-start lg:gap-5 lg:px-7 lg:py-6">
   <aside className="order-first hidden min-w-0 flex-col rounded-[18px] bg-[#F5F6F9] p-3 lg:sticky lg:top-24 lg:flex lg:h-[calc(100vh-7rem)] lg:min-h-[560px] lg:p-4">
    <div className="mb-4 flex items-center gap-3 px-1 py-1"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#8A969F]"><UserRound size={23}/></div><div className="min-w-0 flex-1"><p className="text-[12px] font-extrabold">عرفان</p><p className="mt-1 text-[9px] text-[#89939D]">شماره همراه: ۰۹۱۲۱۲۳۴۵۶۷</p></div><div className="flex gap-2 text-[#65727D]"><House size={14}/><Bell size={14}/></div></div>
    <nav className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-col lg:overflow-visible">
     {items.map(item=><Link key={item.href} href={item.href} className={`flex min-w-fit items-center gap-2.5 rounded-full px-3.5 py-3 text-[10px] font-semibold transition-all duration-200 lg:w-full ${active===item.label?"bg-[#318CCB] text-white shadow-[0_5px_13px_rgba(49,140,203,.18)]":"bg-white text-[#46525D] hover:bg-[#EAF4FA] hover:text-[#1684C4]"}`}><item.icon size={15}/>{item.label}</Link>)}
    </nav>
    <div className="mt-3 hidden flex-1 lg:block"/>
    <button type="button" className="mt-3 hidden w-full items-center justify-between rounded-full bg-[#FBEAEC] px-3.5 py-3 text-[10px] font-semibold text-[#D16A70] transition hover:bg-[#F8DDE0] lg:flex"><span className="flex items-center gap-2"><LogOut size={14}/> خروج از حساب</span><ChevronLeft size={14}/></button>
   </aside>
   <section className="account-subpage min-w-0 space-y-4">
    <header className="rounded-[17px] bg-[#F5F6F9] px-4 py-4 sm:px-6 sm:py-5"><h1 className="text-[15px] font-extrabold sm:text-[18px]">{title}</h1>{description&&<p className="mt-1.5 text-[10px] leading-6 text-[#89939D] sm:text-[11px]">{description}</p>}</header>
    {children}
   </section>
  </div>
  <style>{`@keyframes accountPageIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}.account-subpage>*{animation:accountPageIn .48s cubic-bezier(.2,.75,.25,1) both}.account-subpage>*:nth-child(2){animation-delay:70ms}.account-subpage>*:nth-child(3){animation-delay:130ms}@media(prefers-reduced-motion:reduce){.account-subpage *{animation:none!important;transition:none!important}}`}</style>
  <SiteFooter/>
 </main>;
}
