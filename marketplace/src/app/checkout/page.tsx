"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin, Plus, Check, LoaderCircle, Truck, ShieldCheck, LocateFixed, CalendarDays, Clock3, ChevronDown, Navigation, Package, Timer, Zap, BadgeCheck } from "lucide-react";
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { assetPath } from "@/lib/asset-path";
import iranLocations from "@/data/iran-provinces-cities.json";

const money = (value: number) => new Intl.NumberFormat("fa-IR").format(value);
const toman = (value: number) => `${money(value)} تومان`;

type Address = { id: number; title: string; recipient: string; phone: string; detail: string; postal: string; selected: boolean; lat?: number; lon?: number };

type IranProvince = { province: string; cities: string[] };
const iranProvinces = iranLocations as IranProvince[];
type ShippingOption = { id: string; label: string; price: number; dates: string[]; description: string };
const shippingOptions: ShippingOption[] = [
  { id: "courier", label: "ارسال اکسپرس", description: "تحویل سریع در بازه انتخابی", price: 450000, dates: ["شنبه ۶ دی", "یکشنبه ۷ دی", "دوشنبه ۸ دی", "سه‌شنبه ۹ دی", "چهارشنبه ۱۰ دی", "پنجشنبه ۱۱ دی", "جمعه ۱۲ دی"] },
  { id: "free", label: "ارسال عادی رایگان", description: "ارسال اقتصادی فروشنده", price: 0, dates: ["یکشنبه ۷ دی", "دوشنبه ۸ دی", "سه‌شنبه ۹ دی", "چهارشنبه ۱۰ دی", "پنجشنبه ۱۱ دی", "جمعه ۱۲ دی", "شنبه ۱۳ دی"] },
  { id: "freight", label: "ارسال با باربری", description: "مناسب کالاهای حجیم و سنگین", price: 750000, dates: ["دوشنبه ۸ دی", "سه‌شنبه ۹ دی", "چهارشنبه ۱۰ دی", "پنجشنبه ۱۱ دی", "جمعه ۱۲ دی", "شنبه ۱۳ دی", "یکشنبه ۱۴ دی"] },
];
const products = [
  { id: 1, title: "یخچال فریزر سامسونگ RT62", image: "/images/home/top-category/Refrigerator.png", price: 78500000, shippingOptions: ["courier", "free"] },
  { id: 2, title: "یخچال فریزر سامسونگ RT62", image: "/images/home/top-category/Refrigerator.png", price: 78500000, shippingOptions: ["courier", "free"] },
  { id: 3, title: "یخچال فریزر سامسونگ RT62", image: "/images/home/top-category/Refrigerator.png", price: 78500000, shippingOptions: ["freight"] },
];


