"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { assetPath } from "@/lib/asset-path";
import { Minus, Plus, ShoppingBag, Trash2, ShieldCheck, Truck, LoaderCircle } from "lucide-react";

type CartProduct = {
  id: number;
  store: string;
  title: string;
  image: string;
  price: number;
  oldPrice: number;
  quantity: number;
  variantLabel: string;
  variants: string[];
  selected: string;
  colorLabel: string;
  colors: string[];
  color: string;
};

const initialProducts: CartProduct[] = [
  { id: 1, store: "فروشگاه خانه مدرن", title: "تلویزیون LED هوشمند دوو مدل ۵۵ اینچ", image: "/images/home/amazing_product/tv.png", price: 200949000, oldPrice: 220000000, quantity: 1, variantLabel: "اندازه صفحه", variants: ["۵۵ اینچ", "۶۵ اینچ", "۷۵ اینچ"], selected: "۵۵ اینچ", colorLabel: "رنگ قاب", colors: ["مشکی", "نقره‌ای"], color: "مشکی" },
  { id: 2, store: "فروشگاه خانه مدرن", title: "تلویزیون LED هوشمند دوو مدل ۵۵ اینچ", image: "/images/home/amazing_product/tv.png", price: 200949000, oldPrice: 220000000, quantity: 1, variantLabel: "اندازه صفحه", variants: ["۵۵ اینچ", "۶۵ اینچ", "۷۵ اینچ"], selected: "۶۵ اینچ", colorLabel: "رنگ قاب", colors: ["مشکی", "نقره‌ای"], color: "نقره‌ای" },
  { id: 3, store: "فروشگاه دیجیتال پلاس", title: "کنسول بازی سونی مدل PlayStation 5 Pro", image: "/images/home/amazing_product/ps5.png", price: 68900000, oldPrice: 74900000, quantity: 1, variantLabel: "نوع دستگاه", variants: ["دیجیتال", "دیسک‌خور"], selected: "دیسک‌خور", colorLabel: "رنگ بدنه", colors: ["سفید", "مشکی"], color: "سفید" },
];

const money = (value: number) => new Intl.NumberFormat("fa-IR").format(value);
const toman = (value: number) => `${money(value)} تومان`;

