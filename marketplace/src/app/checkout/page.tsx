"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin, Plus, Check, Home, Building2, Phone, UserRound, X, LoaderCircle, Truck, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { assetPath } from "@/lib/asset-path";

const money = (value: number) => new Intl.NumberFormat("fa-IR").format(value);
const toman = (value: number) => `${money(value)} تومان`;

type Address = { id: number; title: string; recipient: string; phone: string; detail: string; postal: string; selected: boolean };

const products = [
  { id: 1, title: "یخچال فریزر سامسونگ RT62", image: "/images/home/amazing_product/refrigerator.png", price: 78500000 },
  { id: 2, title: "یخچال فریزر سامسونگ RT62", image: "/images/home/amazing_product/refrigerator.png", price: 78500000 },
  { id: 3, title: "یخچال فریزر سامسونگ RT62", image: "/images/home/amazing_product/refrigerator.png", price: 78500000 },
];

export default function CheckoutPage() {
  const [addresses, setAddresses] = useState<Address[]>([
    { id: 1, title: "خانه", recipient: "محمد بیرامی‌جم", phone: "۰۹۱۲۱۲۳۴۵۶۷", detail: "تهران، خیابان ولیعصر، خیابان ...، پلاک ۱۲، واحد ۱", postal: "۱۲۳۴۵۶۷۸۹۰", selected: true },
  ]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ title: "خانه", recipient: "", phone: "", province: "", city: "", detail: "", postal: "" });
  const selectedAddress = addresses.find((address) => address.selected);
  const subtotal = products.reduce((sum, product) => sum + product.price, 0);
  const shipping = 450000;
  const total = subtotal + shipping;

  const addAddress = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    window.setTimeout(() => {
      setAddresses((current) => [{ id: Date.now(), title: form.title, recipient: form.recipient, phone: form.phone, detail: `${form.province}، ${form.city}، ${form.detail}`, postal: form.postal, selected: true }, ...current.map((address) => ({ ...address, selected: false }))]);
      setForm({ title: "خانه", recipient: "", phone: "", province: "", city: "", detail: "", postal: "" });
      setSaving(false);
      setShowAddressForm(false);
    }, 500);
  };

  return (
    <main dir="rtl" className="min-h-screen bg-white text-[#202833]">
      <SiteHeader />
      <div className="mx-auto w-full max-w-[1400px] px-4 pb-20 pt-5 sm:px-5 lg:px-3">
        <div className="mb-7 flex items-center justify-between gap-3">
          <h1 className="text-[17px] font-bold sm:text-[20px]" style={{fontFamily:'"KalamehFaNum",sans-serif'}}>روش دریافت کالا را انتخاب کنید</h1>
          <Link href="/cart" className="inline-flex items-center gap-2 text-[11px] text-[#7D8791] transition hover:text-[#1684C4]"><ArrowRight size={15}/> بازگشت به سبد خرید</Link>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_312px]">
          <section className="min-w-0 space-y-7">
            <section className="checkout-enter rounded-[20px] border border-[#E9EDF1] bg-white p-4 shadow-[0_5px_22px_rgba(27,48,67,.035)] sm:p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2"><MapPin size={17} className="text-[#1684C4]"/><h2 className="text-[14px] font-bold">ارسال به آدرس انتخاب‌شده</h2></div>
                <button type="button" onClick={() => setShowAddressForm(true)} className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F6F9] px-4 py-2 text-[10px] font-semibold text-[#46535F] transition hover:bg-[#E8F4FB] hover:text-[#1684C4]"><ArrowLeft size={13}/> افزودن آدرس</button>
              </div>
              {selectedAddress ? (
                <div className="flex flex-wrap items-start justify-between gap-3 rounded-[14px] bg-[#F6F7F9] p-3.5 sm:p-4">
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2"><strong className="text-[12px]">{selectedAddress.title}</strong><span className="rounded-full bg-[#E4F3FB] px-2 py-0.5 text-[9px] text-[#1684C4]">آدرس پیش‌فرض</span></div>
                    <p className="text-[10px] leading-6 text-[#707B85]">{selectedAddress.detail}</p>
                    <p className="mt-1 text-[10px] text-[#707B85]">{selectedAddress.recipient} <span className="mx-1 text-[#C3CBD2]">|</span> {selectedAddress.phone} <span className="mx-1 text-[#C3CBD2]">|</span> کد پستی: {selectedAddress.postal}</p>
                  </div>
                  <button type="button" onClick={() => setShowAddressForm(true)} className="shrink-0 rounded-full bg-white px-3 py-2 text-[10px] text-[#64717D] transition hover:text-[#1684C4]">تغییر آدرس</button>
                </div>
              ) : (
                <button type="button" onClick={() => setShowAddressForm(true)} className="flex w-full items-center justify-center gap-2 rounded-[14px] border border-dashed border-[#B8D9EB] bg-[#F7FBFE] py-7 text-[12px] font-semibold text-[#1684C4]"><Plus size={16}/> افزودن آدرس جدید</button>
              )}
              {addresses.length > 1 && <div className="mt-3 flex flex-wrap gap-2">{addresses.filter((address) => !address.selected).map((address) => <button key={address.id} type="button" onClick={() => setAddresses((current) => current.map((item) => ({ ...item, selected: item.id === address.id })))} className="rounded-full border border-[#E5EAF0] px-3 py-2 text-[10px] text-[#687580] transition hover:border-[#1684C4]">{address.title} · {address.recipient}</button>)}</div>}
            </section>

            <section className="checkout-enter" style={{animationDelay:"100ms"}}>
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-[15px] font-bold">سفارش شما</h2>
                <span className="text-[10px] text-[#9299A1]">{money(products.length)} عدد کالا / ۳ محصول</span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {products.map((product, index) => (
                  <article key={product.id} className="flex items-center gap-3 rounded-[18px] bg-[#F5F6F9] p-3 transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(30,60,80,.07)] sm:flex-col sm:items-stretch sm:p-3.5">
                    <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-[13px] bg-white sm:h-[112px] sm:w-full">
                      <Image src={assetPath(product.image)} alt={product.title} width={110} height={110} className="h-full w-full object-contain p-2"/>
                    </div>
                    <div className="min-w-0 flex-1 sm:w-full">
                      <p className="line-clamp-2 text-[11px] font-semibold leading-6">{product.title}</p>
                      <p className="mt-2 text-[11px] font-bold">{toman(product.price)}</p>
                      <p className="mt-1 text-[9px] text-[#9299A1]">تعداد: ۱</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="checkout-enter rounded-[18px] bg-[#F5F6F9] p-4 sm:p-5" style={{animationDelay:"180ms"}}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2"><Truck size={17} className="text-[#1684C4]"/><span className="text-[12px] font-semibold">زمان تقریبی تحویل</span></div>
                <strong className="text-[11px]">جمعه ۴ دی تا سه‌شنبه ۸ دی</strong>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#E3E8ED] pt-3 text-[11px]"><span className="text-[#78838D]">هزینه ارسال</span><strong>{toman(shipping)}</strong></div>
            </section>
          </section>

          <aside className="checkout-enter rounded-[22px] bg-[#F5F6F9] p-5 lg:sticky lg:top-28" style={{animationDelay:"80ms"}}>
            <div className="mb-5 flex items-center justify-between"><h2 className="text-[15px] font-bold">خلاصه خرید</h2><span className="text-[10px] text-[#9299A1]">۳ محصول</span></div>
            <div className="space-y-4 text-[11px]">
              <div className="flex items-center justify-between gap-2"><span className="text-[#75808A]">قیمت محصولات</span><strong>{toman(subtotal)}</strong></div>
              <div className="flex items-center justify-between gap-2"><span className="text-[#75808A]">هزینه ارسال</span><strong>{toman(shipping)}</strong></div>
              <div className="flex items-center justify-between gap-2"><span className="text-[#75808A]">مالیات بر ارزش افزوده (۱۰٪)</span><strong>{toman(Math.round(subtotal * .1))}</strong></div>
              <div className="border-t border-[#E2E8ED] pt-4"><div className="flex items-center justify-between gap-2 text-[14px] font-bold"><span>مبلغ قابل پرداخت</span><span>{toman(total + Math.round(subtotal * .1))}</span></div></div>
            </div>
            <button type="button" disabled={!selectedAddress} className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1684C4] text-[11px] font-semibold text-white shadow-[0_5px_14px_rgba(22,132,196,.16)] transition hover:-translate-y-0.5 hover:bg-[#0877B8] disabled:opacity-50">ثبت و ادامه سفارش <ArrowLeft size={15}/></button>
            <div className="mt-4 space-y-2 border-t border-[#E2E8ED] pt-4 text-[10px] text-[#87919B]"><p className="flex items-center gap-2"><ShieldCheck size={14}/> خرید امن از فروشگاه‌های معتبر</p><p className="flex items-center gap-2"><Truck size={14}/> ارسال سفارش به آدرس انتخابی شما</p></div>
          </aside>
        </div>
      </div>

      {showAddressForm && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-[#17212B]/45 p-0 backdrop-blur-[2px] sm:items-center sm:p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowAddressForm(false); }}>
          <div dir="rtl" className="checkout-modal w-full max-w-[560px] rounded-t-[24px] bg-white p-5 shadow-2xl sm:rounded-[24px] sm:p-6">
            <div className="mb-5 flex items-center justify-between"><h2 className="text-[16px] font-bold">افزودن آدرس جدید</h2><button type="button" onClick={() => setShowAddressForm(false)} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F5F7] text-[#687580]"><X size={16}/></button></div>
            <form onSubmit={addAddress} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <label className="text-[10px] text-[#6F7A84]">عنوان آدرس<select value={form.title} onChange={(e) => setForm({...form,title:e.target.value})} className="mt-1.5 h-11 w-full rounded-[12px] border border-[#E5EAF0] bg-white px-3 text-[11px] text-[#303943] outline-none focus:border-[#1684C4]"><option>خانه</option><option>محل کار</option><option>سایر</option></select></label>
                <label className="text-[10px] text-[#6F7A84]">نام تحویل‌گیرنده<input required value={form.recipient} onChange={(e) => setForm({...form,recipient:e.target.value})} placeholder="نام و نام خانوادگی" className="mt-1.5 h-11 w-full rounded-[12px] border border-[#E5EAF0] px-3 text-[11px] outline-none focus:border-[#1684C4]"/></label>
              </div>
              <label className="block text-[10px] text-[#6F7A84]">شماره موبایل<input required inputMode="tel" value={form.phone} onChange={(e) => setForm({...form,phone:e.target.value})} placeholder="09xxxxxxxxx" className="mt-1.5 h-11 w-full rounded-[12px] border border-[#E5EAF0] px-3 text-[11px] outline-none focus:border-[#1684C4]"/></label>
              <div className="grid grid-cols-2 gap-3">
                <label className="text-[10px] text-[#6F7A84]">استان<input required value={form.province} onChange={(e) => setForm({...form,province:e.target.value})} placeholder="استان" className="mt-1.5 h-11 w-full rounded-[12px] border border-[#E5EAF0] px-3 text-[11px] outline-none focus:border-[#1684C4]"/></label>
                <label className="text-[10px] text-[#6F7A84]">شهر<input required value={form.city} onChange={(e) => setForm({...form,city:e.target.value})} placeholder="شهر" className="mt-1.5 h-11 w-full rounded-[12px] border border-[#E5EAF0] px-3 text-[11px] outline-none focus:border-[#1684C4]"/></label>
              </div>
              <label className="block text-[10px] text-[#6F7A84]">نشانی کامل<input required value={form.detail} onChange={(e) => setForm({...form,detail:e.target.value})} placeholder="خیابان، کوچه، پلاک، واحد" className="mt-1.5 h-11 w-full rounded-[12px] border border-[#E5EAF0] px-3 text-[11px] outline-none focus:border-[#1684C4]"/></label>
              <label className="block text-[10px] text-[#6F7A84]">کد پستی<input required inputMode="numeric" value={form.postal} onChange={(e) => setForm({...form,postal:e.target.value})} placeholder="کد پستی ۱۰ رقمی" className="mt-1.5 h-11 w-full rounded-[12px] border border-[#E5EAF0] px-3 text-[11px] outline-none focus:border-[#1684C4]"/></label>
              <button type="submit" disabled={saving} className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1684C4] text-[11px] font-semibold text-white transition hover:bg-[#0877B8] disabled:opacity-60">{saving ? <><LoaderCircle size={15} className="animate-spin"/> در حال ذخیره...</> : <><Check size={15}/> ذخیره و انتخاب آدرس</>}</button>
            </form>
          </div>
        </div>
      )}
      <style>{`@keyframes checkoutFadeUp{from{opacity:0;transform:translate3d(0,14px,0)}to{opacity:1;transform:translate3d(0,0,0)}}.checkout-enter{animation:checkoutFadeUp .55s cubic-bezier(.2,.75,.25,1) both}.checkout-modal{animation:checkoutFadeUp .25s ease-out both}@media(prefers-reduced-motion:reduce){.checkout-enter,.checkout-modal{animation:none}}`}</style>
      <SiteFooter/>
    </main>
  );
}
