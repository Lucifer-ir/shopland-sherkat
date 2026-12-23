import Link from "next/link";
import { ArrowLeft, ArrowUpLeft, PackageCheck, ShoppingBag, Store } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";

const stats = [
  { value: "+۹۰۰", label: "فروشگاه مورد اعتماد", icon: Store },
  { value: "+۵۰۰۰", label: "کالای اورجینال", icon: ShoppingBag },
  { value: "+۵۰٬۰۰۰", label: "سفارش ثبت‌شده", icon: PackageCheck },
];

export default function AboutPage() {
  return (
    <main dir="rtl" className="min-h-screen overflow-hidden bg-white text-[#202833]">
      <SiteHeader />
      <div className="mx-auto w-full max-w-[1580px] px-4 pb-16 pt-3 sm:px-6 lg:px-8">
        <nav aria-label="مسیر صفحه" className="mb-7 flex items-center gap-3 text-[11px] text-[#9299A1]">
          <Link href="/" className="transition-colors hover:text-[#1684C4]">خانه</Link>
          <span className="h-3 w-px bg-[#D9DDE1]" />
          <span className="font-semibold text-[#303943]">درباره ما</span>
        </nav>

        <section className="about-intro relative flex min-h-[280px] flex-col items-center justify-start overflow-hidden rounded-[36px] bg-[#F5F6F9] px-5 pb-[108px] pt-12 text-center sm:min-h-[300px] sm:rounded-[42px] sm:px-10 sm:pt-14">
          <h1 className="text-[22px] font-bold leading-[1.5] sm:text-[26px]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>دنیایی از انتخاب، در یک مقصد</h1>
          <p className="mt-2 max-w-[680px] text-[12px] leading-[1.9] text-[#7F8790] sm:text-[14px]">
            ما بستری فراهم کرده‌ایم تا بتوانید محصولات متنوع را از فروشگاه‌های مختلف، ساده‌تر و مطمئن‌تر پیدا کنید
            <br className="hidden sm:block"/> و با آگاهی بیشتری خرید کنید.
          </p>
          <Link href="/shops" className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-[#1684C4] px-6 text-[11px] font-semibold text-white shadow-[0_5px_14px_rgba(22,132,196,.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0877B8]">
            مشاهده فروشگاه‌ها <ArrowLeft size={14}/>
          </Link>
          <div className="about-stats absolute bottom-0 left-1/2 z-[2] grid w-[min(100%-32px,440px)] -translate-x-1/2 grid-cols-3 gap-3 rounded-t-[34px] bg-white px-4 pb-4 pt-5 sm:w-[440px] sm:gap-5 sm:px-6">
            {stats.map(({value,label,icon:Icon})=>(
              <div key={label} className="flex flex-col items-center justify-center gap-1.5">
                <strong className="text-[14px] font-bold text-[#202833] sm:text-[16px]">{value}</strong>
                <span className="text-center text-[9px] leading-5 text-[#9299A1] sm:text-[10px]">{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 grid items-center gap-8 sm:mt-16 lg:grid-cols-2 lg:gap-12">
          <div className="about-photo order-2 aspect-[1.45] overflow-hidden rounded-[22px] bg-[#E8EDF1] shadow-sm lg:order-1" role="img" aria-label="تیم فروشگاه در حال آماده‌سازی و ارسال سفارش‌ها" />
          <div className="order-1 text-right lg:order-2">
            <span className="text-[11px] font-semibold text-[#1684C4]">داستان ما</span>
            <h2 className="mt-3 text-[20px] font-bold leading-[1.6] sm:text-[22px]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>داستان ما از یک ایده شروع شد</h2>
            <p className="mt-4 text-[12px] leading-[2.1] text-[#858D95] sm:text-[13px]">
              ما با یک هدف ساده شروع کردیم؛ ایجاد فضایی که در آن فروشگاه‌های مختلف بتوانند محصولات خود را به راحتی عرضه کنند و مشتریان بتوانند از میان مجموعه‌ای متنوع، انتخابی آگاهانه داشته باشند.
            </p>
            <div className="mt-5 rounded-[18px] bg-[#F5F6F9] px-5 py-5 text-[11px] leading-[2.1] text-[#858D95] sm:px-6 sm:py-6 sm:text-[12px]">
              امروز تلاش می‌کنیم با فراهم کردن بستری یکپارچه، ارتباط میان خریداران و فروشندگان را ساده‌تر کنیم و تجربه‌ای بهتر از خرید آنلاین بسازیم.
            </div>
          </div>
        </section>

        <section className="mt-14 sm:mt-16">
          <h2 className="text-right text-[19px] font-bold sm:text-[21px]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>ماموریت و چشم‌انداز</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 sm:gap-10">
            <article className="grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_194px] sm:gap-5">
              <div className="order-2 aspect-[1.45] overflow-hidden rounded-[18px] bg-[#E8EDF1] sm:order-2 sm:aspect-[1.05]" role="img" aria-label="فروشنده در حال مدیریت فروشگاه آنلاین"/>
              <div className="order-1 text-right">
                <h3 className="text-[15px] font-bold">ماموریت ما</h3>
                <p className="mt-3 text-[11px] leading-[2.1] text-[#858D95]">ایجاد تجربه‌ای آسان، شفاف و مطمئن برای خرید و فروش آنلاین و فراهم کردن بستری مناسب برای ارتباط میان مشتریان و فروشندگان.</p>
              </div>
            </article>
            <article className="grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_194px] sm:gap-5">
              <div className="order-2 aspect-[1.45] overflow-hidden rounded-[18px] bg-[#E8EDF1] sm:order-2 sm:aspect-[1.05]" role="img" aria-label="مشتری در حال خرید اینترنتی در خانه"/>
              <div className="order-1 text-right">
                <h3 className="text-[15px] font-bold">چشم‌انداز ما</h3>
                <p className="mt-3 text-[11px] leading-[2.1] text-[#858D95]">تبدیل شدن به یکی از مقاصد قابل اعتماد خرید آنلاین و کمک به رشد کسب‌وکارها در فضای تجارت دیجیتال و فناوری.</p>
              </div>
            </article>
          </div>
        </section>
      </div>
      <SiteFooter />
      <style>{`
        .about-intro { isolation: isolate; }
        .about-stats { isolation: isolate; box-shadow: 0 -2px 0 rgba(255,255,255,.3); border-radius: 34px 34px 0 0; }
        .about-stats::before, .about-stats::after { content: ""; position: absolute; top: 0; width: 52px; height: 52px; background: transparent; pointer-events: none; }
        .about-stats::before { left: -52px; border-radius: 0 0 34px 0; box-shadow: 17px 17px 0 0 #fff; }
        .about-stats::after { right: -52px; border-radius: 0 0 0 34px; box-shadow: -17px 17px 0 0 #fff; }
        .about-photo {
          background-image: url("https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85");
          background-size: cover;
          background-position: center;
        }
        article:nth-child(1) > div[role="img"] {
          background-image: url("https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=900&q=85");
          background-size: cover; background-position: center;
        }
        article:nth-child(2) > div[role="img"] {
          background-image: url("https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=85");
          background-size: cover; background-position: center;
        }
        @media (max-width: 639px) {
          .about-intro { min-height: 310px; padding-top: 40px; }

          .about-stats { width: calc(100% - 32px); }
          .about-stats::before, .about-stats::after { width: 34px; height: 34px; }
          .about-stats::before { left: -34px; box-shadow: 12px 12px 0 0 #fff; }
          .about-stats::after { right: -34px; box-shadow: -12px 12px 0 0 #fff; }
        }
        @media (prefers-reduced-motion: reduce) {
          * { scroll-behavior: auto !important; }
        }
      `}</style>
    </main>
  );
}