export default function CartPage() {
  const [items, setItems] = useState(initialProducts);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [pendingAction, setPendingAction] = useState<string | null>(null);
  const [checkoutNotice, setCheckoutNotice] = useState(false);
  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);
  const discount = useMemo(() => items.reduce((sum, item) => sum + Math.max(0, item.oldPrice - item.price) * item.quantity, 0), [items]);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;
  const stores = [...new Set(items.map((item) => item.store))];

  const runLoadingAction = (key: string, action: () => void, delay = 400) => {
    if (pendingAction) return;
    setPendingAction(key);
    window.setTimeout(() => {
      action();
      setPendingAction(null);
    }, delay);
  };

  const updateItem = (id: number, patch: Partial<CartProduct>) =>
    setItems((current) => current.map((item) => item.id === id ? { ...item, ...patch } : item));

  return (
    <main dir="rtl" className="min-h-screen bg-white text-[#202833]">
      <SiteHeader />
      <div className="mx-auto w-full max-w-[1400px] px-4 pb-20 pt-4 sm:px-5 lg:px-3">
        <nav dir="rtl" className="mb-8 flex items-center gap-3 text-right text-[11px] text-[#9299A1]">
          <Link href="/" className="transition hover:text-[#1684C4]">خانه</Link>
          <span className="h-3 w-px bg-[#D9DDE1]" />
          <span className="font-semibold text-[#303943]">سبد خرید</span>
        </nav>

        <div dir="rtl" className="mb-6 flex flex-wrap items-end justify-between gap-3 text-right">
          <div>
            <h1 className="text-[22px] font-bold sm:text-[25px]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>سبد خرید شما</h1>
            <p className="mt-1 text-[12px] text-[#9299A1]">{money(stores.length)} فروشگاه · {money(items.reduce((n, item) => n + item.quantity, 0))} محصول</p>
          </div>
          
        </div>

        {items.length ? (
          <div dir="rtl" className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_312px]">
            <section dir="rtl" className="min-w-0 space-y-7 text-right">
              <div dir="rtl" className="flex justify-start cart-enter" style={{ animationDelay: "80ms" }}>
                <button type="button" onClick={() => runLoadingAction("clear", () => setItems([]), 450)} disabled={!items.length || Boolean(pendingAction)} className="inline-flex items-center gap-2 text-[11px] text-[#89939D] transition hover:text-red-500 disabled:opacity-40">
                  {pendingAction === "clear" ? <LoaderCircle size={14} className="animate-spin"/> : <Trash2 size={14}/>} حذف کل سبد خرید
                </button>
              </div>
              {stores.map((store) => {
                const storeItems = items.filter((item) => item.store === store);
                return (
                  <section key={store} dir="rtl" className="space-y-3 text-right cart-enter" style={{ animationDelay: `${stores.indexOf(store) * 110 + 140}ms` }}>
                    <div dir="rtl" className="flex items-center justify-between">
                      <h2 className="text-[16px] font-bold sm:text-[18px]">{store}</h2>
                      <span className="text-[10px] text-[#9299A1]">{money(storeItems.length)} محصول</span>
                    </div>
                    <div className="space-y-3">
                      {storeItems.map((item) => (
                        <article key={item.id} dir="rtl" style={{ animationDelay: `${storeItems.findIndex((entry) => entry.id === item.id) * 90 + 220}ms` }} className="cart-enter group relative flex min-h-[112px] flex-row items-center gap-4 rounded-[18px] bg-[#F5F6F9] p-3 text-right transition-all duration-300 hover:bg-[#F1F4F7] sm:min-h-[110px] sm:gap-5 sm:px-4 sm:py-3">
                          <div className="flex h-[84px] w-[84px] shrink-0 items-center justify-center overflow-hidden rounded-[12px] bg-white sm:h-[82px] sm:w-[82px]">
                            <Image src={assetPath(item.image)} alt={item.title} width={100} height={110} className="h-full w-full object-contain p-1.5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <h3 className="text-[13px] font-semibold leading-6 sm:text-[14px]">{item.title}</h3>
                              <button type="button" disabled={Boolean(pendingAction)} onClick={() => runLoadingAction(`remove-${item.id}`, () => setItems((current) => current.filter((product) => product.id !== item.id)))} className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[10px] text-[#7D8791] transition hover:text-red-500">{pendingAction === `remove-${item.id}` ? <LoaderCircle size={12} className="animate-spin"/> : <Trash2 size={12}/>} حذف محصول</button>
                            </div>
                            <div className="mt-3 flex flex-wrap items-center gap-3 text-[10px]">
                              <span className="rounded-full border border-[#E5EAF0] bg-white px-3 py-1.5 text-[#78838D]">
                                {item.variantLabel}: <strong className="font-semibold text-[#303943]">{item.selected}</strong>
                              </span>
                              <span className="inline-flex items-center gap-2 rounded-full border border-[#E5EAF0] bg-white px-3 py-1.5 text-[#78838D]">
                                {item.colorLabel}: <strong className="font-semibold text-[#303943]">{item.color}</strong>
                                <span className="h-3.5 w-3.5 rounded-full border border-black/10" style={{ backgroundColor: item.color === "مشکی" ? "#24282D" : item.color === "سفید" ? "#FFFFFF" : item.color === "نقره‌ای" ? "#C9CED4" : "#7B8490" }} />
                              </span>
                            </div>
                            <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5EAF0] pt-2">
                              <div className="flex h-9 items-center rounded-full bg-white px-1">
                                <button type="button" aria-label="افزایش تعداد" disabled={Boolean(pendingAction)} onClick={() => runLoadingAction(`qty-${item.id}`, () => updateItem(item.id,{quantity:item.quantity+1}))} className="flex h-8 w-8 items-center justify-center text-[#64717D] transition hover:text-[#1684C4]">{pendingAction === `qty-${item.id}` ? <LoaderCircle size={14} className="animate-spin"/> : <Plus size={14}/>}</button>
                                <span className="min-w-[24px] text-center text-[11px] font-semibold">{money(item.quantity)}</span>
                                <button type="button" aria-label="کاهش تعداد" disabled={Boolean(pendingAction)} onClick={() => runLoadingAction(`qty-${item.id}`, () => item.quantity === 1 ? setItems((current) => current.filter((p) => p.id !== item.id)) : updateItem(item.id,{quantity:item.quantity-1}))} className="flex h-8 w-8 items-center justify-center text-[#64717D] transition hover:text-[#1684C4]">{pendingAction === `qty-${item.id}` ? <LoaderCircle size={13} className="animate-spin"/> : item.quantity === 1 ? <Trash2 size={13}/> : <Minus size={14}/>}</button>
                              </div>
                              <div dir="rtl" className="text-right">
                                <p dir="rtl" className="text-right text-[9px] text-[#A3AAB1] line-through">{toman(item.oldPrice * item.quantity)}</p>
                                <p dir="rtl" className="mt-0.5 text-right text-[14px] font-bold">{toman(item.price * item.quantity)}</p>
                              </div>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                );
              })}
            </section>

            <aside dir="rtl" className="cart-enter rounded-[22px] bg-[#F5F6F9] p-5 lg:sticky lg:top-28" style={{ animationDelay: "100ms" }}>
              <h2 className="mb-5 text-[16px] font-bold">خلاصه سبد خرید</h2>
              <div className="space-y-4 text-[12px]">
                <div className="flex items-center justify-between gap-2"><span className="text-[#75808A]">قیمت محصولات</span><strong>{toman(subtotal)}</strong></div>
                <div className="flex items-center justify-between gap-2"><span className="text-[#75808A]">هزینه ارسال</span><strong>محاسبه در مرحله بعد</strong></div>
                <div className="flex items-center justify-between gap-2 text-[#D34B4B]"><span>تخفیف محصولات</span><strong>{toman(discount)}</strong></div>
                <div className="flex items-center justify-between gap-2"><span className="text-[#75808A]">مالیات بر ارزش افزوده (۱۰٪)</span><strong>{toman(tax)}</strong></div>
                <div className="border-t border-[#E2E8ED] pt-4"><div className="flex items-center justify-between gap-2 text-[14px] font-bold"><span>جمع کل</span><span>{toman(total)}</span></div></div>
              </div>
              <form dir="rtl" onSubmit={(e) => {e.preventDefault(); runLoadingAction("coupon", () => setCouponApplied(Boolean(coupon.trim())));}} className="mt-5 flex gap-2">
                <input dir="rtl" value={coupon} onChange={(e) => {setCoupon(e.target.value);setCouponApplied(false);}} placeholder="کد تخفیف" className="h-10 min-w-0 flex-1 rounded-full border border-[#E4EAF0] bg-white px-3 text-[11px] outline-none focus:border-[#1684C4]"/>
                <button disabled={Boolean(pendingAction) || !coupon.trim()} className="flex h-10 min-w-[58px] items-center justify-center rounded-full bg-white px-4 text-[10px] font-semibold text-[#1684C4] transition hover:bg-[#EAF5FB] disabled:opacity-60">{pendingAction === "coupon" ? <LoaderCircle size={14} className="animate-spin"/> : "اعمال"}</button>
              </form>
              {couponApplied && <p className="mt-2 text-[10px] text-[#1684C4]">کد واردشده ثبت آزمایشی شد؛ اتصال تخفیف به سرویس فروشگاه نیاز دارد.</p>}
              <button type="button" disabled={Boolean(pendingAction)} onClick={() => runLoadingAction("checkout", () => setCheckoutNotice(true), 800)} className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1684C4] text-[12px] font-semibold text-white shadow-[0_5px_14px_rgba(22,132,196,.16)] transition hover:-translate-y-0.5 hover:bg-[#0877B8] disabled:cursor-wait disabled:opacity-80">{pendingAction === "checkout" ? <><LoaderCircle size={16} className="animate-spin"/> در حال آماده‌سازی...</> : "ادامه فرایند خرید"}</button>
              {checkoutNotice && <p className="mt-2 text-center text-[10px] text-[#87919B]">اتصال به درگاه و ثبت سفارش پس از اتصال بک‌اند فعال می‌شود.</p>}
              <div dir="rtl" className="mt-4 space-y-2 border-t border-[#E2E8ED] pt-4 text-[10px] text-[#87919B]"><p className="flex items-center gap-2"><ShieldCheck size={14}/> خرید امن از فروشگاه‌های معتبر</p><p className="flex items-center gap-2"><Truck size={14}/> زمان ارسال در مرحله بعد مشخص می‌شود</p></div>
            </aside>
          </div>
        ) : (
          <div dir="rtl" className="flex min-h-[300px] flex-col items-center justify-center rounded-[24px] bg-[#F5F6F9] text-center"><ShoppingBag size={36} className="text-[#AAB4BD]"/><h2 className="mt-4 text-[17px] font-bold">سبد خرید شما خالی است</h2><p className="mt-2 text-[12px] text-[#89939D]">برای شروع، محصولات مورد علاقه‌تان را انتخاب کنید.</p><Link href="/shop" className="mt-5 rounded-full bg-[#1684C4] px-6 py-3 text-[11px] font-semibold text-white">مشاهده محصولات</Link></div>
        )}
      </div>
      <style>{`@keyframes cartFadeUp { from { opacity: 0; transform: translate3d(0, 14px, 0); } to { opacity: 1; transform: translate3d(0, 0, 0); } } .cart-enter { animation: cartFadeUp .58s cubic-bezier(.2,.75,.25,1) both; } @media (prefers-reduced-motion: reduce) { .cart-enter { animation: none; } }`}</style>\n      <SiteFooter />
    </main>
  );
}
