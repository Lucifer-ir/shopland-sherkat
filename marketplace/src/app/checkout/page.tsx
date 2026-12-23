"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin, Plus, Check, LoaderCircle, Truck, ShieldCheck, LocateFixed, PackageCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { assetPath } from "@/lib/asset-path";

const money = (value: number) => new Intl.NumberFormat("fa-IR").format(value);
const toman = (value: number) => `${money(value)} تومان`;

type Address = { id: number; title: string; recipient: string; phone: string; detail: string; postal: string; selected: boolean; lat?: number; lon?: number };

const products = [
  { id: 1, title: "یخچال فریزر سامسونگ RT62", image: "/images/home/top-category/Refrigerator.png", price: 78500000, shippingLabel: "ارسال فروشنده", shippingPrice: 450000 },
  { id: 2, title: "یخچال فریزر سامسونگ RT62", image: "/images/home/top-category/Refrigerator.png", price: 78500000, shippingLabel: "ارسال رایگان", shippingPrice: 0 },
  { id: 3, title: "یخچال فریزر سامسونگ RT62", image: "/images/home/top-category/Refrigerator.png", price: 78500000, shippingLabel: "ارسال باربری", shippingPrice: 750000 },
];


function MapPicker({lat,lon,zoom,onZoom,onPick}:{lat:number;lon:number;zoom:number;onZoom:(v:number)=>void;onPick:(p:{lat:number;lon:number})=>void}) {
  const n=2**zoom;
  const x=(lon+180)/360*n;
  const rad=lat*Math.PI/180;
  const y=(1-Math.asinh(Math.tan(rad))/Math.PI)/2*n;
  const tileX=Math.floor(x), tileY=Math.floor(y);\n  const tiles=useMemo(()=>[-1,0,1].flatMap(dy=>[-1,0,1].map(dx=>({x:tileX+dx,y:tileY+dy}))),[tileX,tileY]);
  const pick=(event:React.MouseEvent<HTMLDivElement>)=>{
    const rect=event.currentTarget.getBoundingClientRect();
    const px=event.clientX-rect.left-rect.width/2+256;
    const py=event.clientY-rect.top-rect.height/2+256;
    const wx=tileX*256+px, wy=tileY*256+py;
    const lon2=wx/(256*n)*360-180;
    const merc=Math.PI*(1-2*wy/(256*n));
    onPick({lat:Math.atan(Math.sinh(merc))*180/Math.PI,lon:lon2});
  };
  return <div className="relative overflow-hidden rounded-[14px] border border-[#E4EAF0] bg-[#E8EEF0]">
    <div onClick={pick} className="relative grid aspect-square cursor-crosshair grid-cols-3 grid-rows-3 overflow-hidden">{tiles.map((t,i)=><img key={i} draggable={false} src={`https://tile.openstreetmap.org/${zoom}/${t.x}/${t.y}.png`} alt="" className="h-full w-full select-none object-cover"/>)}<div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full"><MapPin size={34} fill="#1684C4" stroke="white" strokeWidth={1.8} className="drop-shadow-md"/></div><span className="pointer-events-none absolute bottom-2 right-2 rounded bg-white/90 px-2 py-1 text-[9px] text-[#53616C]">© OpenStreetMap</span></div>
    <div className="absolute left-2 top-2 flex flex-col overflow-hidden rounded-lg bg-white shadow"><button type="button" onClick={()=>onZoom(Math.min(18,zoom+1))} className="h-8 w-8 text-[18px]">+</button><span className="h-px bg-[#E5EAF0]"/><button type="button" onClick={()=>onZoom(Math.max(3,zoom-1))} className="h-8 w-8 text-[18px]">−</button></div>
  </div>;
}

