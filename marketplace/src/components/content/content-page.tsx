import Link from "next/link";
import { ArrowLeft, ChevronLeft } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";

export type ContentSection={title:string;body:string;items?:string[]};
export function ContentPage({title,eyebrow="راهنمای لودو",description,sections,updated="آخرین به‌روزرسانی: آذر ۱۴۰۵"}:{title:string;eyebrow?:string;description:string;sections:ContentSection[];updated?:string}){
 return <main dir="rtl" className="min-h-screen bg-white text-[#202833]">
  <SiteHeader/>
  <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 pt-5 sm:px-6 sm:pt-7 lg:px-8">
   <nav className="mb-6 flex items-center gap-2 text-[11px] text-[#929AA3]"><Link href="/" className="transition hover:text-[#1684C4]">خانه</Link><ChevronLeft size={13}/><span className="font-semibold text-[#303943]">{title}</span></nav>
   <header className="rounded-[24px] bg-[#F5F6F9] px-5 py-8 sm:px-8 sm:py-10">
    <span className="inline-flex rounded-full bg-[#E5F3FA] px-3 py-1.5 text-[10px] font-semibold text-[#1684C4]">{eyebrow}</span>
    <h1 className="mt-4 text-[23px] font-extrabold leading-[1.6] sm:text-[30px]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>{title}</h1>
    <p className="mt-2 max-w-[820px] text-[12px] leading-8 text-[#78848F] sm:text-[14px]">{description}</p>
   </header>
   <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_270px] lg:items-start">
    <div className="space-y-3">
     {sections.map((section,i)=><section key={section.title} className="rounded-[18px] border border-[#EDF0F3] bg-white p-5 transition duration-300 hover:border-[#DDEAF2] hover:shadow-[0_8px_24px_rgba(30,60,80,.04)] sm:p-6">
      <div className="flex items-start gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EDF7FC] text-[11px] font-bold text-[#1684C4]">{String(i+1).toLocaleString("fa-IR")}</span><div className="min-w-0 flex-1"><h2 className="text-[14px] font-bold sm:text-[16px]">{section.title}</h2><p className="mt-2 text-[11px] leading-[2.2] text-[#7C8791] sm:text-[13px]">{section.body}</p>{section.items&&<ul className="mt-3 space-y-2">{section.items.map(item=><li key={item} className="flex items-start gap-2 text-[11px] leading-6 text-[#687580] sm:text-[12px]"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1684C4]"/>{item}</li>)}</ul>}</div></div>
     </section>)}
    </div>
    <aside className="space-y-3 lg:sticky lg:top-24">
     <div className="rounded-[18px] bg-[#F5F6F9] p-5"><h2 className="text-[13px] font-bold">راهنمای سریع</h2><p className="mt-2 text-[11px] leading-6 text-[#7C8791]">برای دسترسی سریع به بخش‌های مهم فروشگاه از لینک‌های زیر استفاده کنید.</p><div className="mt-4 space-y-1">{[{label:"سوالات متداول",href:"/faq"},{label:"راهنمای خرید",href:"/guide"},{label:"تماس با ما",href:"/contact"},{label:"پیگیری سفارش",href:"/account/orders"}].map(x=><Link key={x.href} href={x.href} className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[11px] text-[#56636E] transition hover:bg-white hover:text-[#1684C4]">{x.label}<ArrowLeft size={13}/></Link>)}</div></div>
     <div className="rounded-[18px] border border-[#E8EEF2] p-5"><h3 className="text-[12px] font-bold">هنوز سوالی دارید؟</h3><p className="mt-2 text-[10px] leading-6 text-[#89939D]">از طریق صفحه تماس با ما، پیام خود را برای تیم پشتیبانی ارسال کنید.</p><Link href="/contact" className="mt-3 flex h-10 items-center justify-center gap-2 rounded-full bg-[#1684C4] text-[11px] font-semibold text-white transition hover:bg-[#0877B8]">ارتباط با پشتیبانی <ArrowLeft size={14}/></Link></div>
    </aside>
   </div>
   <p className="mt-5 text-[9px] text-[#A0A8B0]">{updated}</p>
  </div>
  <SiteFooter/>
 </main>;
}
