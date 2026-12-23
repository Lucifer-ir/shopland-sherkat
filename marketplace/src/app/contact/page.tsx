"use client";

import { useState } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { Clock3, Headphones, Mail, MapPin, Phone, Plus, Minus, Send } from "lucide-react";

const contactItems = [
  { icon: Phone, title: "شماره تماس", value: "راه‌های ارتباطی به‌زودی اعلام می‌شود", detail: "برای ارتباط مستقیم با ما" },
  { icon: Mail, title: "ایمیل پشتیبانی", value: "پشتیبانی از طریق فرم تماس", detail: "پاسخ‌گویی به پیام‌های شما" },
  { icon: MapPin, title: "آدرس دفتر مرکزی", value: "اطلاعات نشانی در حال تکمیل است", detail: "جزئیات محل دفتر به‌زودی" },
  { icon: Clock3, title: "ساعات پاسخگویی", value: "همه‌روزه", detail: "پیام شما در اولین فرصت بررسی می‌شود" },
];

const faqs = [
  { q: "چطور می‌توانم حساب کاربری ایجاد کنم؟", a: "از بخش ورود و ثبت‌نام، شماره موبایل خود را وارد کنید و مراحل تأیید را انجام دهید." },
  { q: "چطور سفارش خود را پیگیری کنم؟", a: "پس از ورود به حساب کاربری، از بخش سفارش‌های من می‌توانید وضعیت سفارش را مشاهده کنید." },
  { q: "از چه محصولاتی می‌توانم خرید کنم؟", a: "می‌توانید محصولات فروشگاه‌های مختلف را در دسته‌بندی‌های متنوع بررسی و مقایسه کنید." },
  { q: "چطور با فروشنده یک محصول ارتباط بگیرم؟", a: "در صفحه هر محصول، اطلاعات و راه‌های ارتباطی فروشنده در دسترس شما قرار می‌گیرد." },
  { q: "برای همکاری و فروشندگی چطور اقدام کنم؟", a: "از بخش فروشندگان درخواست خود را ثبت کنید تا مراحل همکاری در اختیارتان قرار بگیرد." },
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", subject: "", message: "" });
  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main dir="rtl" className="min-h-screen overflow-hidden bg-white text-[#202833]">
      <SiteHeader />
      <div className="mx-auto w-full max-w-[1580px] px-4 pb-16 pt-3 sm:px-6 lg:px-8">
        <nav aria-label="مسیر صفحه" className="mb-6 flex items-center gap-3 text-[10px] text-[#9299A1] sm:mb-7 sm:text-[11px]">
          <Link href="/" className="transition-colors hover:text-[#1684C4]">خانه</Link>
          <span className="h-3 w-px bg-[#D9DDE1]" />
          <span className="font-semibold text-[#303943]">تماس با ما</span>
        </nav>

        <header className="contact-enter text-right">
          <h1 className="text-[20px] font-bold leading-[1.5] sm:text-[25px]" style={{ fontFamily: '"KalamehFaNum",sans-serif' }}>چطور می‌تونیم کمکت کنیم؟</h1>
          <p className="mt-2 max-w-[900px] text-[11px] leading-[2] text-[#858D95] sm:text-[14px]">اگر سوالی دارید، به راهنمایی نیاز دارید یا می‌خواهید با ما در ارتباط باشید، از راه‌های زیر با ما تماس بگیرید.</p>
        </header>

        <section aria-label="راه‌های ارتباطی" dir="rtl" className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-4 sm:gap-4">
          {contactItems.map(({ icon: Icon, title, value, detail }, index) => (
            <article key={title} dir="rtl" className="contact-info-card flex min-h-[104px] flex-row-reverse items-center gap-3 rounded-[18px] bg-[#F5F6F9] p-4 text-right sm:min-h-[112px] sm:gap-4 sm:p-4" style={{ animationDelay: `${index * 80}ms` }}>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#1684C4] shadow-[0_3px_12px_rgba(30,70,100,.05)]"><Icon size={16} strokeWidth={1.7} /></span>
              <div className="min-w-0 text-right">
                <h2 className="text-[12px] font-bold sm:text-[13px]">{title}</h2>
                <p className="mt-1 truncate text-[11px] text-[#59636E] sm:text-[12px]">{value}</p>
                <p className="mt-1 text-[10px] text-[#9AA1A9] sm:text-[11px]">{detail}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="mt-10 sm:mt-14">
          <div className="mb-4 text-right">
            <h2 className="text-[18px] font-bold sm:text-[21px]" style={{ fontFamily: '"KalamehFaNum",sans-serif' }}>پیام خود را برای ما ارسال کنید</h2>
            <p className="mt-1 text-[12px] text-[#9299A1] sm:text-[13px]">فرم زیر را تکمیل کنید تا در اولین فرصت با شما در ارتباط باشیم.</p>
          </div>
          <div dir="rtl" className="grid items-stretch gap-4 lg:grid-cols-2 lg:gap-5">
            <div className="order-2 rounded-[22px] bg-[#F5F6F9] p-4 sm:p-6 lg:order-1">
              {submitted ? (
                <div className="flex h-full min-h-[250px] flex-col items-center justify-center text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E4F3FA] text-[#1684C4]"><Send size={20} /></span>
                  <h3 className="mt-4 text-[15px] font-bold">پیام شما آماده ثبت است</h3>
                  <p className="mt-2 max-w-[300px] text-[10px] leading-6 text-[#858D95]">فرم نمایشی این صفحه به سرویس ارسال پیام متصل نیست. پس از اتصال بک‌اند، پیام‌ها مستقیماً برای پشتیبانی ارسال خواهند شد.</p>
                  <button type="button" onClick={() => setSubmitted(false)} className="mt-4 rounded-full bg-[#1684C4] px-5 py-2 text-[10px] font-semibold text-white transition hover:bg-[#0877B8]">ویرایش پیام</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex h-full flex-col gap-3">
                  <div className="mb-1 text-right">
                    <h3 className="text-[13px] font-bold sm:text-[14px]">پیام خود را برای ما ارسال کنید</h3>
                    <p className="mt-1 text-[10px] leading-6 text-[#9299A1] sm:text-[11px]">ما آماده شنیدن نظرات و پاسخ‌گویی به سوالات شما هستیم.</p>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <input required value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="نام و نام خانوادگی" className="h-11 min-w-0 rounded-[10px] border border-[#ECEFF2] bg-white px-3 text-right text-[12px] outline-none transition focus:border-[#1684C4]" />
                    <input required type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="شماره موبایل" className="h-11 min-w-0 rounded-[10px] border border-[#ECEFF2] bg-white px-3 text-right text-[12px] outline-none transition focus:border-[#1684C4]" />
                  </div>
                  <select required value={form.subject} onChange={(e) => update("subject", e.target.value)} className="h-11 w-full rounded-[10px] border border-[#ECEFF2] bg-white px-3 text-right text-[12px] text-[#68737E] outline-none transition focus:border-[#1684C4]">
                    <option value="" disabled>موضوع پیام</option>
                    <option value="پیگیری سفارش">پیگیری سفارش</option>
                    <option value="پشتیبانی خرید">پشتیبانی خرید</option>
                    <option value="همکاری با فروشگاه">همکاری با فروشگاه</option>
                    <option value="پیشنهاد و انتقاد">پیشنهاد و انتقاد</option>
                    <option value="سایر موارد">سایر موارد</option>
                  </select>
                  <textarea required value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="متن پیام خود را بنویسید..." rows={5} className="min-h-[120px] w-full flex-1 resize-y rounded-[10px] border border-[#ECEFF2] bg-white p-3 text-right text-[12px] leading-7 outline-none transition focus:border-[#1684C4]" />
                  <button type="submit" className="mt-1 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1684C4] text-[12px] font-semibold text-white shadow-[0_4px_12px_rgba(22,132,196,.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0877B8]"><Send size={13} /> ارسال پیام</button>
                </form>
              )}
            </div>
            <div className="contact-photo order-1 min-h-[220px] overflow-hidden rounded-[22px] bg-[#E8EDF1] sm:min-h-[300px] lg:order-2" role="img" aria-label="کارشناس پشتیبانی آماده پاسخگویی به شما" />
          </div>
        </section>

        <section dir="rtl" className="mt-10 sm:mt-14">
          <div className="mb-4 text-right">
            <h2 className="text-[18px] font-bold sm:text-[20px]" style={{ fontFamily: '"KalamehFaNum",sans-serif' }}>سوالات پرتکرار شما</h2>
            <p className="mt-1 text-[10px] leading-6 text-[#9299A1] sm:text-[13px]">پاسخ پرسش‌هایی که ممکن است برای شما پیش بیاید.</p>
          </div>
          <div className="divide-y divide-[#E9EDF0] overflow-hidden rounded-[18px] bg-[#F5F6F9] px-3 sm:px-5">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <article key={faq.q} className="py-1">
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpenFaq(isOpen ? null : index)} className="flex min-h-[48px] w-full items-center justify-between gap-4 py-2 text-right text-[11px] font-semibold transition-colors hover:text-[#1684C4] sm:text-[13px]">
                    <span>{faq.q}</span>
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#D8DEE4] text-[#7D8791]">{isOpen ? <Minus size={11} /> : <Plus size={11} />}</span>
                  </button>
                  <div className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden"><p className="pb-3 pl-8 text-[11px] leading-[2] text-[#858D95] sm:text-[12px]">{faq.a}</p></div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
      <SiteFooter />
      <style>{`
        .contact-enter { animation: contactRise .65s cubic-bezier(.2,.75,.25,1) both; }
        .contact-info-card { opacity: 0; animation: contactRise .6s cubic-bezier(.2,.75,.25,1) forwards; }
        .contact-photo { background-image: url("https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=85"); background-size: cover; background-position: center; }
        @keyframes contactRise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; } }
      `}</style>
    </main>
  );
}