export default function CheckoutPage() {
  const [addresses, setAddresses] = useState<Address[]>([
    { id: 1, title: "خانه", recipient: "محمد بیرامی‌جم", phone: "۰۹۱۲۱۲۳۴۵۶۷", detail: "تهران، خیابان ولیعصر، خیابان ...، پلاک ۱۲، واحد ۱", postal: "۱۲۳۴۵۶۷۸۹۰", selected: true, lat: 35.7219, lon: 51.3347 },
  ]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [saving, setSaving] = useState(false);\n  const [mapPoint, setMapPoint] = useState({lat:35.7219,lon:51.3347});\n  const [mapZoom, setMapZoom] = useState(15);\n  const [mapPicked, setMapPicked] = useState(false);
  const [form, setForm] = useState({ title: "خانه", recipient: "", phone: "", province: "تهران", city: "تهران", detail: "", postal: "" });
  const selectedAddress = addresses.find((address) => address.selected);
  const subtotal = products.reduce((sum, product) => sum + product.price, 0);
  const shipping = products.reduce((sum, product) => sum + product.shippingPrice, 0);
  const total = subtotal + shipping;

  const addAddress = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    window.setTimeout(() => {
      setAddresses((current) => [{ id: Date.now(), title: form.title, recipient: form.recipient, phone: form.phone, detail: `${form.province}، ${form.city}، ${form.detail}`, postal: form.postal, selected: true, lat: mapPoint.lat, lon: mapPoint.lon }, ...current.map((address) => ({ ...address, selected: false }))]);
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
          <Link href="/cart" className="inline-flex items-center gap-2 text-[11px] text-[#7D8791] transition hover:text-[#1684C4]"><ArrowLeft size={15}/> بازگشت به سبد خرید</Link>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_312px]">
          <section className="min-w-0 space-y-7">
            <section className="checkout-enter rounded-[20px] border border-[#E9EDF1] bg-white p-4 shadow-[0_5px_22px_rgba(27,48,67,.035)] sm:p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2"><MapPin size={17} className="text-[#1684C4]"/><h2 className="text-[14px] font-bold">ارسال به آدرس انتخاب‌شده</h2></div>
                <button type="button" onClick={() => setShowAddressForm((v) => !v)} className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F6F9] px-4 py-2 text-[10px] font-semibold text-[#46535F] transition hover:bg-[#E8F4FB] hover:text-[#1684C4]"><Plus size={13}/> افزودن آدرس</button>
              </div>
              {selectedAddress ? (
                <div className="flex flex-wrap items-start justify-between gap-3 rounded-[14px] bg-[#F6F7F9] p-3.5 sm:p-4">
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-2"><strong className="text-[12px]">{selectedAddress.title}</strong><span className="rounded-full bg-[#E4F3FB] px-2 py-0.5 text-[9px] text-[#1684C4]">آدرس پیش‌فرض</span></div>
                    <p className="text-[10px] leading-6 text-[#707B85]">{selectedAddress.detail}</p>
                    <p className="mt-1 text-[10px] text-[#707B85]">{selectedAddress.recipient} <span className="mx-1 text-[#C3CBD2]">|</span> {selectedAddress.phone} <span className="mx-1 text-[#C3CBD2]">|</span> کد پستی: {selectedAddress.postal}</p>
                  </div>
                  <button type="button" onClick={() => setShowAddressForm((v) => !v)} className="shrink-0 rounded-full bg-white px-3 py-2 text-[10px] text-[#64717D] transition hover:text-[#1684C4]">تغییر آدرس</button>
                </div>
              ) : (
                <button type="button" onClick={() => setShowAddressForm(true)} className="flex w-full items-center justify-center gap-2 rounded-[14px] border border-dashed border-[#B8D9EB] bg-[#F7FBFE] py-7 text-[12px] font-semibold text-[#1684C4]"><Plus size={16}/> افزودن آدرس جدید</button>
              )}
              {showAddressForm && (
                <div className="mt-4 rounded-[16px] border border-[#E5EAF0] bg-white p-4 checkout-address-panel">
                  <div className="mb-4"><h3 className="text-[13px] font-bold">افزودن آدرس جدید</h3><p className="mt-1 text-[10px] text-[#9299A1]">مشخصات گیرنده و موقعیت دقیق تحویل را ثبت کنید.</p></div>
                  <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_1.05fr]">
                    <form onSubmit={addAddress} className="grid content-start grid-cols-2 gap-3">
                      <label className="text-[10px] text-[#6F7A84]">عنوان آدرس<select value={form.title} onChange={(e)=>setForm({...form,title:e.target.value})} className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E5EAF0] bg-white px-3 text-[11px]"><option>خانه</option><option>محل کار</option><option>سایر</option></select></label>
                      <label className="text-[10px] text-[#6F7A84]">نام تحویل‌گیرنده<input required value={form.recipient} onChange={(e)=>setForm({...form,recipient:e.target.value})} placeholder="نام و نام خانوادگی" className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E5EAF0] px-3 text-[11px]"/></label>
                      <label className="col-span-2 text-[10px] text-[#6F7A84]">شماره موبایل<input required inputMode="tel" value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} placeholder="09xxxxxxxxx" className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E5EAF0] px-3 text-[11px]"/></label>
                      <label className="text-[10px] text-[#6F7A84]">استان<input required value={form.province} onChange={(e)=>setForm({...form,province:e.target.value})} className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E5EAF0] px-3 text-[11px]"/></label>
                      <label className="text-[10px] text-[#6F7A84]">شهر<input required value={form.city} onChange={(e)=>setForm({...form,city:e.target.value})} className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E5EAF0] px-3 text-[11px]"/></label>
                      <label className="col-span-2 text-[10px] text-[#6F7A84]">نشانی کامل<input required value={form.detail} onChange={(e)=>setForm({...form,detail:e.target.value})} placeholder="خیابان، کوچه، پلاک، واحد" className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E5EAF0] px-3 text-[11px]"/></label>
                      <label className="col-span-2 text-[10px] text-[#6F7A84]">کد پستی<input required inputMode="numeric" value={form.postal} onChange={(e)=>setForm({...form,postal:e.target.value})} placeholder="کد پستی ۱۰ رقمی" className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E5EAF0] px-3 text-[11px]"/></label>
                      <button type="submit" disabled={saving || !mapPicked} className="col-span-2 flex h-10 items-center justify-center gap-2 rounded-full bg-[#1684C4] text-[11px] font-semibold text-white disabled:opacity-50">{saving?<><LoaderCircle size={14} className="animate-spin"/> در حال ذخیره...</>:<><Check size={14}/> ذخیره و انتخاب آدرس</>}</button>
                      {!mapPicked && <p className="col-span-2 text-[10px] text-[#D18A2E]">برای ذخیره، موقعیت را روی نقشه انتخاب کنید.</p>}
                    </form>
                    <div><div className="mb-2 flex items-center justify-between"><span className="text-[11px] font-semibold">انتخاب موقعیت روی نقشه</span><button type="button" onClick={()=>{setMapPoint({lat:35.7219,lon:51.3347});setMapPicked(true);}} className="flex items-center gap-1 text-[10px] text-[#1684C4]"><LocateFixed size={13}/> نقطه پیش‌فرض</button></div><MapPicker lat={mapPoint.lat} lon={mapPoint.lon} zoom={mapZoom} onZoom={setMapZoom} onPick={(point)=>{setMapPoint(point);setMapPicked(true);}}/><p className="mt-2 text-[9px] text-[#87919B]">روی نقشه کلیک کنید تا نشانگر در محل دقیق تحویل قرار بگیرد.</p><p dir="ltr" className="mt-1 text-left text-[9px] tabular-nums text-[#A0A8B0]">{mapPoint.lat.toFixed(5)} , {mapPoint.lon.toFixed(5)}</p></div>
                  </div>
                </div>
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
              <div className="mb-3 flex items-center gap-2"><Truck size={17} className="text-[#1684C4]"/><span className="text-[12px] font-semibold">روش ارسال هر کالا</span></div>
              <div className="space-y-3">{products.map((product)=><div key={product.id} className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E3E8ED] pt-3 text-[10px]"><span>{product.title}</span><div className="flex items-center gap-3"><span className="text-[#78838D]">{product.shippingLabel}</span><strong>{product.shippingPrice?toman(product.shippingPrice):"رایگان"}</strong></div></div>)}</div>
              <div className="mt-3 flex items-center justify-between border-t border-[#E3E8ED] pt-3 text-[11px]"><span className="text-[#78838D]">مجموع هزینه ارسال</span><strong>{toman(shipping)}</strong></div>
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
            <button type="button" disabled={!selectedAddress} className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1684C4] text-[11px] font-semibold text-white shadow-[0_5px_14px_rgba(22,132,196,.16)] transition hover:-translate-y-0.5 hover:bg-[#0877B8] disabled:opacity-50">ثبت و ادامه سفارش <ArrowRight size={15}/></button>
            <div className="mt-4 space-y-2 border-t border-[#E2E8ED] pt-4 text-[10px] text-[#87919B]"><p className="flex items-center gap-2"><ShieldCheck size={14}/> خرید امن از فروشگاه‌های معتبر</p><p className="flex items-center gap-2"><Truck size={14}/> ارسال سفارش به آدرس انتخابی شما</p></div>
          </aside>
        </div>
      </div>

      <style>{`@keyframes checkoutFadeUp{from{opacity:0;transform:translate3d(0,14px,0)}to{opacity:1;transform:translate3d(0,0,0)}}.checkout-enter{animation:checkoutFadeUp .55s cubic-bezier(.2,.75,.25,1) both}.checkout-address-panel{animation:checkoutFadeUp .32s ease-out both}@media(prefers-reduced-motion:reduce){.checkout-enter,.checkout-address-panel{animation:none}}`}</style>
      <SiteFooter/>
    </main>
  );
}
