import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { AboutStats } from "@/components/about/about-stats";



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

        <section className="about-intro relative flex min-h-[280px] flex-col items-center justify-start overflow-visible rounded-[44px] bg-[#F5F6F9] px-5 pb-[132px] pt-12 text-center sm:min-h-[300px] sm:rounded-[56px] sm:px-10 sm:pt-14">
          <h1 className="text-[22px] font-bold leading-[1.5] sm:text-[26px]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>دنیایی از انتخاب، در یک مقصد</h1>
          <p className="mt-2 max-w-[680px] text-[12px] leading-[1.9] text-[#7F8790] sm:text-[14px]">
            ما بستری فراهم کرده‌ایم تا بتوانید محصولات متنوع را از فروشگاه‌های مختلف، ساده‌تر و مطمئن‌تر پیدا کنید
            <br className="hidden sm:block"/> و با آگاهی بیشتری خرید کنید.
          </p>
          <Link href="/shops" className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-[#1684C4] px-6 text-[11px] font-semibold text-white shadow-[0_5px_14px_rgba(22,132,196,.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0877B8]">
            مشاهده فروشگاه‌ها <ArrowLeft size={14}/>
          </Link>
          <AboutStats />
        </section>

        <section className="about-story mt-14 grid items-center gap-6 sm:mt-16 sm:gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="about-photo order-2 aspect-[1.45] overflow-hidden rounded-[22px] bg-[#E8EDF1] shadow-sm lg:order-2" role="img" aria-label="تیم فروشگاه در حال آماده‌سازی و ارسال سفارش‌ها" />
          <div className="order-1 text-right lg:order-1">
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

        <section className="about-mission mt-12 sm:mt-16">
          <h2 className="text-right text-[19px] font-bold sm:text-[21px]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>ماموریت و چشم‌انداز</h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 sm:gap-10">
            <article className="about-mission-card order-2 grid items-center gap-3 sm:order-1 sm:grid-cols-[minmax(0,1fr)_194px] sm:gap-5">
              <div className="order-2 aspect-[1.45] overflow-hidden rounded-[18px] bg-[#E8EDF1] sm:order-2 sm:aspect-[1.05]" role="img" aria-label="فروشنده در حال مدیریت فروشگاه آنلاین"/>
              <div className="order-1 text-right">
                <h3 className="text-[15px] font-bold">ماموریت ما</h3>
                <p className="mt-3 text-[11px] leading-[2.1] text-[#858D95]">ایجاد تجربه‌ای آسان، شفاف و مطمئن برای خرید و فروش آنلاین و فراهم کردن بستری مناسب برای ارتباط میان مشتریان و فروشندگان.</p>
              </div>
            </article>
            <article className="about-vision-card order-1 grid items-center gap-3 sm:order-2 sm:grid-cols-[minmax(0,1fr)_194px] sm:gap-5">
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
        .about-story, .about-mission { animation: aboutSectionEnter .8s cubic-bezier(.2,.75,.25,1) both; }
        .about-story { animation-delay: .12s; }
        .about-mission { animation-delay: .2s; }
        @keyframes aboutSectionEnter { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .about-stat-item { opacity: 0; transform: translateY(10px); animation: aboutStatEnter .65s cubic-bezier(.2,.75,.25,1) forwards; }
        @keyframes aboutStatEnter { to { opacity: 1; transform: translateY(0); } }
        .about-intro h1, .about-intro p, .about-intro a { animation: aboutFadeUp .7s cubic-bezier(.2,.75,.25,1) both; }
        .about-intro p { animation-delay: .08s; }
        .about-intro a { animation-delay: .16s; }
        @keyframes aboutFadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        .about-photo, .about-intro, section > article { transition: opacity .45s ease, transform .45s ease; }
        .about-stats { isolation: isolate; border-radius: 48px 48px 32px 32px; overflow: hidden; }
        .about-stats::before, .about-stats::after { content: none; }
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
          .about-intro { min-height: 310px; padding-top: 40px; padding-bottom: 132px; }
          .about-story { margin-top: 52px; gap: 18px; }
          .about-story .about-photo { width: 100%; aspect-ratio: 1.48; border-radius: 18px; }
          .about-story > div:not(.about-photo) { text-align: right; }
          .about-story h2 { margin-top: 8px; font-size: 19px; }
          .about-story p { margin-top: 10px; font-size: 11px; line-height: 2; }
          .about-story > div:not(.about-photo) > div { margin-top: 14px; padding: 14px 16px; font-size: 10px; line-height: 2; }
          .about-mission { margin-top: 38px; }
          .about-mission > h2 { font-size: 18px; }
          .about-mission > div { margin-top: 18px; gap: 26px; }
          .about-mission-card, .about-vision-card { gap: 10px; }
          .about-mission-card > div[role="img"], .about-vision-card > div[role="img"] { width: 100%; aspect-ratio: 1.48; border-radius: 18px; }
          .about-mission-card h3, .about-vision-card h3 { font-size: 14px; }
          .about-mission-card p, .about-vision-card p { margin-top: 8px; font-size: 10px; line-height: 2; }
          .about-stats { width: calc(100% - 32px); border-radius: 36px 36px 24px 24px; }
          .about-stats { border-radius: 36px 36px 22px 22px; }
        }
        @media (prefers-reduced-motion: reduce) {
          * { scroll-behavior: auto !important; }
        }
      `}</style>
    </main>
  );
}
