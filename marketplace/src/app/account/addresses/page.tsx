"use client";

import { useState } from "react";
import { Check, ChevronDown, LocateFixed, MapPin, Pencil, Plus, Trash2 } from "lucide-react";
import { AccountLayout } from "@/components/account/account-layout";
import { AddressMapPicker } from "@/components/account/address-map-picker";
import iranLocations from "@/data/iran-provinces-cities.json";

type Province={province:string;cities:string[]};
type SavedAddress={id:number;title:string;recipient:string;phone:string;province:string;city:string;detail:string;postal:string;lat:number;lon:number;default:boolean};
const locations=iranLocations as Province[];
const provinces=locations.map(x=>x.province);
const citiesByProvince=Object.fromEntries(locations.map(x=>[x.province,x.cities])) as Record<string,string[]>;
const initial:SavedAddress[]=[{id:1,title:"خانه",recipient:"ارمیا محمدی",phone:"۰۹۱۲۱۲۳۴۵۶۷",province:"تهران",city:"تهران",detail:"خیابان ولیعصر، خیابان ونک، پلاک ۱۲، واحد ۱",postal:"۱۹۹۱۹۱۱۱۱۱",lat:35.7219,lon:51.3347,default:true}];

export default function AddressesPage(){
 const [items,setItems]=useState(initial);
 const [show,setShow]=useState(false);
 const [editing,setEditing]=useState<number|null>(null);
 const [saving,setSaving]=useState(false);
 const [locating,setLocating]=useState(false);
 const [regionLookup,setRegionLookup]=useState(false);
 const [addressLookup,setAddressLookup]=useState(false);
 const [mapPicked,setMapPicked]=useState(false);
 const [mapPoint,setMapPoint]=useState({lat:35.7219,lon:51.3347});
 const [mapZoom,setMapZoom]=useState(15);
 const [mapAddress,setMapAddress]=useState("");
 const empty={title:"خانه",recipient:"",phone:"",province:"تهران",city:"تهران",detail:"",postal:""};
 const [form,setForm]=useState(empty);

 const openForm=(item?:SavedAddress)=>{
  setEditing(item?.id??null);
  setForm(item?{title:item.title,recipient:item.recipient,phone:item.phone,province:item.province,city:item.city,detail:item.detail,postal:item.postal}:empty);
  setMapPoint(item?{lat:item.lat,lon:item.lon}:{lat:35.7219,lon:51.3347});
  setMapZoom(item?16:15);setMapPicked(!!item);setMapAddress(item?item.detail:"");
  setShow(true);
 };
 const centerMapOnRegion=async(province:string,city:string)=>{
  setRegionLookup(true);
  try{
   const q=encodeURIComponent(`${city}, ${province}, Iran`);
   const response=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=ir&q=${q}`);
   if(!response.ok)throw new Error("geocoding failed");
   const result=await response.json();
   if(!result.length){setMapAddress("موقعیت این شهر پیدا نشد؛ نقشه را دستی تنظیم کنید.");return;}
   setMapPoint({lat:Number(result[0].lat),lon:Number(result[0].lon)});setMapZoom(12);setMapPicked(false);
   setMapAddress(`محدوده ${city}، ${province}. برای ثبت نشانی، نقطه دقیق را روی نقشه انتخاب کنید.`);
  }catch{setMapAddress("به‌روزرسانی نقشه ناموفق بود؛ اتصال اینترنت را بررسی کنید.");}
  finally{setRegionLookup(false);}
 };
 const handleMapPick=async(point:{lat:number;lon:number})=>{
  setMapPoint(point);setMapPicked(true);setAddressLookup(true);setMapAddress("در حال دریافت نشانی از نقشه...");
  try{
   const response=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${point.lat}&lon=${point.lon}&accept-language=fa`);
   if(!response.ok)throw new Error("reverse geocode failed");
   const data=await response.json();const a=data.address??{};
   const provinceCandidates=[a.state,a.province,a.region].filter(Boolean);
   const matchedProvince=provinces.find(p=>provinceCandidates.some(v=>p===v||p.includes(v)||v.includes(p)));
   const cityCandidate=a.city??a.town??a.municipality??a.village??a.county??a.hamlet??"";
   const matchedCity=matchedProvince?(citiesByProvince[matchedProvince]??[]).find(v=>v===cityCandidate||v.includes(cityCandidate)||cityCandidate.includes(v)):undefined;
   const road=[a.neighbourhood,a.suburb,a.quarter,a.road,a.residential,a.pedestrian,a.house_number?`پلاک ${a.house_number}`:"",a.building,a.entrance,a.floor?`طبقه ${a.floor}`:"",a.unit?`واحد ${a.unit}`:""].filter(Boolean).join("، ");
   setForm(v=>({...v,province:matchedProvince??v.province,city:matchedCity??v.city,detail:road||data.display_name||v.detail,postal:a.postcode??v.postal}));
   setMapAddress(data.display_name??road??"موقعیت انتخاب شد");
  }catch{setMapAddress("موقعیت انتخاب شد؛ نشانی را در صورت نیاز تکمیل کنید.");}
  finally{setAddressLookup(false);}
 };
 const locateMe=()=>{
  if(!navigator.geolocation){setMapAddress("مرورگر از دریافت موقعیت پشتیبانی نمی‌کند.");return;}
  setLocating(true);
  navigator.geolocation.getCurrentPosition(p=>{setMapZoom(16);void handleMapPick({lat:p.coords.latitude,lon:p.coords.longitude});setLocating(false);},()=>{setMapAddress("دریافت موقعیت ناموفق بود؛ نقشه را دستی جابه‌جا کنید.");setLocating(false);},{enableHighAccuracy:true,timeout:12000,maximumAge:0});
 };
 const saveAddress=(event:React.FormEvent<HTMLFormElement>)=>{
  event.preventDefault();if(!mapPicked||regionLookup||addressLookup)return;setSaving(true);
  const item:SavedAddress={id:editing??Date.now(),...form,lat:mapPoint.lat,lon:mapPoint.lon,default:editing?!!items.find(x=>x.id===editing)?.default:items.length===0};
  window.setTimeout(()=>{setItems(current=>editing?current.map(x=>x.id===editing?item:x):[...current,item]);setSaving(false);setShow(false);setEditing(null);},350);
 };
 const setDefault=(id:number)=>setItems(current=>current.map(x=>({...x,default:x.id===id})));
 const removeAddress=(id:number)=>setItems(current=>current.filter(x=>x.id!==id));

 return <AccountLayout active="آدرس‌ها" title="آدرس‌های من" description="نشانی‌های ارسال سفارش را مدیریت کنید.">
  <section className="rounded-[17px] bg-[#F5F6F9] p-3 sm:p-5">
   <div className="mb-4 flex items-center justify-between gap-2"><div><h2 className="text-[12px] font-bold">نشانی‌های ذخیره‌شده</h2><p className="mt-1 text-[9px] text-[#89939D]">{items.length} آدرس ثبت‌شده</p></div><button onClick={()=>openForm()} className="flex items-center gap-1.5 rounded-full bg-[#1684C4] px-3.5 py-2.5 text-[10px] font-semibold text-white transition hover:bg-[#0877B8]"><Plus size={14}/> افزودن آدرس</button></div>
   {show&&<div className="mb-4 rounded-[16px] border border-[#E5EAF0] bg-white p-3 sm:p-4">
    <div className="mb-4 flex items-center justify-between"><div><h3 className="text-[13px] font-bold">{editing?"ویرایش آدرس":"افزودن آدرس جدید"}</h3><p className="mt-1 text-[9px] text-[#89939D]">مشخصات گیرنده و موقعیت دقیق تحویل را ثبت کنید.</p></div><button type="button" onClick={()=>setShow(false)} className="rounded-full bg-[#F3F6F8] px-3 py-1.5 text-[9px] text-[#66727D]">بستن</button></div>
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_1fr]">
     <form onSubmit={saveAddress} className="grid content-start grid-cols-2 gap-3">
      <label className="text-[10px] text-[#6F7A84]">عنوان آدرس<select value={form.title} onChange={e=>setForm(v=>({...v,title:e.target.value}))} className="mt-1.5 h-11 w-full rounded-[11px] border border-[#E5EAF0] bg-white px-3 text-[11px]"><option>خانه</option><option>محل کار</option><option>سایر</option></select></label>
      <label className="text-[10px] text-[#6F7A84]">نام تحویل‌گیرنده<input required value={form.recipient} onChange={e=>setForm(v=>({...v,recipient:e.target.value}))} placeholder="نام و نام خانوادگی" className="mt-1.5 h-11 w-full rounded-[11px] border border-[#E5EAF0] px-3 text-[11px]"/></label>
      <label className="col-span-2 text-[10px] text-[#6F7A84]">شماره موبایل<input required inputMode="tel" value={form.phone} onChange={e=>setForm(v=>({...v,phone:e.target.value}))} placeholder="09xxxxxxxxx" className="mt-1.5 h-11 w-full rounded-[11px] border border-[#E5EAF0] px-3 text-[11px]"/></label>
      <label className="text-[10px] text-[#6F7A84]">استان<div className="relative mt-1.5"><select value={form.province} onChange={e=>{const province=e.target.value;const city=(citiesByProvince[province]??[province])[0];setForm(v=>({...v,province,city}));void centerMapOnRegion(province,city)}} className="h-11 w-full appearance-none rounded-[11px] border border-[#E5EAF0] bg-[#FBFCFD] px-3 pl-9 text-[11px]"><option value="">انتخاب استان</option>{provinces.map(p=><option key={p}>{p}</option>)}</select><ChevronDown size={14} className="pointer-events-none absolute left-3 top-3.5 text-[#89939D]"/></div></label>
      <label className="text-[10px] text-[#6F7A84]">شهر<div className="relative mt-1.5"><select value={form.city} onChange={e=>{const city=e.target.value;setForm(v=>({...v,city}));void centerMapOnRegion(form.province,city)}} className="h-11 w-full appearance-none rounded-[11px] border border-[#E5EAF0] bg-white px-3 pl-9 text-[11px]"><option value="">انتخاب شهر</option>{(citiesByProvince[form.province]??[form.province]).map(city=><option key={city}>{city}</option>)}</select><ChevronDown size={14} className="pointer-events-none absolute left-3 top-3.5 text-[#89939D]"/></div></label>
      <label className="col-span-2 text-[10px] text-[#6F7A84]">نشانی کامل<input required value={form.detail} onChange={e=>setForm(v=>({...v,detail:e.target.value}))} placeholder="خیابان، کوچه، پلاک، واحد" className="mt-1.5 h-11 w-full rounded-[11px] border border-[#E5EAF0] px-3 text-[11px]"/></label>
      <label className="col-span-2 text-[10px] text-[#6F7A84]">کد پستی<input required inputMode="numeric" value={form.postal} onChange={e=>setForm(v=>({...v,postal:e.target.value}))} placeholder="کد پستی ۱۰ رقمی" className="mt-1.5 h-11 w-full rounded-[11px] border border-[#E5EAF0] px-3 text-[11px]"/></label>
      <button type="submit" disabled={saving||!mapPicked||regionLookup||addressLookup} className="col-span-2 flex h-11 items-center justify-center gap-2 rounded-full bg-[#1684C4] text-[11px] font-semibold text-white disabled:opacity-50">{saving?"در حال ذخیره...":<><Check size={14}/> ذخیره آدرس</>}</button>
      {!mapPicked&&<p className="col-span-2 text-[10px] text-[#D18A2E]">برای ذخیره، موقعیت دقیق را روی نقشه انتخاب کنید.</p>}
     </form>
     <div className="min-w-0"><div className="mb-2 flex items-center justify-between"><span className="text-[11px] font-semibold">انتخاب موقعیت روی نقشه</span><button type="button" onClick={()=>void handleMapPick({lat:35.7219,lon:51.3347})} className="flex items-center gap-1 text-[10px] text-[#1684C4]"><LocateFixed size={13}/> نقطه پیش‌فرض</button></div><AddressMapPicker lat={mapPoint.lat} lon={mapPoint.lon} zoom={mapZoom} onZoom={setMapZoom} onPick={handleMapPick} onLocate={locateMe} locating={locating}/><p className="mt-2 text-[9px] leading-5 text-[#87919B]">{regionLookup?"در حال انتقال نقشه...":addressLookup?"در حال تشخیص نشانی...":mapAddress||"نقشه را جابه‌جا کنید و نقطه دقیق را انتخاب کنید."}</p><p dir="ltr" className="mt-1 text-left text-[9px] tabular-nums text-[#A0A8B0]">{mapPoint.lat.toFixed(5)} , {mapPoint.lon.toFixed(5)}</p></div>
    </div>
   </div>}
   {items.length?<div className="grid gap-3 md:grid-cols-2">{items.map(item=><article key={item.id} className="rounded-[14px] bg-white p-4 transition duration-200 hover:shadow-[0_6px_18px_rgba(30,60,80,.05)]"><div className="mb-3 flex items-center justify-between gap-2"><div className="flex flex-wrap items-center gap-2 text-[11px] font-bold"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F7] text-[#1684C4]"><MapPin size={15}/></span>{item.title}{item.default&&<span className="rounded-full bg-[#EAF7F0] px-2 py-1 text-[8px] text-[#43966D]">پیش‌فرض</span>}</div><div className="flex gap-1"><button onClick={()=>openForm(item)} aria-label="ویرایش آدرس" className="rounded-lg p-2 text-[#89939D] hover:bg-[#F4F7F9]"><Pencil size={14}/></button><button onClick={()=>removeAddress(item.id)} aria-label="حذف آدرس" className="rounded-lg p-2 text-[#D16A70] hover:bg-[#FFF1F2]"><Trash2 size={14}/></button></div></div><p className="text-[10px] font-semibold">{item.recipient} · {item.phone}</p><p className="mt-2 text-[10px] leading-6 text-[#77838D]">{item.province}، {item.city}، {item.detail}</p><p className="mt-2 text-[9px] text-[#89939D]">کد پستی: {item.postal}</p>{!item.default&&<button onClick={()=>setDefault(item.id)} className="mt-3 inline-flex items-center gap-1 text-[9px] font-semibold text-[#1684C4]"><Check size={12}/> انتخاب به‌عنوان پیش‌فرض</button>}</article>)}</div>:<div className="rounded-[14px] bg-white py-14 text-center text-[11px] text-[#89939D]"><MapPin size={26} className="mx-auto mb-2"/>هنوز آدرسی ثبت نشده است.</div>}
  </section>
 </AccountLayout>;
}
