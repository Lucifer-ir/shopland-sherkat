"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin, Plus, Check, LoaderCircle, Truck, ShieldCheck, LocateFixed, PackageCheck, CalendarDays, Clock3, ChevronDown } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { assetPath } from "@/lib/asset-path";

const money = (value: number) => new Intl.NumberFormat("fa-IR").format(value);
const toman = (value: number) => `${money(value)} تومان`;

type Address = { id: number; title: string; recipient: string; phone: string; detail: string; postal: string; selected: boolean; lat?: number; lon?: number };

type ShippingOption = { id: string; label: string; price: number; dates: string[]; times: string[] };
const shippingOptions: ShippingOption[] = [
  { id: "courier", label: "ارسال اکسپرس", price: 450000, dates: ["شنبه ۶ دی", "یکشنبه ۷ دی"], times: ["۹ تا ۱۲", "۱۲ تا ۱۵", "۱۵ تا ۱۸"] },
  { id: "free", label: "ارسال عادی رایگان", price: 0, dates: ["یکشنبه ۷ دی", "دوشنبه ۸ دی"], times: ["۹ تا ۱۴", "۱۴ تا ۱۸"] },
  { id: "freight", label: "ارسال با باربری", price: 750000, dates: ["دوشنبه ۸ دی", "سه‌شنبه ۹ دی"], times: ["۹ تا ۱۷"] },
];
const products = [
  { id: 1, title: "یخچال فریزر سامسونگ RT62", image: "/images/home/top-category/Refrigerator.png", price: 78500000, shippingOptions: ["courier", "free"] },
  { id: 2, title: "یخچال فریزر سامسونگ RT62", image: "/images/home/top-category/Refrigerator.png", price: 78500000, shippingOptions: ["courier", "free"] },
  { id: 3, title: "یخچال فریزر سامسونگ RT62", image: "/images/home/top-category/Refrigerator.png", price: 78500000, shippingOptions: ["freight"] },
];


