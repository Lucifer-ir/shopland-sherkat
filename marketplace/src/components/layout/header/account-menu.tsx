"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  UserRound,
  ShoppingBag,
  Heart,
  MapPin,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
} from "lucide-react";

const accountItems = [
  {
    label: "پروفایل و اطلاعات شخصی",
    description: "مشاهده و ویرایش اطلاعات",
    href: "/account/profile",
    icon: UserRound,
  },
  {
    label: "سفارش‌های من",
    description: "پیگیری و تاریخچه سفارش‌ها",
    href: "/account/orders",
    icon: ShoppingBag,
  },
  {
    label: "علاقه‌مندی‌ها",
    description: "محصولات ذخیره‌شده",
    href: "/account/favorites",
    icon: Heart,
  },
  {
    label: "آدرس‌های من",
    description: "مدیریت آدرس‌های ارسال",
    href: "/account/addresses",
    icon: MapPin,
  },
  {
    label: "اعلان‌ها",
    description: "پیام‌ها و اطلاع‌رسانی‌ها",
    href: "/account/notifications",
    icon: Bell,
  },
  {
    label: "تنظیمات حساب",
    description: "تنظیمات و امنیت حساب",
    href: "/account/settings",
    icon: Settings,
  },
];

export function AccountMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedWidth, setExpandedWidth] = useState(42);
  const menuRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);

  // این مقادیر را بعداً با اطلاعات کاربر از API جایگزین کن.
  const user = {
    firstName: "نام",
    lastName: "نام خانوادگی",
    mobile: "09xxxxxxxxx",
  };

  const fullName = `${user.firstName} ${user.lastName}`;

  useEffect(() => {
    if (!nameRef.current) return;

    // عرض دکمه متناسب با طول نام محاسبه می‌شود؛ آیکون اضافه‌ای کنار نام وجود ندارد.
    setExpandedWidth(Math.ceil(nameRef.current.scrollWidth + 40 + 24));
  }, [fullName]);

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={menuRef} className="relative z-50">
      <button
        type="button"
        aria-label="حساب کاربری"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
        style={{ width: isOpen ? `${expandedWidth}px` : "42px" }}
        className="relative flex h-[42px] items-center overflow-hidden rounded-full border-0 bg-[#F7F8FA] text-gray-700 transition-[width,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-gray-100"
      >
        <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full text-gray-700">
          <UserRound size={18} strokeWidth={1.8} />
        </span>

        <span
          ref={nameRef}
          className={`shrink-0 whitespace-nowrap pl-3 text-right text-[11px] font-semibold text-gray-700 transition-[opacity,transform] duration-300 delay-75 ${
            isOpen
              ? "translate-x-0 opacity-100"
              : "pointer-events-none translate-x-2 opacity-0"
          }`}
        >
          {fullName}
        </span>
      </button>

      <div
        aria-hidden={!isOpen}
        className={`absolute left-0 top-full z-50 mt-3 w-[min(340px,calc(100vw-32px))] origin-top-left transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible pointer-events-none -translate-y-2 scale-[0.98] opacity-0"
        }`}
      >
        <div className="overflow-hidden rounded-[20px] border border-[#E8EDF2] bg-white shadow-[0_20px_60px_rgba(15,35,55,0.14)]">
          <div className="border-b border-gray-100 bg-white p-4">
            <div className="relative flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F4F6F8] text-gray-600">
                <UserRound size={23} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-bold text-gray-800">
                  {fullName}
                </h3>
                <p dir="ltr" className="mt-1 text-left text-[11px] text-gray-500">
                  {user.mobile}
                </p>
              </div>
            </div>

          </div>

          <div className="p-2">
            {accountItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="group flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-[#F5F9FC]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4F6F8] text-gray-500 transition-colors group-hover:bg-[#E8F3FB] group-hover:text-[#398BC5]">
                    <Icon size={17} strokeWidth={1.8} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold text-gray-700 transition-colors group-hover:text-[#398BC5]">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-[9px] text-gray-400">
                      {item.description}
                    </span>
                  </span>

                  <ChevronRight size={15} className="shrink-0 text-gray-300 transition-all group-hover:translate-x-1 group-hover:text-[#398BC5]" />
                </Link>
              );
            })}
          </div>

          <div className="border-t border-gray-100 p-2">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-right transition-colors hover:bg-red-50"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-500">
                <LogOut size={17} />
              </span>
              <span className="text-[11px] font-semibold text-red-500">
                خروج از حساب کاربری
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
