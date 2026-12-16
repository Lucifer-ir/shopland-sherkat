
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AccountMenu } from "./account-menu";
import { CartMenu } from "./cart-menu";
import { SearchMenu } from "./search-menu";
import {
  MessagesSquare,
  Menu,
  X,
  ChevronLeft,
  ArrowRight,
} from "lucide-react";

import {
  categories,
  CategoryIcon,
} from "./header-navigation";

type HeaderTopProps = {
  onMobileMenuChange?: (open: boolean) => void;
};

export function HeaderTop({
  onMobileMenuChange,
}: HeaderTopProps) {
  const [searchCloseSignal, setSearchCloseSignal] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMobileCategory, setActiveMobileCategory] = useState<number | null>(null);

  const activeCategory =
    activeMobileCategory !== null
      ? categories[activeMobileCategory]
      : null;

  const openMobileMenu = () => {
    setMobileMenuOpen(true);
    onMobileMenuChange?.(true);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setActiveMobileCategory(null);
    onMobileMenuChange?.(false);
  };

  const openCategory = (index: number) => {
    setActiveMobileCategory(index);
  };

  const goBackToCategories = () => {
    setActiveMobileCategory(null);
  };

  // جلوگیری از اسکرول صفحه اصلی هنگام باز بودن منوی موبایل
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // بستن منو با کلید Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <div dir="rtl" className="relative w-full">

      {/* هدر اصلی */}
      <div className="flex min-h-[68px] items-center justify-between gap-3 py-3 md:grid md:min-h-[76px] md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-6">

        {/* ستون اول: لوگو و منوی موبایل */}
        <div className="flex min-w-0 items-center gap-3 md:gap-5">

          <button
            type="button"
            aria-label={mobileMenuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={mobileMenuOpen}
            onClick={openMobileMenu}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7F8FA] text-[#454B54] transition-colors duration-200 hover:bg-[#EDF4F9] hover:text-[#398BC5] md:hidden"
          >
            <Menu size={21} strokeWidth={1.8} />
          </button>

          <Link
            href="/"
            aria-label="صفحه اصلی LODO"
            className="shrink-0"
            onClick={closeMobileMenu}
          >
            <span className="text-[27px] font-black leading-none tracking-tight text-[#398BC5] md:text-[30px]">
              LODO
            </span>
          </Link>
        </div>

        {/* ستون دوم: جستجوی دسکتاپ */}
        <div className="hidden min-w-0 w-full max-w-[560px] justify-self-center md:block">
          <SearchMenu closeSignal={searchCloseSignal} />
        </div>

        {/* ستون سوم: دکمه‌های کاربری */}
        <div
          dir="ltr"
          className="flex shrink-0 items-center justify-end gap-2 md:gap-2.5"
        >
          <CartMenu
            onOpen={() => setSearchCloseSignal((value) => value + 1)}
          />

          <div className="hidden md:block">
            <AccountMenu />
          </div>

          <Link
            href="/support"
            aria-label="گفتگو و راهنما"
            dir="rtl"
            className="hidden h-[38px] items-center gap-1.5 rounded-full bg-[#F7F8FA] px-3 text-[11px] font-normal text-gray-700 transition hover:bg-gray-100 hover:text-[#398BC5] md:flex"
          >
            <MessagesSquare size={17} strokeWidth={1.8} />
            <span className="whitespace-nowrap">
              گفتگو و راهنما
            </span>
          </Link>
        </div>
      </div>

      {/* جستجوی مستقل موبایل */}
      <div className="w-full pb-3 md:hidden">
        <SearchMenu closeSignal={searchCloseSignal} />
      </div>

      {/* منوی تمام صفحه موبایل */}
      <div
        className={`fixed inset-0 z-[9999] bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          mobileMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none translate-y-3 opacity-0"
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="flex h-full flex-col">

          {/* سربرگ منو */}
          <div className="flex h-[60px] shrink-0 items-center justify-between border-b border-[#EEF0F2] px-4">

            <div className="flex items-center gap-3">
              {activeCategory ? (
                <button
                  type="button"
                  onClick={goBackToCategories}
                  aria-label="بازگشت به دسته‌بندی‌ها"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F7F9] text-[#454B54] transition-colors hover:bg-[#EAF4FB] hover:text-[#398BC5]"
                >
                  <ArrowRight size={19} />
                </button>
              ) : null}

              <span className="text-[23px] font-black tracking-tight text-[#398BC5]">
                LODO
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[12px] font-medium text-[#626873]">
                {activeCategory ? activeCategory.name : "دسته‌بندی محصولات"}
              </span>

              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="بستن منو"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F7F9] text-[#454B54] transition-all duration-200 hover:bg-[#FDEEEE] hover:text-red-500"
              >
                <X size={20} strokeWidth={1.8} />
              </button>
            </div>
          </div>

          {/* محتوای منو */}
          <div className="relative min-h-0 flex-1 overflow-hidden">

            {/* صفحه اول: دسته‌بندی‌ها */}
            <div
              className={`absolute inset-0 overflow-y-auto overscroll-contain transition-all duration-300 ease-in-out ${
                activeCategory === null
                  ? "translate-x-0 opacity-100"
                  : "pointer-events-none translate-x-[-25px] opacity-0"
              }`}
            >
              <div className="px-4 py-3">

                <div className="mb-3">
                  <h2 className="text-[14px] font-bold text-[#303741]">
                    دسته‌بندی محصولات
                  </h2>

                  <p className="mt-1 text-[10px] text-[#929BA5]">
                    دسته موردنظر خود را انتخاب کنید.
                  </p>
                </div>

                {/* کارت‌های دسته‌بندی */}
                <div className="grid grid-cols-2 gap-2.5">
                  {categories.map((category, index) => (
                    <button
                      key={category.name}
                      type="button"
                      onClick={() => openCategory(index)}
                      className="group flex h-[76px] min-w-0 items-center justify-between gap-2 rounded-xl border border-[#EEF0F2] bg-white px-2.5 py-2 text-right transition-all duration-200 hover:border-[#B9D9EF] hover:bg-[#F6FAFD] active:scale-[0.98]"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#F0F7FC] text-[#398BC5] transition-colors duration-200 group-hover:bg-[#398BC5] group-hover:text-white">
                          <CategoryIcon type={category.icon} />
                        </span>

                        <span className="line-clamp-2 text-[10px] font-semibold leading-5 text-[#454B54]">
                          {category.name}
                        </span>
                      </span>

                      <ChevronLeft
                        size={14}
                        className="shrink-0 text-[#A0A7B0] transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-[#398BC5]"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* دسترسی‌های پایین */}
              <div className="mx-4 mb-5 mt-2 border-t border-[#EEF0F2] pt-3">
                <Link
                  href="/support"
                  onClick={closeMobileMenu}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[11px] text-[#525B67] transition-colors hover:bg-[#F5F7F9] hover:text-[#398BC5]"
                >
                  <MessagesSquare size={17} />
                  گفتگو و راهنما
                </Link>

                <Link
                  href="#"
                  onClick={closeMobileMenu}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[11px] font-semibold text-[#398BC5] transition-colors hover:bg-[#F0F7FC]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF4FB]">
                    <ArrowRight size={17} />
                  </span>
                  فروشنده شوید
                </Link>
              </div>
            </div>

            {/* صفحه دوم: زیرمجموعه‌های دسته */}
            <div
              className={`absolute inset-0 overflow-y-auto overscroll-contain bg-white transition-all duration-300 ease-in-out ${
                activeCategory !== null
                  ? "translate-x-0 opacity-100"
                  : "pointer-events-none translate-x-[-25px] opacity-0"
              }`}
            >
              {activeCategory && (
                <div className="px-4 py-4">

                  {/* عنوان دسته */}
                  <div className="mb-5 flex items-center gap-3 rounded-xl bg-[#F5F9FC] p-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E5F2FB] text-[#398BC5]">
                      <CategoryIcon type={activeCategory.icon} />
                    </span>

                    <div className="min-w-0">
                      <h2 className="text-[13px] font-bold text-[#303741]">
                        {activeCategory.title}
                      </h2>

                      <p className="mt-1 text-[10px] text-[#929BA5]">
                        محصولات این دسته‌بندی
                      </p>
                    </div>
                  </div>

                  {/* ستون‌های زیرمجموعه */}
                  <div className="space-y-6">
                    {activeCategory.columns.map((column) => (
                      <section key={column.title}>
                        <h3 className="mb-3 flex items-center gap-2 text-[11px] font-bold text-[#303741]">
                          <span className="h-4 w-[3px] rounded-full bg-[#398BC5]" />
                          {column.title}
                        </h3>

                        <div className="grid grid-cols-2 gap-2">
                          {column.items.map((item) => (
                            <Link
                              key={item}
                              href="#"
                              onClick={closeMobileMenu}
                              className="flex min-h-[40px] items-center justify-between gap-2 rounded-lg bg-[#F8F9FA] px-3 text-[10px] text-[#68717D] transition-all duration-200 hover:bg-[#EDF5FB] hover:text-[#398BC5]"
                            >
                              <span>{item}</span>

                              <ChevronLeft
                                size={13}
                                className="shrink-0 text-[#AAB1B9]"
                              />
                            </Link>
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>

                  {/* مشاهده همه */}
                  <Link
                    href="#"
                    onClick={closeMobileMenu}
                    className="mt-7 flex h-11 items-center justify-center gap-2 rounded-xl bg-[#398BC5] text-[11px] font-semibold text-white transition-colors hover:bg-[#2875AA]"
                  >
                    مشاهده همه محصولات
                    <ChevronLeft size={16} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
