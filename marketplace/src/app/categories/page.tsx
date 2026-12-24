import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { assetPath } from "@/lib/asset-path";
const categories=[
{id:"mobile",title:"موبایل و دیجیتال",desc:"موبایل، لوازم جانبی و محصولات دیجیتال",image:"/images/home/category/موبایل.png",href:"/categories/mobile"},
{id:"beauty",title:"زیبایی و سلامت",desc:"محصولات مراقبت، زیبایی و سلامت",image:"/images/home/category/آرایشی.png",href:"/categories/beauty"},
{id:"fashion",title:"مد و پوشاک",desc:"پوشاک، کیف، کفش و اکسسوری",image:"/images/home/category/مد-و-پوشاک.png",href:"/categories/fashion"},
{id:"home",title:"خانه و آشپزخانه",desc:"لوازم خانه، آشپزخانه و دکوراسیون",image:"/images/home/category/ماشین-لباسشویی.png",href:"/categories/home"},
{id:"supermarket",title:"سوپرمارکت",desc:"کالاهای مصرفی و خرید روزمره",image:"/images/home/category/سوپر مارکت.png",href:"/categories/supermarket"},
{id:"stationery",title:"کتاب و لوازم تحریر",desc:"کتاب، نوشت‌افزار و ابزار خلاقیت",image:"/images/home/category/لوازم-التحریر.png",href:"/categories/stationery"},
{id:"automotive",title:"خودرو و ابزار",desc:"لوازم خودرو و ابزارهای کاربردی",image:"/images/home/category/خودرو.png",href:"/categories/automotive"},
{id:"sports-travel",title:"ورزش و سفر",desc:"تجهیزات ورزشی و لوازم سفر",image:"/images/home/category/ساک-دستی.png",href:"/categories/sports-travel"}
];
export default function CategoriesPage(){return <main dir="rtl" className="min-h-screen bg-white text-[#202833]"><SiteHeader/><div className="mx-auto max-w-[1440px] px-4 pb-16 pt-6 sm:px-6 lg:px-8"><nav className="mb-6 flex items-center gap-2 text-[11px] text-[#929AA3]"><Link href="/">خانه</Link><span>/</span><span className="font-semibold text-[#303943]">دسته‌بندی محصولات</span></nav><header className="rounded-[24px] bg-[#F5F6F9] px-5 py-8 sm:px-8 sm:py-10"><span className="rounded-full bg-[#E5F3FA] px-3 py-1.5 text-[10px] font-semibold text-[#1684C4]">دنیای انتخاب</span><h1 className="mt-4 text-[24px] font-extrabold sm:text-[30px]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>دسته‌بندی محصولات</h1><p className="mt-2 text-[12px] leading-7 text-[#78848F] sm:text-[14px]">محصولات موردنظرت را از میان دسته‌بندی‌های متنوع پیدا کن.</p></header><div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{categories.map((x,i)=><Link key={x.id} href={x.href} className="group rounded-[18px] bg-[#F5F6F9] p-3 transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_26px_rgba(30,60,80,.08)] sm:p-4"><div className="relative flex h-[130px] items-center justify-center rounded-[13px] bg-white sm:h-[165px]"><Image src={assetPath(x.image)} alt={x.title} fill sizes="(max-width:640px) 45vw, 22vw" className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"/></div><h2 className="mt-3 text-[12px] font-bold sm:text-[14px]">{x.title}</h2><p className="mt-1 min-h-10 text-[10px] leading-5 text-[#89939D] sm:text-[11px]">{x.desc}</p><span className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-[#1684C4]">مشاهده دسته‌بندی <ArrowLeft size={12}/></span></Link>)}</div></div><SiteFooter/></main>}
