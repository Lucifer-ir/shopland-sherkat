import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Star } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { assetPath } from "@/lib/asset-path";

const shops = [
  { id: 1, name: "دیجیتال پلاس", subtitle: "همراه تو در دنیای تکنولوژی", image: "/images/home/shops/1.jpg", rating: "۴.۵", count: 80 },
  { id: 2, name: "فروشگاه خانه مدرن", subtitle: "زیبایی و آرامش در خانه", image: "/images/home/shops/2.jpg", rating: "۴.۵", count: 150 },
  { id: 3, name: "مد استایل", subtitle: "انتخابی برای سلیقه خاص شما", image: "/images/home/shops/3.jpg", rating: "۴.۷", count: 64 },
  { id: 4, name: "رنگین کمان", subtitle: "دنیایی از رنگ و تنوع", image: "/images/home/shops/4.jpg", rating: "۴.۳", count: 38 },
  { id: 5, name: "لوازم و زندگی", subtitle: "هر آنچه برای زندگی بهتر نیاز دارید", image: "/images/home/shops/5.jpg", rating: "۴.۶", count: 45 },
];

export default function ShopsPage() {
  return <main className="min-h-screen bg-white" dir="rtl">
    <SiteHeader/>
    <div className="mx-auto max-w-[1580px] px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      <nav className="mb-6 flex items-center gap-2 text-[11px] text-[#929AA3]"><Link href="/">خانه</Link><span>/</span><span className="font-semibold text-[#303B46]">فروشگاه‌ها</span></nav>
      <div className="mb-6"><h1 className="text-[22px] font-bold text-[#202833]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>فروشگاه‌های معتبر</h1><p className="mt-2 text-[12px] text-[#89949E]">فروشگاه موردنظرت رو انتخاب کن و محصولاتش رو ببین.</p></div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {shops.map((shop)=><Link key={shop.id} href={`/shops/${shop.id}`} className="group overflow-hidden rounded-[22px] border border-[#EEF1F4] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(20,40,60,.10)]">
          <div className="relative h-[190px] overflow-hidden bg-[#F2F4F7]"><Image src={assetPath(shop.image)} alt={shop.name} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"/><span className="absolute right-3 top-3 rounded-lg bg-[#087F98] px-2.5 py-1.5 text-[9px] font-semibold text-white"><ShieldCheck size={12} className="ml-1 inline"/>فروشگاه معتبر</span></div>
          <div className="p-4"><h2 className="text-[16px] font-bold text-[#202833]">{shop.name}</h2><p className="mt-1 text-[11px] text-[#89949E]">{shop.subtitle}</p><div className="mt-4 flex items-center justify-between text-[11px] text-[#687681]"><span className="inline-flex items-center gap-1"><Star size={13} className="fill-[#E7B93B] text-[#E7B93B]"/>{shop.rating}</span><span>{shop.count.toLocaleString("fa-IR")} محصول</span><span className="inline-flex items-center gap-1 text-[#1684C4]">مشاهده فروشگاه <ArrowLeft size={13}/></span></div></div>
        </Link>)}
      </div>
    </div>
    <SiteFooter/>
  </main>;
}