function MapPicker({lat,lon,zoom,onZoom,onPick,onLocate,locating}:{lat:number;lon:number;zoom:number;onZoom:(v:number)=>void;onPick:(p:{lat:number;lon:number})=>void;onLocate:()=>void;locating:boolean}) {
  const size=420,n=2**zoom,centerX=(lon+180)/360*256*n,sin=Math.sin(lat*Math.PI/180),centerY=(0.5-Math.log((1+sin)/(1-sin))/(4*Math.PI))*256*n;
  const originX=centerX-size/2,originY=centerY-size/2,firstX=Math.floor(originX/256),firstY=Math.floor(originY/256);
  const tiles=useMemo(()=>Array.from({length:4},(_,row)=>Array.from({length:4},(_,col)=>({x:firstX+col,y:firstY+row,key:`${firstX+col}-${firstY+row}`}))).flat(),[firstX,firstY]);
  const drag=useRef<{pointerId:number;x:number;y:number;centerX:number;centerY:number}|null>(null);const [dragging,setDragging]=useState(false);const [dragDelta,setDragDelta]=useState({x:0,y:0});
  const toPoint=(x:number,y:number)=>{const longitude=x/(256*n)*360-180,merc=Math.PI*(1-2*y/(256*n));return {lat:Math.atan(Math.sinh(merc))*180/Math.PI,lon:longitude};};
  const finish=(event:React.PointerEvent<HTMLDivElement>)=>{const current=drag.current;if(!current||current.pointerId!==event.pointerId)return;const rect=event.currentTarget.getBoundingClientRect(),scale=size/rect.width,dx=(event.clientX-current.x)*scale,dy=(event.clientY-current.y)*scale;const nextPoint=toPoint(current.centerX-dx,current.centerY-dy);drag.current=null;setDragging(false);setDragDelta({x:0,y:0});if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);onPick(nextPoint);};
  return <div className="max-w-[420px] overflow-hidden rounded-[18px] border border-[#E2EAF0] bg-[#EAF0F3] shadow-[0_8px_24px_rgba(27,48,67,.06)]"><div className="relative aspect-square touch-none select-none cursor-grab overflow-hidden active:cursor-grabbing" onPointerDown={(event)=>{if(event.button!==0)return;drag.current={pointerId:event.pointerId,x:event.clientX,y:event.clientY,centerX,centerY};setDragDelta({x:0,y:0});event.currentTarget.setPointerCapture(event.pointerId);setDragging(true);}} onPointerMove={(event)=>{if(!drag.current||drag.current.pointerId!==event.pointerId)return;const rect=event.currentTarget.getBoundingClientRect(),scale=size/rect.width;setDragDelta({x:event.clientX-drag.current.x,y:event.clientY-drag.current.y});}} onPointerUp={finish} onPointerCancel={()=>{drag.current=null;setDragging(false);setDragDelta({x:0,y:0});}} onDoubleClick={()=>onZoom(Math.min(18,zoom+1))}>
  <div className="absolute inset-0" style={{transform:`translate3d(${dragDelta.x}px,${dragDelta.y}px,0)`,transition:"none",willChange:"transform"}}>{tiles.map((tile)=>{const y=Math.max(0,Math.min(n-1,tile.y));return <img key={tile.key} draggable={false} src={`https://tile.openstreetmap.org/${zoom}/${((tile.x%n)+n)%n}/${y}.png`} alt="" className="pointer-events-none absolute h-64 w-64 max-w-none" style={{left:tile.x*256-originX,top:tile.y*256-originY}}/>;})}</div>
  <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-full"><MapPin size={38} fill="#1684C4" stroke="white" strokeWidth={1.8} className="drop-shadow-md"/></div><span className="pointer-events-none absolute bottom-2 right-2 z-10 rounded-md bg-white/90 px-2 py-1 text-[9px] text-[#53616C]">© OpenStreetMap</span>
  <div className="absolute left-3 top-3 z-20 flex flex-col gap-2"><div className="flex flex-col overflow-hidden rounded-xl border border-[#E6EBEF] bg-white shadow-sm"><button type="button" onPointerDown={(e)=>e.stopPropagation()} onClick={()=>onZoom(Math.min(18,zoom+1))} className="h-9 w-9 text-lg hover:bg-[#F1F8FC]">+</button><span className="h-px bg-[#E8EDF1]"/><button type="button" onPointerDown={(e)=>e.stopPropagation()} onClick={()=>onZoom(Math.max(3,zoom-1))} className="h-9 w-9 text-lg hover:bg-[#F1F8FC]">−</button></div><button type="button" onPointerDown={(e)=>e.stopPropagation()} onClick={onLocate} disabled={locating} title="موقعیت فعلی من" className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6EBEF] bg-white text-[#1684C4] shadow-sm hover:bg-[#EFF8FD] disabled:opacity-60">{locating?<LoaderCircle size={17} className="animate-spin"/>:<Navigation size={17}/>}</button></div>
  {dragging&&<div className="pointer-events-none absolute inset-x-0 top-3 z-10 text-center"><span className="rounded-full bg-[#202833]/75 px-3 py-1.5 text-[10px] text-white">نقشه را بکشید تا موقعیت تغییر کند</span></div>}</div><div className="flex items-center justify-between gap-2 border-t border-white/80 bg-white/80 px-3 py-2"><span className="text-[9px] text-[#77838D]">نقشه را با ماوس یا لمس جابه‌جا کنید.</span><button type="button" onClick={()=>onPick({lat,lon})} className="text-[10px] font-semibold text-[#1684C4]">ثبت این موقعیت</button></div></div>;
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
  const [locating, setLocating] = useState(false);
  const [regionLookup, setRegionLookup] = useState(false);
  const [addressLookup, setAddressLookup] = useState(false);
  const [mapAddress, setMapAddress] = useState("");
  const [selectedShipping, setSelectedShipping] = useState<Record<string,string>>({ "1":"courier", "2":"courier", "3":"freight" });
  const [deliverySlots, setDeliverySlots] = useState<Record<string,{date:string}>>({});
  const [expandedShipping, setExpandedShipping] = useState<Record<string,boolean>>({});
  const [form, setForm] = useState({ title: "خانه", recipient: "", phone: "", province: "تهران", city: "تهران", detail: "", postal: "" });
  const selectedAddress = addresses.find((address) => address.selected);
  const subtotal = products.reduce((sum, product) => sum + product.price, 0);
  const shipping = products.reduce((sum, product) => { const option=shippingOptions.find((item)=>item.id===selectedShipping[String(product.id)]); return sum+(option?.price??0); }, 0);
  const total = subtotal + shipping;
  const provinces = iranProvinces.map((item)=>item.province);
  const citiesByProvince = Object.fromEntries(iranProvinces.map((item)=>[item.province,item.cities])) as Record<string,string[]>;

  const handleMapPick = async (point: {lat:number;lon:number}) => {
    setMapPoint(point); setMapPicked(true); setAddressLookup(true); setMapAddress("در حال دریافت نشانی از نقشه...");
    try {
      const response=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${point.lat}&lon=${point.lon}&accept-language=fa`);
      if(!response.ok) throw new Error("reverse geocode failed");
      const data=await response.json(); const a=data.address??{};
      const provinceCandidates=[a.state,a.province,a.region].filter(Boolean);
      const matchedProvince=provinces.find((item)=>provinceCandidates.some((candidate)=>item===candidate||item.includes(candidate)||candidate.includes(item)));
      const cityCandidate=a.city??a.town??a.municipality??a.village??a.county??a.hamlet??"";
      const matchedCity=matchedProvince?(citiesByProvince[matchedProvince]??[]).find((item)=>item===cityCandidate||item.includes(cityCandidate)||cityCandidate.includes(item)):undefined;
      const province=matchedProvince??a.state??a.province??"";
      const city=matchedCity??cityCandidate;
      const road=[a.neighbourhood,a.suburb,a.quarter,a.road,a.residential,a.pedestrian,a.house_number?`پلاک ${a.house_number}`:"",a.building,a.entrance,a.floor? `طبقه ${a.floor}`:"",a.unit?`واحد ${a.unit}`:""].filter(Boolean).join("، ");
      const completeDetail=[province,city,road].filter(Boolean).join("، ")||data.display_name||"";
      setForm((current)=>({...current,province:matchedProvince??current.province,city:matchedCity??current.city,detail:completeDetail,postal:a.postcode??current.postal}));
      setMapAddress(data.display_name??completeDetail??"موقعیت انتخاب شد");
    } catch { setMapAddress("موقعیت روی نقشه انتخاب شد؛ نشانی را در صورت نیاز تکمیل کنید."); }
    finally { setAddressLookup(false); }
  };

  const centerMapOnRegion = async (province:string, city:string) => {
    setRegionLookup(true);
    try {
      const query=encodeURIComponent(`${city}, ${province}, Iran`);
      const response=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=ir&q=${query}`);
      if(!response.ok)throw new Error("geocoding failed");
      const results=await response.json();
      if(!results.length){setMapAddress("موقعیت این شهر پیدا نشد؛ می‌توانید نقشه را دستی تنظیم کنید.");return;}
      const point={lat:Number(results[0].lat),lon:Number(results[0].lon)};
      setMapPoint(point);setMapZoom(12);setMapPicked(false);
      setMapAddress(`نمایش محدوده ${city}، ${province}. برای ثبت نشانی، نقطه دقیق را روی نقشه تنظیم کنید.`);
    } catch { setMapAddress("به‌روزرسانی نقشه ناموفق بود؛ اتصال اینترنت را بررسی کنید."); }
    finally { setRegionLookup(false); }
  };

  const locateMe = () => {
    if(!navigator.geolocation){setMapAddress("مرورگر شما از دریافت موقعیت پشتیبانی نمی‌کند.");return;}
    setLocating(true);
    navigator.geolocation.getCurrentPosition((position)=>{setMapZoom(16);void handleMapPick({lat:position.coords.latitude,lon:position.coords.longitude});setLocating(false);},(error)=>{setMapAddress(error.code===1?"دسترسی به موقعیت مکانی داده نشد. از تنظیمات مرورگر اجازه دهید.":"دریافت موقعیت فعلی ناموفق بود؛ نقشه را دستی جابه‌جا کنید.");setLocating(false);},{enableHighAccuracy:true,timeout:12000,maximumAge:0});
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
                      <label className="text-[10px] text-[#6F7A84]">استان<div className="relative mt-1.5"><select required value={form.province} onChange={(e)=>{const province=e.target.value;const city=(citiesByProvince[province]??[province])[0];setForm((current)=>({...current,province,city}));void centerMapOnRegion(province,city);}} className="h-11 w-full appearance-none rounded-[12px] border border-[#E1E8EE] bg-[#FBFCFD] px-3 pl-9 text-[11px] shadow-[0_2px_6px_rgba(20,40,60,.025)] outline-none transition hover:border-[#B9D7E8] focus:border-[#1684C4] focus:bg-white focus:ring-4 focus:ring-[#1684C4]/10">{provinces.map((province)=><option key={province} value={province}>{province}</option>)}</select><ChevronDown size={14} className="pointer-events-none absolute left-3 top-3 text-[#89939D]"/></div></label>
                      <label className="text-[10px] text-[#6F7A84]">شهر<div className="relative mt-1.5"><select required value={form.city} onChange={(e)=>{const city=e.target.value;setForm((current)=>({...current,city}));void centerMapOnRegion(form.province,city);}} className="h-10 w-full appearance-none rounded-[10px] border border-[#E5EAF0] bg-white px-3 pl-8 text-[11px] outline-none transition focus:border-[#1684C4]">{(citiesByProvince[form.province]??[form.province]).map((city)=><option key={city} value={city}>{city}</option>)}</select><ChevronDown size={14} className="pointer-events-none absolute left-3 top-3 text-[#89939D]"/></div></label>
                      <label className="col-span-2 text-[10px] text-[#6F7A84]">نشانی کامل<input required value={form.detail} onChange={(e)=>setForm({...form,detail:e.target.value})} placeholder="خیابان، کوچه، پلاک، واحد" className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E5EAF0] px-3 text-[11px]"/></label>
                      <label className="col-span-2 text-[10px] text-[#6F7A84]">کد پستی<input required inputMode="numeric" value={form.postal} onChange={(e)=>setForm({...form,postal:e.target.value})} placeholder="کد پستی ۱۰ رقمی" className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E5EAF0] px-3 text-[11px]"/></label>
                      <button type="submit" disabled={saving || !mapPicked || regionLookup} className="col-span-2 flex h-10 items-center justify-center gap-2 rounded-full bg-[#1684C4] text-[11px] font-semibold text-white disabled:opacity-50">{saving?<><LoaderCircle size={14} className="animate-spin"/> در حال ذخیره...</>:<><Check size={14}/> ذخیره و انتخاب آدرس</>}</button>
                      {!mapPicked && <p className="col-span-2 text-[10px] text-[#D18A2E]">برای ذخیره، موقعیت را روی نقشه انتخاب کنید.</p>}
                    </form>
                    <div><div className="mb-2 flex items-center justify-between"><span className="text-[11px] font-semibold">انتخاب موقعیت روی نقشه</span><button type="button" onClick={()=>handleMapPick({lat:35.7219,lon:51.3347})} className="flex items-center gap-1 text-[10px] text-[#1684C4]"><LocateFixed size={13}/> نقطه پیش‌فرض</button></div><MapPicker lat={mapPoint.lat} lon={mapPoint.lon} zoom={mapZoom} onZoom={setMapZoom} onPick={handleMapPick} onLocate={locateMe} locating={locating}/><p className="mt-2 text-[9px] text-[#87919B]">{regionLookup?"در حال انتقال نقشه به شهر انتخاب‌شده...":addressLookup?"در حال تشخیص نشانی...":mapAddress||"روی نقشه کلیک کنید تا نشانگر در محل دقیق تحویل قرار بگیرد."}</p><p dir="ltr" className="mt-1 text-left text-[9px] tabular-nums text-[#A0A8B0]">{mapPoint.lat.toFixed(5)} , {mapPoint.lon.toFixed(5)}</p></div>
                  </div>
                </div>
              )}
              {addresses.length > 1 && <div className="mt-3 flex flex-wrap gap-2">{addresses.filter((address) => !address.selected).map((address) => <button key={address.id} type="button" onClick={() => setAddresses((current) => current.map((item) => ({ ...item, selected: item.id === address.id })))} className="rounded-full border border-[#E5EAF0] px-3 py-2 text-[10px] text-[#687580] transition hover:border-[#1684C4]">{address.title} · {address.recipient}</button>)}</div>}
            </section>

            <section className="checkout-enter rounded-[18px] bg-[#F5F6F9] p-4 sm:p-5" style={{animationDelay:"180ms"}}>
