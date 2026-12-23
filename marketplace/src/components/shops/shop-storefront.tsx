"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MessageCircle, ShieldCheck, Star, Store, Truck, ThumbsUp, ThumbsDown, Share2, Copy, Check } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { ProductCard, products } from "@/components/home/amazing-products";
import { assetPath } from "@/lib/asset-path";
import { CategoryArchive } from "@/components/category/category-archive";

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
  const [activeTab, setActiveTab] = useState<"showcase" | "products">("showcase");
  const [shareCopied, setShareCopied] = useState(false);
  const [reviewVotes, setReviewVotes] = useState<Record<number, "up" | "down" | null>>({});
  const productsCarouselRef = useRef<HTMLDivElement>(null);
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

        <section className="relative isolate h-[584px] overflow-hidden rounded-[24px] bg-[#E9EDF2] sm:h-[470px] lg:h-[505px]">
          <Image src={assetPath(shop.image)} alt={shop.name} fill priority sizes="(max-width: 640px) 100vw, 100vw" className="object-cover object-center"/>
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/10"/>
          {shop.verified && <div className="absolute right-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-lg bg-[#087F98] px-3 py-2 text-[10px] font-semibold text-white shadow-sm transition-transform duration-300 hover:-translate-y-0.5 sm:right-6 sm:top-6"><Image src={assetPath("/images/icons/Content.svg")} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain"/>ضمانت از طرف فروشگاه</div>}

          {/* Mobile storefront information card */}
          <div className="absolute inset-x-3 bottom-3 z-10 rounded-[22px] bg-white px-5 pb-5 pt-6 shadow-[0_8px_35px_rgba(20,35,50,.10)] sm:hidden">
            <div className="text-right">
              <h1 className="text-[19px] font-bold leading-[1.5] text-[#202833]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>{shop.name} <span className="font-semibold text-[#202833]">| {shop.english}</span></h1>
              <p className="mt-0.5 text-[12px] text-[#737E88]">{shop.city}</p>
              <div className="mt-4 flex justify-start">
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#4F7E2B] px-3 py-1.5 text-[10px] font-semibold text-white"><ShieldCheck size={12}/>{shop.member}</span>
              </div>
            </div>
            <p className="mt-4 text-center text-[12px] leading-[1.8] text-[#858D95]">{shop.description}</p>
            <div className="mt-5 grid grid-cols-3 gap-2">
              <div className="flex min-h-[72px] flex-col items-center justify-center rounded-[20px] bg-[#F5F7FA] px-1.5 py-3 text-center"><div className="flex items-center gap-1"><Star size={13} className="fill-[#E7B93B] text-[#E7B93B]"/><strong className="text-[13px] text-[#303B46]">{shop.rating}</strong></div><span className="mt-2 text-[10px] text-[#929AA3]">امتیاز فروشگاه</span></div>
              <div className="flex min-h-[72px] flex-col items-center justify-center rounded-[20px] bg-[#F5F7FA] px-1.5 py-3 text-center"><strong className="text-[13px] text-[#303B46]">{shop.sales}</strong><span className="mt-2 text-[10px] text-[#929AA3]">فروش</span></div>
              <div className="flex min-h-[72px] flex-col items-center justify-center rounded-[20px] bg-[#F5F7FA] px-1.5 py-3 text-center"><strong className="text-[13px] text-[#303B46]">{shop.products.toLocaleString("fa-IR")}</strong><span className="mt-2 text-[10px] text-[#929AA3]">محصول</span></div>
            </div>
            <Link href="#shop-products" className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#F4F6F8] text-[12px] font-semibold text-[#303B46] transition-colors duration-300 hover:bg-[#E9F2F8]"><MessageCircle size={16}/>گفت و گو با فروشگاه</Link>
          </div>

          {/* Desktop storefront information card — preserved */}
          <div className="absolute inset-x-0 bottom-0 z-10 hidden p-2 sm:block sm:p-3 lg:px-4 lg:pb-4">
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

        <div className="mb-5 mt-8 flex items-center justify-between gap-3 sm:mt-6" dir="rtl">
          <nav className="inline-flex items-center gap-1 rounded-full bg-[#F4F6F8] p-1 text-[11px]">
            <button type="button" onClick={()=>setActiveTab("showcase")} aria-pressed={activeTab==="showcase"} className={`rounded-full px-4 py-2 transition-all duration-300 ease-out ${activeTab==="showcase"?"bg-white font-semibold text-[#1684C4] shadow-sm":"text-[#687681] hover:bg-white hover:text-[#1684C4]"}`}>ویترین</button>
            <button type="button" onClick={()=>setActiveTab("products")} aria-pressed={activeTab==="products"} className={`rounded-full px-4 py-2 transition-all duration-300 ease-out ${activeTab==="products"?"bg-white font-semibold text-[#1684C4] shadow-sm":"text-[#687681] hover:bg-white hover:text-[#1684C4]"}`}>محصولات</button>
          </nav>
          <button type="button" aria-label="اشتراک‌گذاری فروشگاه" onClick={async()=>{const url=window.location.href;if(typeof navigator!=="undefined"&&navigator.share){try{await navigator.share({title:shop.name,url});}catch{return;}}else if(navigator.clipboard){try{await navigator.clipboard.writeText(url);setShareCopied(true);window.setTimeout(()=>setShareCopied(false),1800);}catch{}}}} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F6F8] text-[#89949E] transition-colors hover:bg-[#EAF4FA] hover:text-[#1684C4]" title="اشتراک‌گذاری فروشگاه">{shareCopied?<Check size={15}/>:<Share2 size={15}/>}</button>
        </div>
        {activeTab === "showcase" && <section key="showcase-panel" id="shop-reviews" className="scroll-mt-28 rounded-[22px] bg-[#F4F6FA] p-4 sm:p-5 lg:p-6" dir="rtl">
          <div className="mb-5 text-right">
            <h2 className="text-[18px] font-bold leading-none text-[#202833] sm:text-[20px]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>تجربه خریدها</h2>
            <p className="mt-3 text-[11px] font-medium leading-none text-[#687681] sm:text-[12px]" style={{fontFamily:'"DanaFaNum",sans-serif'}}>نظرات برای فروشگاه <span className="mr-1 text-[#F5B544]">★</span><strong className="text-[#35434F]">{shop.rating}</strong> <span className="text-[#89949E]">از ۵ امتیاز</span></p>
          </div>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4">
            {[
              {name:"احمد رضایی",date:"۱۹ آذر ۱۴۰۵",body:"اول که به دستم رسید بیشتر از یک دقیقه هم به پای وای فای وصل نشد و مدام قطع می‌شد. سریع گرم کردم گویا خیلی‌ها این مشکل داشتن ولی با آپدیت کردن سیستم رفع میشه. ولی حتی اینطوری به نت وصل نمیشد."},
              {name:"احمد رضایی",date:"۱۹ آذر ۱۴۰۵",body:"سلام کیفیت و ارسال و همه چیز اوکیه پیگیریشونم خداروشکر خوبه سفارش بدید."},
              {name:"احمد رضایی",date:"۱۹ آذر ۱۴۰۵",body:"اول که به دستم رسید بیشتر از یک دقیقه هم به پای وای فای وصل نشد و مدام قطع می‌شد. سریع گرم کردم گویا خیلی‌ها این مشکل داشتن ولی با آپدیت کردن سیستم رفع میشه. ولی حتی اینطوری به نت وصل نمیشد."},
              {name:"احمد رضایی",date:"۱۹ آذر ۱۴۰۵",body:"سلام کیفیت و ارسال و همه چیز اوکیه پیگیریشونم خداروشکر خوبه سفارش بدید."},
              {name:"احمد رضایی",date:"۱۹ آذر ۱۴۰۵",body:"اول که به دستم رسید بیشتر از یک دقیقه هم به پای وای فای وصل نشد و مدام قطع می‌شد. سریع گرم کردم گویا خیلی‌ها این مشکل داشتن ولی با آپدیت کردن سیستم رفع میشه. ولی حتی اینطوری به نت وصل نمیشد."}
            ].map((review,index)=><article key={index} className={"min-w-0 rounded-[18px] bg-white px-4 py-4 transition-shadow duration-300 hover:shadow-[0_8px_22px_rgba(30,55,75,.06)] sm:px-5 sm:py-4 " + (index===4?"lg:col-span-2":"")}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8E6D8] text-[12px] font-bold text-[#5D624F]">ع</span>
                  <div className="min-w-0 text-right">
                    <p className="whitespace-nowrap text-[13px] font-bold leading-none text-[#35434F] sm:text-[14px]" style={{fontFamily:'"DanaFaNum",sans-serif'}}>{review.name}</p>
                    <p className="mt-1.5 whitespace-nowrap text-[10px] font-medium text-[#89949E]" style={{fontFamily:'"DanaFaNum",sans-serif'}}>★ ۴.۵ امتیاز</p>
                  </div>
                </div>
                <div className="flex shrink-0 items-start gap-1.5 pt-0.5 text-left">
                  <span className="flex h-3.5 w-3.5 items-center justify-center rounded-[4px] bg-[#F36B12] text-[8px] font-bold text-white">م</span>
                  <div>
                    <span className="block whitespace-nowrap text-[10px] font-medium text-[#35434F]">{shop.name}</span>
                    <span className="mt-1 block text-[9px] text-[#A0A9B1]" style={{fontFamily:'"DanaFaNum",sans-serif'}}>{review.date}</span>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-right text-[10px] font-normal leading-[1.8] text-[#687681] sm:text-[11px]" style={{fontFamily:'"DanaFaNum",sans-serif'}}>{review.body}</p>
              <div className="mt-3 flex items-center justify-start gap-3 text-[10px] text-[#89949E]" style={{fontFamily:'"DanaFaNum",sans-serif'}}>
                <span>آیا این نظر برایتان مفید بود؟</span>
                <button type="button" aria-label="نظر مفید بود" aria-pressed={reviewVotes[index] === "up"} onClick={()=>setReviewVotes((current)=>({...current,[index]:current[index] === "up" ? null : "up"}))} className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors ${reviewVotes[index] === "up" ? "bg-[#1684C4] text-white" : "bg-[#F7F9FB] hover:bg-[#EAF4FA] hover:text-[#1684C4]"}`}><ThumbsUp size={12}/></button>
                <button type="button" aria-label="نظر مفید نبود" aria-pressed={reviewVotes[index] === "down"} onClick={()=>setReviewVotes((current)=>({...current,[index]:current[index] === "down" ? null : "down"}))} className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors ${reviewVotes[index] === "down" ? "bg-[#1684C4] text-white" : "bg-[#F7F9FB] hover:bg-[#EAF4FA] hover:text-[#1684C4]"}`}><ThumbsDown size={12}/></button>
              </div>
            </article>)}
          </div>
        </section>}

        {activeTab === "showcase" ? <section key="showcase-products" id="shop-products" className="scroll-mt-28 pt-10 sm:pt-12">
          <div className="mb-5 flex items-end justify-between gap-3">
            <div><h2 className="text-[20px] font-bold text-[#202833]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>پرفروش‌ترین محصولات فروشگاه</h2><p className="mt-1 text-[11px] text-[#89949E]">انتخابی از محصولات محبوب و پرفروش {shop.name}</p></div>
            <span className="text-[11px] text-[#89949E]">{shopProducts.length.toLocaleString("fa-IR")} محصول</span>
          </div>
          <div className="relative w-full min-w-0">
            <div ref={productsCarouselRef} className="flex w-full min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-3 sm:gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" dir="rtl">
              {shopProducts.map((product,index) => <div key={product.id} className="w-[calc(100vw-48px)] min-w-[calc(100vw-48px)] shrink-0 snap-start sm:w-[304px] sm:min-w-[304px]">
                <ProductCard archiveCard product={product} isFavorite={favoriteIds.includes(product.id)} onToggleFavorite={()=>setFavoriteIds((current)=>current.includes(product.id)?current.filter((id)=>id!==product.id):[...current,product.id])} onQuickView={()=>{window.location.href=product.href;}} />
              </div>)}
            </div>
            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="text-[10px] text-[#929AA3]">{shopProducts.length.toLocaleString("fa-IR")} محصول</span>
              <div className="flex items-center gap-2" dir="ltr">
                <button type="button" aria-label="محصول قبلی" onClick={()=>productsCarouselRef.current?.scrollBy({left:320,behavior:"smooth"})} className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8EDF1] text-[#687783] transition hover:border-[#1684C4] hover:text-[#1684C4]"><ArrowLeft size={14}/></button>
                <button type="button" aria-label="محصول بعدی" onClick={()=>productsCarouselRef.current?.scrollBy({left:-320,behavior:"smooth"})} className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8EDF1] text-[#687783] transition hover:border-[#1684C4] hover:text-[#1684C4]"><ArrowLeft size={14} className="rotate-180"/></button>
              </div>
            </div>
          </div>
        </section> : <section key="products-panel" id="shop-products" className="scroll-mt-28 pt-2"><CategoryArchive slug="shop" embedded productIds={shopProducts.map((product)=>product.id)} /></section>}

      </div>
      <SiteFooter/>
      <style jsx>{`
        @keyframes shopFadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        #shop-reviews, #shop-products { animation: shopFadeUp .42s cubic-bezier(.2,.7,.2,1) both; }
        @media (prefers-reduced-motion: reduce) {
          #shop-reviews, #shop-products { animation: none; }
        }
      `}</style>

    </main>
  );
}
