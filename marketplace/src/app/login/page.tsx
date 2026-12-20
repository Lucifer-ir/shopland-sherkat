"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowLeft, CheckCircle2, ChevronLeft, LoaderCircle, Phone, ShieldCheck } from "lucide-react";
import { assetPath } from "@/lib/asset-path";

type Step = "phone" | "code" | "success";

export default function LoginPage() {
  const [step, setStep] = useState<Step>("phone");
  const [mobile, setMobile] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState(0);
  const codeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds]);

  useEffect(() => {
    if (step !== "code") return;
    const timer = window.setTimeout(() => codeRef.current?.focus(), 350);
    return () => window.clearTimeout(timer);
  }, [step]);

  const normalizeMobile = (value: string) => value.replace(/\D/g, "").slice(0, 11);

  const submitPhone = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!/^09\d{9}$/.test(mobile)) {
      setError("شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.");
      return;
    }
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setCode("");
      setStep("code");
      setSeconds(90);
    }, 650);
  };

  const submitCode = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!/^\d{6}$/.test(code)) {
      setError("کد تأیید باید ۶ رقم باشد.");
      return;
    }
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setStep("success");
    }, 700);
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
    }, 600);
  };

  const backToPhone = () => {
    setStep("phone");
    setCode("");
    setError("");
  };

  return (
    <main className="mobile-readable-type login-shell min-h-screen bg-white p-0 sm:bg-[#F4F4F4] sm:p-3 lg:p-5" dir="rtl">
      <style jsx>{`
        @keyframes registerReveal {
          from { opacity: 0; transform: translateY(13px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .register-reveal { opacity: 0; animation: registerReveal 560ms cubic-bezier(.2,.75,.25,1) forwards; }
        .register-d1 { animation-delay: 80ms; }
        .register-d2 { animation-delay: 170ms; }
        .register-d3 { animation-delay: 260ms; }
        .register-d4 { animation-delay: 350ms; }
        .register-d5 { animation-delay: 440ms; }
        .register-d6 { animation-delay: 530ms; }
        @media (prefers-reduced-motion: reduce) {
          .register-reveal { opacity: 1; animation: none; }
        }
      `}</style>

      <div dir="ltr" className="mx-auto grid min-h-screen w-full max-w-[1440px] grid-cols-1 overflow-hidden bg-white sm:min-h-[calc(100vh-24px)] sm:rounded-[10px] lg:min-h-[calc(100vh-40px)] lg:grid-cols-[58%_42%]">
        {/* تصویر تبلیغاتی؛ در موبایل مطابق مرجع نمایش داده نمی‌شود */}
        <section dir="ltr" className="relative hidden min-h-[620px] bg-white p-[10px] lg:block">
          <div className="relative h-full min-h-[600px] overflow-hidden rounded-[9px] bg-[#17191D]">
            <Image
              src={assetPath("/images/register/register.png")}
              alt="LODO online shopping"
              fill
              priority
              sizes="58vw"
              className="object-cover object-center"
            />
          </div>
        </section>

        <section dir="rtl" className="relative flex min-h-screen min-w-0 items-start justify-center bg-white px-6 pb-8 pt-7 sm:min-h-[calc(100vh-24px)] sm:px-10 lg:min-h-0 lg:items-center lg:px-10 xl:px-16">
          <Link href="/" aria-label="صفحه اصلی لودو" className="register-reveal register-d1 absolute right-6 top-6 text-[27px] font-black leading-none tracking-tight text-[#398BC5] lg:right-8 lg:top-7 lg:text-[30px]">
            LODO
          </Link>

          <div className="w-full max-w-[340px] pt-20 sm:pt-24 lg:pt-8">
            <div key={step} className="register-step">
              {step === "phone" && (
                <>
                  <div className="register-reveal register-d1 mb-6 text-right">
                    <h1 className="text-[20px] font-extrabold leading-8 text-[#222831]">ورود یا ثبت نام</h1>
                    <p className="mt-1 text-[10px] leading-5 text-[#92979D]">برای ادامه، شماره موبایل خود را وارد کنید.</p>
                  </div>

                  <form onSubmit={submitPhone} className="space-y-3">
                    <label className="register-reveal register-d2 block">
                      <span className="sr-only">شماره موبایل</span>
                      <span className="flex h-[43px] items-center gap-2 rounded-[9px] border border-[#E6E7E9] bg-white px-3 transition focus-within:border-[#8BBDE0] focus-within:ring-2 focus-within:ring-[#398BC5]/10">
                        <input
                          dir="rtl"
                          inputMode="numeric"
                          autoComplete="tel"
                          value={mobile}
                          onChange={(event) => { setMobile(normalizeMobile(event.target.value)); setError(""); }}
                          placeholder="شماره موبایل"
                          className="w-full bg-transparent text-right text-[10px] text-[#303741] outline-none placeholder:text-[#B5BAC0]"
                        />
                        {mobile.length === 11 && <CheckCircle2 size={14} className="text-emerald-500" />}
                      </span>
                    </label>

                    <div className="register-reveal register-d3 flex h-[43px] items-center gap-2 rounded-[9px] border border-[#E6E7E9] px-3 opacity-60">
                      <Phone size={14} className="text-[#7D858D]" />
                      <span className="text-[10px] text-[#A0A5AA]">ورود با کد تأیید پیامکی</span>
                    </div>

                    {error && <p role="alert" className="text-[10px] text-red-500">{error}</p>}

                    <div className="register-reveal register-d4 flex items-center justify-between border-b border-[#E8E8E8] pb-3 text-[9px] text-[#444B52]">
                      <span>رمز عبور خود را فراموش کردید؟</span>
                      <button type="button" onClick={() => setError("ورود با رمز عبور در این طرح غیرفعال است.")} className="font-semibold text-[#398BC5]">راهنمایی</button>
                    </div>

                    <div className="register-reveal register-d5 flex items-center justify-center gap-2 py-1 text-[9px] text-[#777E85]">
                      <span className="h-px flex-1 bg-[#E8E8E8]" />
                      یا ورود با
                      <span className="h-px flex-1 bg-[#E8E8E8]" />
                    </div>

                    <button type="button" onClick={() => setError("ورود با گوگل در نسخه نمایشی فعال نیست.")} className="register-reveal register-d5 flex h-[42px] w-full items-center justify-center gap-2 rounded-[9px] border border-[#E6E7E9] text-[10px] font-medium text-[#333A42] transition hover:bg-[#F8FAFC]">
                      <span className="text-[15px] font-bold text-[#4285F4]">G</span>
                      ثبت نام یا ورود با گوگل
                    </button>

                    <p className="register-reveal register-d6 text-center text-[8px] leading-5 text-[#9AA0A6]">
                      با ورود یا ثبت‌نام، قوانین و شرایط استفاده از لودو را می‌پذیرید.
                    </p>

                    <button disabled={busy} type="submit" className="register-reveal register-d6 flex h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#8ABBE0] text-[10px] font-semibold text-white transition hover:bg-[#398BC5] disabled:opacity-70">
                      {busy ? <LoaderCircle size={15} className="animate-spin" /> : <>تأیید و دریافت کد <ChevronLeft size={14} /></>}
                    </button>
                  </form>
                </>
              )}

              {step === "code" && (
                <>
                  <button type="button" onClick={backToPhone} className="register-reveal register-d1 mb-5 inline-flex items-center gap-2 text-[10px] font-semibold text-[#7C858D] hover:text-[#398BC5]">
                    <ArrowRight size={15} /> بازگشت و ویرایش شماره
                  </button>
                  <div className="register-reveal register-d2 mb-6">
                    <h1 className="text-[20px] font-extrabold leading-8 text-[#222831]">کد تأیید را وارد کنید</h1>
                    <p className="mt-1 text-[10px] leading-5 text-[#92979D]">کد ۶ رقمی برای شماره زیر ارسال شده است.</p>
                    <p dir="ltr" className="mt-2 text-left text-[12px] font-bold tracking-wider text-[#398BC5]">{mobile}</p>
                  </div>
                  <form onSubmit={submitCode} className="space-y-3">
                    <label className="register-reveal register-d3 block">
                      <span className="sr-only">کد تأیید</span>
                      <input ref={codeRef} dir="ltr" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code}
                        onChange={(event) => { setCode(event.target.value.replace(/\D/g, "").slice(0, 6)); setError(""); }}
                        placeholder="کد تأیید ۶ رقمی"
                        className="h-[48px] w-full rounded-[9px] border border-[#E6E7E9] text-center text-[17px] font-bold tracking-[0.55em] text-[#303741] outline-none transition focus:border-[#8BBDE0] focus:ring-2 focus:ring-[#398BC5]/10 placeholder:text-[10px] placeholder:font-normal placeholder:tracking-normal placeholder:text-[#B5BAC0]"
                      />
                    </label>
                    {error && <p role="alert" className="text-[10px] text-red-500">{error}</p>}
                    <button disabled={busy} type="submit" className="register-reveal register-d4 flex h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#8ABBE0] text-[10px] font-semibold text-white transition hover:bg-[#398BC5] disabled:opacity-70">
                      {busy ? <LoaderCircle size={15} className="animate-spin" /> : <>تأیید کد و ادامه <ChevronLeft size={14} /></>}
                    </button>
                  </form>
                  <div className="register-reveal register-d5 mt-5 flex items-center justify-between text-[9px]">
                    <span className="text-[#929BA5]">کد را دریافت نکردید؟</span>
                    <button type="button" disabled={seconds > 0 || busy} onClick={resendCode} className="font-semibold text-[#398BC5] disabled:text-[#ADB5BC]">
                      {busy ? "در حال ارسال..." : seconds > 0 ? `ارسال مجدد تا ${seconds} ثانیه` : "ارسال مجدد کد"}
                    </button>
                  </div>
                </>
              )}

              {step === "success" && (
                <div className="register-reveal register-d1 py-8 text-center">
                  <CheckCircle2 size={42} className="mx-auto text-emerald-500" />
                  <h1 className="mt-5 text-[20px] font-extrabold text-[#222831]">ورود با موفقیت انجام شد</h1>
                  <p className="mt-2 text-[10px] leading-5 text-[#92979D]">این مرحله صرفاً نمایشی است و هنوز به سرویس احراز هویت متصل نشده است.</p>
                  <button type="button" onClick={() => { setStep("phone"); setCode(""); }} className="mt-7 flex h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#8ABBE0] text-[10px] font-semibold text-white hover:bg-[#398BC5]">
                    بازگشت به ورود <ArrowLeft size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
