"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { ChevronDown, Minus, Plus, ShoppingBag, Trash2, Tag, ShieldCheck, Truck } from "lucide-react";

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
  { id: 1, store: "فروشگاه خانه مدرن", title: "یخچال فریزر سامسونگ مدل RT62", image: "/images/home/amazing_product/tv.png", price: 78500000, oldPrice: 89000000, quantity: 1, variantLabel: "ظرفیت", variants: ["۶۲۰ لیتر", "۵۰۰ لیتر", "۴۸۰ لیتر"], selected: "۶۲۰ لیتر", colorLabel: "رنگ", colors: ["نقره‌ای", "سفید", "مشکی"], color: "نقره‌ای" },
  { id: 2, store: "فروشگاه خانه مدرن", title: "یخچال فریزر سامسونگ مدل RT62", image: "/images/home/amazing_product/tv.png", price: 78500000, oldPrice: 89000000, quantity: 1, variantLabel: "ظرفیت", variants: ["۶۲۰ لیتر", "۵۰۰ لیتر", "۴۸۰ لیتر"], selected: "۵۰۰ لیتر", colorLabel: "رنگ", colors: ["نقره‌ای", "سفید", "مشکی"], color: "مشکی" },
  { id: 3, store: "فروشگاه دیجیتال پلاس", title: "تلویزیون هوشمند LED دوو مدل ۵۵ اینچ", image: "/images/home/amazing_product/tv.png", price: 200949000, oldPrice: 220000000, quantity: 1, variantLabel: "اندازه صفحه", variants: ["۵۵ اینچ", "۶۵ اینچ", "۷۵ اینچ"], selected: "۵۵ اینچ", colorLabel: "رنگ قاب", colors: ["مشکی", "نقره‌ای"], color: "مشکی" },
  { id: 4, store: "فروشگاه دیجیتال پلاس", title: "کنسول بازی سونی PlayStation 5 Pro", image: "/images/home/amazing_product/ps5.png", price: 68900000, oldPrice: 74900000, quantity: 1, variantLabel: "نوع دستگاه", variants: ["دیجیتال", "دیسک‌خور"], selected: "دیسک‌خور", colorLabel: "رنگ", colors: ["سفید", "مشکی"], color: "سفید" },
];

const money = (value: number) => new Intl.NumberFormat("fa-IR").format(value);
const toman = (value: number) => `${money(value)} تومان`;