<div className="mb-4 flex items-center gap-2"><Truck size={18} className="text-[#1684C4]"/><div><h2 className="text-[13px] font-bold">انتخاب روش و تنظیم زمان ارسال</h2><p className="mt-1 text-[9px] text-[#9299A1]">محصولات با روش ارسال یکسان، در یک ارسال گروه‌بندی می‌شوند.</p></div></div>
<div className="space-y-2">{Array.from(new Set(products.map((product)=>product.shippingOptions.slice().sort().join("|")))).map((signature)=>{
const group=products.filter((product)=>product.shippingOptions.slice().sort().join("|")===signature),options=group[0].shippingOptions.map((id)=>shippingOptions.find((option)=>option.id===id)!).filter(Boolean),groupKey=group.map((product)=>product.id).join("-"),selectedId=selectedShipping[String(group[0].id)]??options[0].id,selected=options.find((option)=>option.id===selectedId)??options[0],slot=deliverySlots[groupKey]??{date:selected.dates[0]},expanded=!!expandedShipping[groupKey];
return <article key={groupKey} className={`overflow-hidden rounded-[15px] border bg-white transition-all duration-300 ease-out ${expanded?"border-[#B8D9EA] shadow-[0_6px_22px_rgba(22,132,196,.07)]":"border-[#E5EAF0] hover:border-[#D5E4ED]"}`}>
<button type="button" aria-expanded={expanded} onClick={()=>setExpandedShipping((current)=>({...current,[groupKey]:!current[groupKey]}))} className="flex w-full items-center gap-3 px-3 py-3 text-right transition-colors hover:bg-[#FAFCFD] sm:px-4">
<span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] transition-colors duration-300 ${expanded?"bg-[#DCEFF9] text-[#1684C4]":"bg-[#F1F5F7] text-[#7D8993]"}`}>{selected.id==="courier"?<Zap size={17}/>:selected.id==="free"?<Truck size={17}/>:<Package size={17}/>}</span>
<span className="min-w-0 flex-1"><span className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#35414B]">{selected.label}<span className="rounded-full bg-[#EDF7FC] px-2 py-0.5 text-[9px] font-semibold text-[#1684C4]">{group.length} کالا</span></span><span className="mt-1 block truncate text-[9px] text-[#89939D]">{selected.description} · {selected.price?toman(selected.price):"رایگان"} · {slot.date}</span></span>
<ChevronDown size={17} className={`shrink-0 text-[#7D8993] transition-transform duration-300 ${expanded?"rotate-180":"rotate-0"}`}/>
</button>
<div className="flex gap-2 overflow-x-auto overscroll-x-contain px-3 pb-3 [scrollbar-width:thin] sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-4">
{group.map((product)=><div key={product.id} className="w-[148px] min-w-[148px] shrink-0 snap-start flex flex-col rounded-[12px] border border-[#E9EDF1] bg-[#FAFBFC] p-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8DDEA] hover:shadow-[0_5px_16px_rgba(30,60,80,.06)] sm:w-auto sm:min-w-0 sm:shrink sm:flex-row sm:items-center sm:gap-2.5 sm:p-2.5"><div className="mb-2 flex h-16 w-full items-center justify-center overflow-hidden rounded-[9px] bg-white sm:mb-0 sm:h-12 sm:w-12 sm:shrink-0"><Image src={assetPath(product.image)} alt={product.title} width={64} height={64} className="h-full w-full object-contain p-1"/></div><div className="min-w-0"><p className="line-clamp-2 min-h-8 text-[9px] font-semibold leading-4 text-[#46525D] sm:text-[10px]">{product.title}</p><p className="mt-1 text-[9px] text-[#9299A1]">تعداد: ۱</p><strong className="mt-1 block text-[9px] sm:text-[10px]">{toman(product.price)}</strong></div></div>)}
</div>
<div className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${expanded?"grid-rows-[1fr] opacity-100":"grid-rows-[0fr] opacity-0"}`}><div className="overflow-hidden">
<div className="border-t border-[#EDF0F3] p-3 sm:p-4">

<div className="mb-2 text-[10px] font-bold text-[#66727D]">انتخاب روش ارسال</div>
<div className="grid gap-2 sm:grid-cols-2">{options.map((option)=>{const active=option.id===selected.id;return <button key={option.id} type="button" onClick={()=>{setSelectedShipping((current)=>({...current,...Object.fromEntries(group.map((product)=>[String(product.id),option.id]))}));setDeliverySlots((current)=>({...current,[groupKey]:{date:option.dates[0]}}));}} className={`flex min-w-0 items-center gap-2.5 rounded-[12px] border p-2.5 text-right transition-all duration-200 ${active?"border-[#1684C4] bg-[#F1F9FD]":"border-[#E9EDF1] bg-white hover:border-[#C8DDEA]"}`}><span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] ${active?"bg-[#DCEFF9] text-[#1684C4]":"bg-[#F2F5F7] text-[#7D8993]"}`}>{option.id==="courier"?<Zap size={15}/>:option.id==="free"?<Truck size={15}/>:<Package size={15}/>}</span><span className="min-w-0 flex-1"><span className="block text-[10px] font-bold">{option.label}</span><span className="mt-0.5 block text-[9px] text-[#89939D]">{option.price?toman(option.price):"رایگان"}</span></span>{active&&<Check size={14} className="shrink-0 text-[#1684C4]"/>}</button>})}</div>
<div className="mt-4 border-t border-[#EDF0F3] pt-3"><div className="mb-2 flex items-center gap-2 text-[10px] font-bold text-[#66727D]"><CalendarDays size={14} className="text-[#1684C4]"/> تنظیم زمان ارسال</div><div className="flex gap-2 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:thin] sm:grid sm:grid-cols-4 sm:overflow-visible sm:pb-0 lg:grid-cols-7">{selected.dates.map((date,index)=><button key={date} type="button" onClick={()=>setDeliverySlots((current)=>({...current,[groupKey]:{date}}))} className={`flex aspect-square w-[88px] min-w-[88px] shrink-0 snap-start flex-col items-center justify-center rounded-[11px] border p-2 text-center transition-all duration-200 sm:w-auto sm:min-w-0 sm:shrink ${slot.date===date?"border-[#1684C4] bg-[#EFF8FD] text-[#147EB8]":"border-[#E7ECF0] bg-white text-[#687580] hover:border-[#BDD9E8]"}`}><CalendarDays size={14} className="mb-1 text-[#1684C4]"/><span className="text-[9px] text-[#8B96A0]">{index===0?"اولین روز":"روز بعد"}</span><span className="mt-1 text-[10px] font-bold leading-4">{date}</span>{slot.date===date&&<Check size={11} className="mt-1"/>}</button>)}</div></div>
</div></div></div></article>;
})}</div><div className="mt-4 flex items-center justify-between border-t border-[#E3E8ED] pt-3 text-[11px]"><span className="text-[#78838D]">مجموع هزینه ارسال</span><strong>{toman(shipping)}</strong></div></section>
          </section>

          <aside className="checkout-enter rounded-[22px] bg-[#F5F6F9] p-5 lg:sticky lg:top-28" style={{animationDelay:"80ms"}}>
            <div className="mb-5 flex items-center justify-between"><h2 className="text-[15px] font-bold">خلاصه خرید</h2><span className="text-[10px] text-[#9299A1]">۳ محصول</span></div>
            <div className="space-y-4 text-[11px]">
              <div className="flex items-center justify-between gap-2"><span className="text-[#75808A]">قیمت محصولات</span><strong>{toman(subtotal)}</strong></div>
              <div className="flex items-center justify-between gap-2"><span className="text-[#75808A]">هزینه ارسال</span><strong>{toman(shipping)}</strong></div>
              <div className="flex items-center justify-between gap-2"><span className="text-[#75808A]">مالیات بر ارزش افزوده (۱۰٪)</span><strong>{toman(Math.round(subtotal * .1))}</strong></div>
              <div className="border-t border-[#E2E8ED] pt-4"><div className="flex items-center justify-between gap-2 text-[14px] font-bold"><span>مبلغ قابل پرداخت</span><span>{toman(total + Math.round(subtotal * .1))}</span></div></div>
            </div>
            <Link href="/payment" aria-disabled={!selectedAddress} className={`mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1684C4] text-[11px] font-semibold text-white shadow-[0_5px_14px_rgba(22,132,196,.16)] transition hover:-translate-y-0.5 hover:bg-[#0877B8] ${!selectedAddress?"pointer-events-none opacity-50":""}`}>ثبت و ادامه سفارش <ArrowLeft size={15}/></Link>
            <div className="mt-4 space-y-2 border-t border-[#E2E8ED] pt-4 text-[10px] text-[#87919B]"><p className="flex items-center gap-2"><ShieldCheck size={14}/> خرید امن از فروشگاه‌های معتبر</p><p className="flex items-center gap-2"><Truck size={14}/> ارسال سفارش به آدرس انتخابی شما</p></div>
          </aside>
        </div>
      </div>

      <style>{`@keyframes checkoutFadeUp{from{opacity:0;transform:translate3d(0,14px,0)}to{opacity:1;transform:translate3d(0,0,0)}}.checkout-enter{animation:checkoutFadeUp .55s cubic-bezier(.2,.75,.25,1) both}.checkout-address-panel{animation:checkoutFadeUp .32s ease-out both}@media(prefers-reduced-motion:reduce){.checkout-enter,.checkout-address-panel{animation:none}}`}</style>
      <SiteFooter/>
    </main>
  );
}
