"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  LoaderCircle,
  LockKeyhole,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { assetPath } from "@/lib/asset-path";

type Step = "phone" | "code" | "success";

export default function LoginPage() {
  const [step, setStep] = useState<Step>("phone");
  const [mobile, setMobile] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState(0);
  const codeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds]);

  useEffect(() => {
    if (step === "code") {
      const timer = window.setTimeout(() => codeRef.current?.focus(), 350);
      return () => window.clearTimeout(timer);
    }
  }, [step]);

  const normalizeMobile = (value: string) => value.replace(/\\D/g, "").slice(0, 11);

  const submitPhone = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!/^09\\d{9}$/.test(mobile)) {
      setError("شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.");
      return;
    }
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setCode("");
      setStep("code");
      setSeconds(90);
    }, 750);
  };

  const submitCode = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!/^\\d{6}$/.test(code)) {
      setError("کد تأیید باید ۶ رقم باشد.");
      return;
    }
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setStep("success");
    }, 850);
  };

  const resendCode = () => {
    if (seconds > 0 || busy) return;
    setBusy(true);
    setError("");
    window.setTimeout(() => {
      setBusy(false);
      setSeconds(90);
      setCode("");
      codeRef.current?.focus();
    }, 650);
  };

  const backToPhone = () => {
    setStep("phone");
    setCode("");
    setError("");
  };

  if (loading) {
    return (
      <main className="login-shell flex min-h-screen items-center justify-center bg-[#F7F9FB]" dir="rtl">
        <div className="flex flex-col items-center gap-5">
          <span className="text-[34px] font-black tracking-tight text-[#398BC5]">LODO</span>
          <span className="h-1 w-32 overflow-hidden rounded-full bg-[#E5EDF3]">
            <span className="login-loading-bar block h-full rounded-full bg-[#398BC5]" />
          </span>
          <span className="text-[11px] text-[#98A3AE]">در حال آماده‌سازی تجربه ورود...</span>
        </div>
      </main>
    );
  }

  return (
    <main className="login-shell min-h-screen bg-[#F7F9FB] p-0 sm:p-5 lg:p-7" dir="rtl">
      <div className="login-card mx-auto grid min-h-[calc(100vh-40px)] w-full max-w-[1440px] overflow-hidden bg-white shadow-[0_24px_80px_rgba(27,48,68,0.08)] sm:min-h-[680px] sm:rounded-[24px] lg:min-h-[min(820px,calc(100vh-56px))] lg:grid-cols-2">
        <section className="login-art relative order-1 min-h-[245px] overflow-hidden bg-[#17191D] sm:min-h-[300px] lg:order-1 lg:min-h-full">
          <Image
            src={assetPath("/images/register/register.png")}
            alt="تجربه خرید از فروشگاه‌های لودو"
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/5 lg:bg-gradient-to-r lg:from-black/10 lg:via-transparent lg:to-black/10" />
          <div className="absolute bottom-5 right-5 left-5 z-10 text-white sm:bottom-7 sm:right-7 lg:bottom-10 lg:right-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3 py-2 text-[10px] backdrop-blur-md">
              <Sparkles size={13} />
              خرید ساده‌تر، انتخاب هوشمندانه‌تر
            </span>
            <h2 className="mt-3 max-w-[440px] text-[18px] font-black leading-[1.8] sm:text-[22px] lg:text-[28px]">
              دنیای خریدت را با لودو، یک‌جا تجربه کن.
            </h2>
            <p className="mt-1 max-w-[420px] text-[10px] leading-6 text-white/75 sm:text-[11px]">
              از فروشگاه‌های متنوع دیدن کن، مقایسه کن و با خیال راحت انتخاب کن.
            </p>
          </div>
        </section>

        <section className="relative order-2 flex min-w-0 items-center justify-center px-5 py-8 sm:px-10 sm:py-12 lg:px-12 xl:px-20">
          <div className="absolute right-6 top-6 hidden lg:block">
            <Link href="/" aria-label="صفحه اصلی لودو" className="text-[30px] font-black tracking-tight text-[#398BC5]">LODO</Link>
          </div>
          <div className="w-full max-w-[390px]">
            <div className="mb-9 flex items-center justify-between lg:mb-14">
              <Link href="/" aria-label="صفحه اصلی لودو" className="text-[27px] font-black tracking-tight text-[#398BC5] lg:hidden">LODO</Link>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F8FC] px-3 py-2 text-[9px] font-medium text-[#398BC5]">
                <ShieldCheck size={13} />
                ورود امن و سریع
              </span>
            </div>

            <div key={step} className="login-step-enter">
              {step === "phone" && (
                <>
                  <div className="mb-7">
                    <p className="mb-2 text-[10px] font-semibold text-[#398BC5]">خوش آمدید</p>
                    <h1 className="text-[23px] font-black tracking-tight text-[#202833] sm:text-[26px]">ورود یا ثبت‌نام</h1>
                    <p className="mt-2 text-[11px] leading-6 text-[#929BA5]">برای ادامه، شماره موبایل خود را وارد کنید.</p>
                  </div>
                  <form onSubmit={submitPhone} className="space-y-4">
                    <label className="block">
                      <span className="mb-2 block text-[10px] font-semibold text-[#4C5662]">شماره موبایل</span>
                      <span className="flex h-[52px] items-center gap-3 rounded-xl border border-[#E6EBF0] bg-white px-4 transition-all focus-within:border-[#78B6DE] focus-within:ring-4 focus-within:ring-[#398BC5]/10">
                        <Phone size={17} className="shrink-0 text-[#9AA5B0]" />
                        <input
                          dir="ltr"
                          inputMode="numeric"
                          autoComplete="tel"
                          value={mobile}
                          onChange={(event) => { setMobile(normalizeMobile(event.target.value)); setError(""); }}
                          placeholder="0912 345 6789"
                          className="w-full bg-transparent text-left text-[13px] font-semibold tracking-wider text-[#27313D] outline-none placeholder:font-normal placeholder:tracking-normal placeholder:text-[#B7C0C9]"
                        />
                        {mobile.length === 11 && <CheckCircle2 size={17} className="text-emerald-500" />}
                      </span>
                    </label>
                    {error && <p role="alert" className="text-[10px] text-red-500">{error}</p>}
                    <button disabled={busy} type="submit" className="flex h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#398BC5] text-[12px] font-bold text-white shadow-[0_8px_20px_rgba(57,139,197,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#287DB8] disabled:cursor-wait disabled:opacity-70">
                      {busy ? <LoaderCircle size={17} className="animate-spin" /> : <>تأیید و دریافت کد <ChevronLeft size={17} /></>}
                    </button>
                  </form>
                  <div className="my-6 flex items-center gap-3">
                    <span className="h-px flex-1 bg-[#EDF0F3]" />
                    <span className="text-[9px] text-[#A7B0B9]">ورود آسان و مطمئن</span>
                    <span className="h-px flex-1 bg-[#EDF0F3]" />
                  </div>
                  <div className="flex items-start gap-2 rounded-xl bg-[#F7F9FB] p-3.5 text-[#84909B]">
                    <LockKeyhole size={15} className="mt-0.5 shrink-0 text-[#398BC5]" />
                    <p className="text-[9px] leading-5">با وارد کردن شماره موبایل، مرحله بعد برای وارد کردن کد تأیید نمایش داده می‌شود.</p>
                  </div>
                </>
              )}

              {step === "code" && (
                <>
                  <button type="button" onClick={backToPhone} className="mb-7 inline-flex items-center gap-2 text-[10px] font-semibold text-[#77838F] transition-colors hover:text-[#398BC5]">
                    <ArrowRight size={16} />
                    بازگشت و ویرایش شماره
                  </button>
                  <div className="mb-7">
                    <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EFF7FC] text-[#398BC5]"><MessageCircle size={21} /></span>
                    <h1 className="text-[23px] font-black tracking-tight text-[#202833] sm:text-[26px]">کد تأیید را وارد کنید</h1>
                    <p className="mt-2 text-[11px] leading-6 text-[#929BA5]">کد ۶ رقمی ارسال‌شده به شماره زیر را وارد کنید.</p>
                    <p dir="ltr" className="mt-2 text-left text-[13px] font-bold tracking-wider text-[#398BC5]">{mobile}</p>
                  </div>
                  <form onSubmit={submitCode} className="space-y-4">
                    <label className="block">
                      <span className="mb-2 block text-[10px] font-semibold text-[#4C5662]">کد یک‌بارمصرف</span>
                      <input
                        ref={codeRef}
                        dir="ltr"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={6}
                        value={code}
                        onChange={(event) => { setCode(event.target.value.replace(/\\D/g, "").slice(0, 6)); setError(""); }}
                        placeholder="— — — — — —"
                        className="h-[58px] w-full rounded-xl border border-[#E6EBF0] bg-white text-center text-[22px] font-bold tracking-[0.65em] text-[#27313D] outline-none transition-all placeholder:text-[#C5CDD5] focus:border-[#78B6DE] focus:ring-4 focus:ring-[#398BC5]/10"
                      />
                    </label>
                    {error && <p role="alert" className="text-[10px] text-red-500">{error}</p>}
                    <button disabled={busy} type="submit" className="flex h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#398BC5] text-[12px] font-bold text-white shadow-[0_8px_20px_rgba(57,139,197,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#287DB8] disabled:cursor-wait disabled:opacity-70">
                      {busy ? <LoaderCircle size={17} className="animate-spin" /> : <>تأیید کد و ادامه <ChevronLeft size={17} /></>}
                    </button>
                  </form>
                  <div className="mt-5 flex items-center justify-between text-[10px]">
                    <span className="text-[#929BA5]">کد را دریافت نکردید؟</span>
                    <button type="button" disabled={seconds > 0 || busy} onClick={resendCode} className="font-semibold text-[#398BC5] disabled:cursor-not-allowed disabled:text-[#AEB8C1]">
                      {busy ? "در حال ارسال..." : seconds > 0 ? `ارسال مجدد تا ${seconds} ثانیه` : "ارسال مجدد کد"}
                    </button>
                  </div>
                </>
              )}

              {step === "success" && (
                <div className="py-8 text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-500"><CheckCircle2 size={34} /></span>
                  <h1 className="mt-6 text-[23px] font-black text-[#202833]">همه‌چیز آماده است!</h1>
                  <p className="mt-2 text-[11px] leading-6 text-[#929BA5]">مرحله نمایشی ورود با موفقیت تکمیل شد.</p>
                  <button type="button" onClick={() => { setStep("phone"); setCode(""); }} className="mt-8 flex h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#398BC5] text-[12px] font-bold text-white transition hover:bg-[#287DB8]">
                    بازگشت به صفحه ورود <ArrowLeft size={16} />
                  </button>
                </div>
              )}
            </div>

            <p className="mt-9 text-center text-[9px] leading-6 text-[#A1AAB3]">
              با ورود یا ثبت‌نام، <span className="font-semibold text-[#6D7A86]">قوانین و شرایط استفاده</span> از لودو را می‌پذیرید.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