export default function CartPage() {
  const [items, setItems] = useState(initialProducts);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);
  const discount = useMemo(() => items.reduce((sum, item) => sum + Math.max(0, item.oldPrice - item.price) * item.quantity, 0), [items]);
  const total = subtotal;
  const stores = [...new Set(items.map((item) => item.store))];

  const updateItem = (id: number, patch: Partial<CartProduct>) =>
    setItems((current) => current.map((item) => item.id === id ? { ...item, ...patch } : item));

  return (
    <main dir="rtl" className="min-h-screen bg-white text-[#202833]">
      <SiteHeader />
      <div className="mx-auto w-full max-w-[1580px] px-4 pb-20 pt-4 sm:px-6 lg:px-8">
        <nav className="mb-8 flex items-center gap-3 text-[11px] text-[#9299A1]">
          <Link href="/" className="transition hover:text-[#1684C4]">خانه</Link>
          <span className="h-3 w-px bg-[#D9DDE1]" />
          <span className="font-semibold text-[#303943]">سبد خرید</span>
        </nav>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-[22px] font-bold sm:text-[25px]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>سبد خرید شما</h1>
            <p className="mt-1 text-[12px] text-[#9299A1]">{money(stores.length)} فروشگاه · {money(items.reduce((n, item) => n + item.quantity, 0))} محصول</p>
          </div>
          <button type="button" onClick={() => setItems([])} disabled={!items.length} className="inline-flex items-center gap-2 text-[11px] text-[#89939D] transition hover:text-red-500 disabled:opacity-40"><Trash2 size={14}/> حذف کل سبد خرید</button>
        </div>

        {items.length ? (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_312px]">
            <section className="min-w-0 space-y-7">
              {stores.map((store) => {
                const storeItems = items.filter((item) => item.store === store);
                return (
                  <section key={store} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-[16px] font-bold sm:text-[18px]">{store}</h2>
                      <span className="text-[10px] text-[#9299A1]">{money(storeItems.length)} محصول</span>
                    </div>
                    <div className="space-y-3">
                      {storeItems.map((item) => (
                        <article key={item.id} className="group relative grid gap-4 rounded-[22px] bg-[#F5F6F9] p-4 transition-all duration-300 hover:bg-[#F1F4F7] sm:grid-cols-[88px_minmax(0,1fr)] sm:items-center sm:p-5">
                          <div className="flex h-[104px] w-full items-center justify-center overflow-hidden rounded-[14px] bg-white sm:h-[112px] sm:w-[88px]">
                            <Image src={item.image} alt={item.title} width={100} height={110} className="h-full w-full object-contain p-2" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <h3 className="text-[13px] font-semibold leading-6 sm:text-[14px]">{item.title}</h3>
                              <button type="button" onClick={() => setItems((current) => current.filter((product) => product.id !== item.id))} className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[10px] text-[#7D8791] transition hover:text-red-500"><Trash2 size={12}/> حذف محصول</button>
                            </div>
                            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                              <label className="flex h-9 items-center justify-between gap-2 rounded-[10px] border border-[#E8EDF1] bg-white px-3 text-[10px] text-[#6F7A84]">
                                <span>{item.variantLabel}</span>
                                <span className="relative flex items-center gap-1 font-semibold text-[#303943]">{item.selected}<ChevronDown size={12}/><select aria-label={item.variantLabel} value={item.selected} onChange={(e) => updateItem(item.id, {selected:e.target.value})} className="absolute inset-0 h-full w-full cursor-pointer opacity-0">{item.variants.map((v) => <option key={v}>{v}</option>)}</select></span>
                              </label>
                              <label className="flex h-9 items-center justify-between gap-2 rounded-[10px] border border-[#E8EDF1] bg-white px-3 text-[10px] text-[#6F7A84]">
                                <span>{item.colorLabel}</span>
                                <span className="relative flex items-center gap-1 font-semibold text-[#303943]">{item.color}<ChevronDown size={12}/><select aria-label={item.colorLabel} value={item.color} onChange={(e) => updateItem(item.id, {color:e.target.value})} className="absolute inset-0 h-full w-full cursor-pointer opacity-0">{item.colors.map((v) => <option key={v}>{v}</option>)}</select></span>
                              </label>
                            </div>
                            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5EAF0] pt-3">
                              <div className="flex h-9 items-center rounded-full bg-white px-1">
                                <button type="button" aria-label="افزایش تعداد" onClick={() => updateItem(item.id,{quantity:item.quantity+1})} className="flex h-8 w-8 items-center justify-center text-[#64717D] transition hover:text-[#1684C4]"><Plus size={14}/></button>
                                <span className="min-w-[24px] text-center text-[11px] font-semibold">{money(item.quantity)}</span>
                                <button type="button" aria-label="کاهش تعداد" onClick={() => item.quantity === 1 ? setItems((current) => current.filter((p) => p.id !== item.id)) : updateItem(item.id,{quantity:item.quantity-1})} className="flex h-8 w-8 items-center justify-center text-[#64717D] transition hover:text-[#1684C4]">{item.quantity === 1 ? <Trash2 size={13}/> : <Minus size={14}/>}</button>
                              </div>
                              <div className="text-left">
                                <p className="text-[9px] text-[#A3AAB1] line-through">{toman(item.oldPrice * item.quantity)}</p>
                                <p className="mt-0.5 text-[14px] font-bold">{toman(item.price * item.quantity)}</p>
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

            <aside className="rounded-[22px] bg-[#F5F6F9] p-5 lg:sticky lg:top-28">
              <h2 className="mb-5 text-[16px] font-bold">خلاصه سبد خرید</h2>
              <div className="space-y-4 text-[12px]">
                <div className="flex items-center justify-between gap-2"><span className="text-[#75808A]">قیمت محصولات</span><strong>{toman(subtotal)}</strong></div>
                <div className="flex items-center justify-between gap-2"><span className="text-[#75808A]">هزینه ارسال</span><strong>محاسبه در مرحله بعد</strong></div>
                <div className="flex items-center justify-between gap-2 text-[#D34B4B]"><span>تخفیف محصولات</span><strong>{toman(discount)}</strong></div>
                <div className="border-t border-[#E2E8ED] pt-4"><div className="flex items-center justify-between gap-2 text-[14px] font-bold"><span>جمع کل</span><span>{toman(total)}</span></div></div>
              </div>
              <form onSubmit={(e) => {e.preventDefault(); setCouponApplied(Boolean(coupon.trim()));}} className="mt-5 flex gap-2">
                <input value={coupon} onChange={(e) => {setCoupon(e.target.value);setCouponApplied(false);}} placeholder="کد تخفیف" className="h-10 min-w-0 flex-1 rounded-full border border-[#E4EAF0] bg-white px-3 text-[11px] outline-none focus:border-[#1684C4]"/>
                <button className="h-10 rounded-full bg-white px-4 text-[10px] font-semibold text-[#1684C4] transition hover:bg-[#EAF5FB]">اعمال</button>
              </form>
              {couponApplied && <p className="mt-2 text-[10px] text-[#1684C4]">کد واردشده ثبت آزمایشی شد؛ اتصال تخفیف به سرویس فروشگاه نیاز دارد.</p>}
              <button type="button" className="mt-4 flex h-11 w-full items-center justify-center rounded-full bg-[#1684C4] text-[12px] font-semibold text-white shadow-[0_5px_14px_rgba(22,132,196,.16)] transition hover:-translate-y-0.5 hover:bg-[#0877B8]">ادامه فرایند خرید</button>
              <div className="mt-4 space-y-2 border-t border-[#E2E8ED] pt-4 text-[10px] text-[#87919B]"><p className="flex items-center gap-2"><ShieldCheck size={14}/> خرید امن از فروشگاه‌های معتبر</p><p className="flex items-center gap-2"><Truck size={14}/> زمان ارسال در مرحله بعد مشخص می‌شود</p></div>
            </aside>
          </div>
        ) : (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-[24px] bg-[#F5F6F9] text-center"><ShoppingBag size={36} className="text-[#AAB4BD]"/><h2 className="mt-4 text-[17px] font-bold">سبد خرید شما خالی است</h2><p className="mt-2 text-[12px] text-[#89939D]">برای شروع، محصولات مورد علاقه‌تان را انتخاب کنید.</p><Link href="/shop" className="mt-5 rounded-full bg-[#1684C4] px-6 py-3 text-[11px] font-semibold text-white">مشاهده محصولات</Link></div>
        )}
      </div>
      <SiteFooter />
    </main>
  );
}