function MapPicker({lat,lon,zoom,onZoom,onPick}:{lat:number;lon:number;zoom:number;onZoom:(v:number)=>void;onPick:(p:{lat:number;lon:number})=>void}) {
  const n=2**zoom;
  const x=(lon+180)/360*n;
  const rad=lat*Math.PI/180;
  const y=(1-Math.asinh(Math.tan(rad))/Math.PI)/2*n;
  const tileX=Math.floor(x), tileY=Math.floor(y);
  const tiles=useMemo(()=>[-1,0,1].flatMap(dy=>[-1,0,1].map(dx=>({x:tileX+dx,y:tileY+dy}))),[tileX,tileY]);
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
  const [saving, setSaving] = useState(false);
  const [mapPoint, setMapPoint] = useState({lat:35.7219,lon:51.3347});
  const [mapZoom, setMapZoom] = useState(15);
  const [mapPicked, setMapPicked] = useState(false);
  const [addressLookup, setAddressLookup] = useState(false);
  const [mapAddress, setMapAddress] = useState("");
  const [selectedShipping, setSelectedShipping] = useState<Record<string,string>>({ "1":"courier", "2":"courier", "3":"freight" });
  const [deliverySlots, setDeliverySlots] = useState<Record<string,{date:string;time:string}>>({});
  const [form, setForm] = useState({ title: "خانه", recipient: "", phone: "", province: "تهران", city: "تهران", detail: "", postal: "" });
  const selectedAddress = addresses.find((address) => address.selected);
  const subtotal = products.reduce((sum, product) => sum + product.price, 0);
  const shipping = products.reduce((sum, product) => { const option=shippingOptions.find((item)=>item.id===selectedShipping[String(product.id)]); return sum+(option?.price??0); }, 0);
  const total = subtotal + shipping;
  const provinces = ["تهران","البرز","اصفهان","فارس","خراسان رضوی","آذربایجان شرقی","آذربایجان غربی","گیلان","مازندران","قم","قزوین","کرمان","یزد","خوزستان","هرمزگان","کرمانشاه","همدان","مرکزی","گلستان","اردبیل","زنجان","کردستان","لرستان","بوشهر","سمنان","چهارمحال و بختیاری","کهگیلویه و بویراحمد","خراسان شمالی","خراسان جنوبی","ایلام","سیستان و بلوچستان"];
  const citiesByProvince: Record<string,string[]> = { "تهران":["تهران","ری","اسلامشهر","شهریار","پردیس"], "البرز":["کرج","فردیس","نظرآباد","هشتگرد"], "اصفهان":["اصفهان","کاشان","نجف‌آباد"], "فارس":["شیراز","مرودشت","جهرم"], "خراسان رضوی":["مشهد","نیشابور","سبزوار"], "گیلان":["رشت","انزلی","لاهیجان"], "مازندران":["ساری","آمل","بابل","بابلسر"] };

  const handleMapPick = async (point: {lat:number;lon:number}) => {
    setMapPoint(point); setMapPicked(true); setAddressLookup(true); setMapAddress("در حال دریافت نشانی از نقشه...");
    try {
      const response=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${point.lat}&lon=${point.lon}&accept-language=fa`);
      if(!response.ok) throw new Error("reverse geocode failed");
      const data=await response.json(); const a=data.address??{};
      const province=a.state??a.province??"تهران"; const city=a.city??a.town??a.county??a.village??province;
      const road=[a.road,a.neighbourhood,a.suburb,a.house_number?`پلاک ${a.house_number}`:""].filter(Boolean).join("، ");
      setForm((current)=>({...current,detail:road||data.display_name||current.detail}));
      setMapAddress(data.display_name??"موقعیت انتخاب شد");
    } catch { setMapAddress("موقعیت روی نقشه انتخاب شد؛ نشانی را در صورت نیاز تکمیل کنید."); }
    finally { setAddressLookup(false); }
  };

  const addAddress = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    window.setTimeout(() => {
      setAddresses((current) => [{ id: Date.now(), title: form.title, recipient: form.recipient, phone: form.phone, detail: `${form.province}، ${form.city}، ${form.detail}`, postal: form.postal, selected: true, lat: mapPoint.lat, lon: mapPoint.lon }, ...current.map((address) => ({ ...address, selected: false }))]);
      setForm({ title: "خانه", recipient: "", phone: "", province: "تهران", city: "تهران", detail: "", postal: "" });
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
                      <label className="text-[10px] text-[#6F7A84]">استان<div className="relative mt-1.5"><select required value={form.province} onChange={(e)=>{const province=e.target.value;const city=(citiesByProvince[province]??[province])[0];setForm({...form,province,city});}} className="h-10 w-full appearance-none rounded-[10px] border border-[#E5EAF0] bg-white px-3 pl-8 text-[11px] outline-none transition focus:border-[#1684C4]">{provinces.map((province)=><option key={province} value={province}>{province}</option>)}</select><ChevronDown size={14} className="pointer-events-none absolute left-3 top-3 text-[#89939D]"/></div></label>
                      <label className="text-[10px] text-[#6F7A84]">شهر<div className="relative mt-1.5"><select required value={form.city} onChange={(e)=>setForm({...form,city:e.target.value})} className="h-10 w-full appearance-none rounded-[10px] border border-[#E5EAF0] bg-white px-3 pl-8 text-[11px] outline-none transition focus:border-[#1684C4]">{(citiesByProvince[form.province]??[form.province]).map((city)=><option key={city} value={city}>{city}</option>)}</select><ChevronDown size={14} className="pointer-events-none absolute left-3 top-3 text-[#89939D]"/></div></label>
                      <label className="col-span-2 text-[10px] text-[#6F7A84]">نشانی کامل<input required value={form.detail} onChange={(e)=>setForm({...form,detail:e.target.value})} placeholder="خیابان، کوچه، پلاک، واحد" className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E5EAF0] px-3 text-[11px]"/></label>
                      <label className="col-span-2 text-[10px] text-[#6F7A84]">کد پستی<input required inputMode="numeric" value={form.postal} onChange={(e)=>setForm({...form,postal:e.target.value})} placeholder="کد پستی ۱۰ رقمی" className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E5EAF0] px-3 text-[11px]"/></label>
                      <button type="submit" disabled={saving || !mapPicked} className="col-span-2 flex h-10 items-center justify-center gap-2 rounded-full bg-[#1684C4] text-[11px] font-semibold text-white disabled:opacity-50">{saving?<><LoaderCircle size={14} className="animate-spin"/> در حال ذخیره...</>:<><Check size={14}/> ذخیره و انتخاب آدرس</>}</button>
                      {!mapPicked && <p className="col-span-2 text-[10px] text-[#D18A2E]">برای ذخیره، موقعیت را روی نقشه انتخاب کنید.</p>}
                    </form>
                    <div><div className="mb-2 flex items-center justify-between"><span className="text-[11px] font-semibold">انتخاب موقعیت روی نقشه</span><button type="button" onClick={()=>handleMapPick({lat:35.7219,lon:51.3347})} className="flex items-center gap-1 text-[10px] text-[#1684C4]"><LocateFixed size={13}/> نقطه پیش‌فرض</button></div><MapPicker lat={mapPoint.lat} lon={mapPoint.lon} zoom={mapZoom} onZoom={setMapZoom} onPick={handleMapPick}/><p className="mt-2 text-[9px] text-[#87919B]">{addressLookup?"در حال تشخیص نشانی...":mapAddress||"روی نقشه کلیک کنید تا نشانگر در محل دقیق تحویل قرار بگیرد."}</p><p dir="ltr" className="mt-1 text-left text-[9px] tabular-nums text-[#A0A8B0]">{mapPoint.lat.toFixed(5)} , {mapPoint.lon.toFixed(5)}</p></div>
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
              <div className="space-y-4">{Array.from(new Set(products.map((product)=>product.shippingOptions.join("|")))).map((signature)=>{const group=products.filter((product)=>product.shippingOptions.join("|")===signature);const available=group[0].shippingOptions.map((id)=>shippingOptions.find((option)=>option.id===id)!).filter(Boolean);const groupKey=group.map((product)=>product.id).join("-");const selected=selectedShipping[String(group[0].id)]??available[0].id;return <div key={groupKey} className="rounded-[14px] border border-[#E4EAF0] bg-white p-3.5"><div className="mb-3 flex flex-wrap items-center justify-between gap-2"><strong className="text-[11px]">{group.length>1?"ارسال مشترک این محصولات":"روش ارسال محصول"}</strong><span className="text-[9px] text-[#8A949D]">{group.length} کالا</span></div><div className="mb-3 flex flex-wrap gap-2">{group.map((product)=><span key={product.id} className="rounded-full bg-[#F3F6F9] px-2.5 py-1 text-[9px] text-[#56616B]">{product.title}</span>)}</div><div className="grid gap-2 sm:grid-cols-2">{available.map((option)=>{const active=selected===option.id;return <button key={option.id} type="button" onClick={()=>{setSelectedShipping((current)=>({...current,...Object.fromEntries(group.map((product)=>[String(product.id),option.id]))}));setDeliverySlots((current)=>({...current,[groupKey]:{date:option.dates[0],time:option.times[0]}}));}} className={`flex items-center justify-between gap-2 rounded-[11px] border px-3 py-2.5 text-right transition ${active?"border-[#1684C4] bg-[#EDF7FC]":"border-[#E8EDF1] bg-white hover:border-[#B9D8E9]"}`}><span className="flex items-center gap-2 text-[10px]"><span className={`flex h-4 w-4 items-center justify-center rounded-full border ${active?"border-[#1684C4] bg-[#1684C4]":"border-[#C6CFD6]"}`}>{active&&<Check size={10} className="text-white"/>}</span>{option.label}</span><strong className="text-[10px]">{option.price?toman(option.price):"رایگان"}</strong></button>})}</div><div className="mt-3 grid gap-2 sm:grid-cols-2"><label className="text-[9px] text-[#7D8791]">روز تحویل<div className="relative mt-1"><CalendarDays size={13} className="absolute right-3 top-3 text-[#89939D]"/><select value={deliverySlots[groupKey]?.date??available.find((o)=>o.id===selected)!.dates[0]} onChange={(e)=>setDeliverySlots((current)=>({...current,[groupKey]:{date:e.target.value,time:current[groupKey]?.time??available.find((o)=>o.id===selected)!.times[0]}}))} className="h-10 w-full appearance-none rounded-[10px] border border-[#E5EAF0] bg-white px-8 text-[10px] text-[#303943]"><option value="">انتخاب روز</option>{available.find((o)=>o.id===selected)!.dates.map((date)=><option key={date}>{date}</option>)}</select><ChevronDown size={13} className="pointer-events-none absolute left-3 top-3 text-[#89939D]"/></div></label><label className="text-[9px] text-[#7D8791]">بازه زمانی<div className="relative mt-1"><Clock3 size={13} className="absolute right-3 top-3 text-[#89939D]"/><select value={deliverySlots[groupKey]?.time??available.find((o)=>o.id===selected)!.times[0]} onChange={(e)=>setDeliverySlots((current)=>({...current,[groupKey]:{date:current[groupKey]?.date??available.find((o)=>o.id===selected)!.dates[0],time:e.target.value}}))} className="h-10 w-full appearance-none rounded-[10px] border border-[#E5EAF0] bg-white px-8 text-[10px] text-[#303943]">{available.find((o)=>o.id===selected)!.times.map((time)=><option key={time}>{time}</option>)}</select><ChevronDown size={13} className="pointer-events-none absolute left-3 top-3 text-[#89939D]"/></div></label></div></div>})}</div>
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
            <button type="button" disabled={!selectedAddress} className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1684C4] text-[11px] font-semibold text-white shadow-[0_5px_14px_rgba(22,132,196,.16)] transition hover:-translate-y-0.5 hover:bg-[#0877B8] disabled:opacity-50">ثبت و ادامه سفارش <ArrowLeft size={15}/></button>
            <div className="mt-4 space-y-2 border-t border-[#E2E8ED] pt-4 text-[10px] text-[#87919B]"><p className="flex items-center gap-2"><ShieldCheck size={14}/> خرید امن از فروشگاه‌های معتبر</p><p className="flex items-center gap-2"><Truck size={14}/> ارسال سفارش به آدرس انتخابی شما</p></div>
          </aside>
        </div>
      </div>

      <style>{`@keyframes checkoutFadeUp{from{opacity:0;transform:translate3d(0,14px,0)}to{opacity:1;transform:translate3d(0,0,0)}}.checkout-enter{animation:checkoutFadeUp .55s cubic-bezier(.2,.75,.25,1) both}.checkout-address-panel{animation:checkoutFadeUp .32s ease-out both}@media(prefers-reduced-motion:reduce){.checkout-enter,.checkout-address-panel{animation:none}}`}</style>
      <SiteFooter/>
    </main>
  );
}
