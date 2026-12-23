"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MessageCircle, ShieldCheck, Star, Store, Truck } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { ProductCard, products } from "@/components/home/amazing-products";
import { assetPath } from "@/lib/asset-path";

export const shopDirectory = [
  { id: 1, name: "دیجیتال پلاس", english: "Digital Plus", subtitle: "همراه تو در دنیای تکنولوژی", image: "/images/home/shops/1.jpg", products: 80, rating: "۴.۵", sales: "+۶۰۰", city: "تهران", verified: true, member: "۵ سال عضویت", description: "مجموعه‌ای از بهترین محصولات دیجیتال، لوازم هوشمند و گجت‌های روز دنیا با ضمانت اصالت و ارسال سریع." },
  { id: 2, name: "فروشگاه خانه مدرن", english: "Modern Home", subtitle: "زیبایی و آرامش در خانه", image: "/images/home/shops/2.jpg", products: 150, rating: "۴.۵", sales: "+۴۰۰", city: "تهران", verified: true, member: "۵ سال عضویت", description: "مجموعه‌ای از بهترین لوازم خانگی و آشپزخانه برای ساختن خانه‌ای راحت‌تر و زیباتر." },
  { id: 3, name: "مد استایل", english: "Mode Style", subtitle: "انتخابی برای سلیقه خاص شما", image: "/images/home/shops/3.jpg", products: 64, rating: "۴.۷", sales: "+۳۲۰", city: "تهران", verified: false, member: "۳ سال عضویت", description: "انتخابی متنوع از محصولات و کالاهای منتخب با توجه به سلیقه و سبک زندگی شما." },
  { id: 4, name: "رنگین کمان", english: "Rainbow", subtitle: "دنیایی از رنگ و تنوع", image: "/images/home/shops/4.jpg", products: 38, rating: "۴.۳", sales: "+۲۱۰", city: "کرج", verified: false, member: "۲ سال عضویت", description: "دنیایی از محصولات متنوع برای انتخابی ساده و لذت‌بخش." },
  { id: 5, name: "لوازم و زندگی", english: "Living & Life", subtitle: "هر آنچه برای زندگی بهتر نیاز دارید", image: "/images/home/shops/5.jpg", products: 45, rating: "۴.۶", sales: "+۲۸۰", city: "اصفهان", verified: true, member: "۴ سال عضویت", description: "محصولات کاربردی و منتخب برای خانه و زندگی روزمره." },
] as const;

export function ShopStorefront({ slug }: { slug: string }) {
  const shop = shopDirectory.find((item) => String(item.id) === slug);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const shopProducts = useMemo(() => {
    const ids: Record<number, string[]> = {
      1: ["tv", "laptop", "ps5", "adapter"],
      2: ["tv", "adapter", "ps5"],
      3: ["laptop", "tv", "adapter"],
      4: ["adapter", "tv", "laptop"],
      5: ["tv", "ps5", "adapter"],
    };
    const selected = ids[Number(slug)] ?? [];
    return products.filter((product) => selected.includes(product.id));
  }, [slug]);

  if (!shop) {
    return <main className="min-h-screen bg-white"><SiteHeader/><div className="mx-auto max-w-[900px] px-4 py-24 text-center"><h1 className="text-xl font-bold text-[#202833]">فروشگاه پیدا نشد</h1><Link href="/shops" className="mt-5 inline-flex items-center gap-2 text-sm text-[#1684C4]">مشاهده فروشگاه‌ها <ArrowLeft size={16}/></Link></div><SiteFooter/></main>;
  }

  return (
    <main className="min-h-screen bg-white" dir="rtl">
      <SiteHeader/>
      <div className="mx-auto w-full max-w-[1580px] px-4 pb-16 pt-5 sm:px-6 lg:px-8 lg:pt-7">
        <nav aria-label="مسیر صفحه" className="mb-5 flex items-center gap-2 text-[11px] text-[#929AA3]">
          <Link href="/" className="transition-colors hover:text-[#1684C4]">خانه</Link><span>/</span><Link href="/shops" className="transition-colors hover:text-[#1684C4]">فروشگاه‌ها</Link><span>/</span><span className="font-semibold text-[#303B46]">{shop.name}</span>
        </nav>

        <section className="relative isolate h-[430px] overflow-hidden rounded-[24px] bg-[#E9EDF2] sm:h-[470px] lg:h-[505px]">
          <Image src={assetPath(shop.image)} alt={shop.name} fill priority sizes="100vw" className="object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/10"/>
          {shop.verified && <div className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-lg bg-[#087F98] px-3 py-2 text-[10px] font-semibold text-white shadow-sm sm:right-6 sm:top-6"><ShieldCheck size={14}/>ضمانت از طرف فروشگاه</div>}

          <div className="absolute inset-x-0 bottom-0 z-10 p-2 sm:p-3 lg:px-4 lg:pb-4">
            <div className="relative min-h-[225px] rounded-[20px] bg-white px-5 py-5 shadow-[0_8px_35px_rgba(20,35,50,.10)] sm:min-h-[225px] sm:px-7 sm:py-6 lg:px-8 lg:py-7">
              <span className="absolute left-5 top-5 inline-flex items-center gap-1 rounded-lg bg-[#4F7E2B] px-3 py-1.5 text-[10px] font-semibold text-white sm:left-7 sm:top-6"><ShieldCheck size={12}/>{shop.member}</span>
              <div className="text-right">
                <h1 className="pr-0 text-[18px] font-bold leading-tight text-[#202833] sm:text-[22px]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>{shop.name} <span className="font-semibold text-[#202833]">| {shop.english}</span></h1>
                <p className="mt-1 text-[11px] text-[#737E88]">{shop.city}</p>
                <p className="mt-5 max-w-[760px] text-[11px] leading-7 text-[#858D95] sm:text-[13px]">{shop.description}</p>
              </div>

              <div className="absolute bottom-5 left-5 sm:bottom-6 sm:left-7">
                <Link href="#shop-products" className="inline-flex items-center gap-2 rounded-full bg-[#F4F6F8] px-4 py-2.5 text-[11px] font-semibold text-[#303B46] transition-colors duration-300 hover:bg-[#E9F2F8]"><MessageCircle size={15}/>گفت و گو با فروشگاه</Link>
              </div>

              <div className="absolute bottom-5 right-5 grid w-[min(100%-10rem,372px)] grid-cols-3 gap-3 sm:bottom-6 sm:right-7 sm:w-[372px] sm:gap-4">
                <div className="flex min-h-[80px] flex-col items-center justify-center rounded-[22px] bg-[#F5F7FA] px-2 py-3 text-center"><div className="flex items-center gap-1"><Star size={13} className="fill-[#E7B93B] text-[#E7B93B]"/><strong className="text-[13px] text-[#303B46]">{shop.rating}</strong></div><span className="mt-2 text-[9px] text-[#929AA3]">امتیاز فروشگاه</span></div>
                <div className="flex min-h-[80px] flex-col items-center justify-center rounded-[22px] bg-[#F5F7FA] px-2 py-3 text-center"><strong className="text-[13px] text-[#303B46]">{shop.sales}</strong><span className="mt-2 text-[9px] text-[#929AA3]">فروش</span></div>
                <div className="flex min-h-[80px] flex-col items-center justify-center rounded-[22px] bg-[#F5F7FA] px-2 py-3 text-center"><strong className="text-[13px] text-[#303B46]">{shop.products.toLocaleString("fa-IR")}</strong><span className="mt-2 text-[9px] text-[#929AA3]">محصول</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="shop-products" className="scroll-mt-28 pt-10 sm:pt-12">
          <div className="mb-5 flex items-end justify-between gap-3">
            <div><h2 className="text-[20px] font-bold text-[#202833]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>محصولات فروشگاه</h2><p className="mt-1 text-[11px] text-[#89949E]">محصولات منتخب {shop.name}</p></div>
            <span className="text-[11px] text-[#89949E]">{shopProducts.length.toLocaleString("fa-IR")} محصول</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {shopProducts.map((product) => <div key={product.id} className="min-w-0"><ProductCard product={product} isFavorite={favoriteIds.includes(product.id)} onToggleFavorite={()=>setFavoriteIds((current)=>current.includes(product.id)?current.filter((id)=>id!==product.id):[...current,product.id])} onQuickView={()=>{}} /></div>)}
          </div>
        </section>
      </div>
      <SiteFooter/>
    </main>
  );
}
