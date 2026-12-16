
"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  ShoppingCart,
  PackageSearch,
  LoaderCircle,
  X,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
} from "lucide-react";

type CartItem = {
  id: number;
  title: string;
  shop: string;
  price: number;
  image: string | null;
  quantity: number;
  maxQuantity?: number;
  variant: string;
  color: string;
};

const initialCart: CartItem[] = [
  {
    id: 1,
    title: "چراغ LED یو اس بی مدل Flexible USB Light",
    shop: "فروشگاه دیجیتال",
    price: 139510,
    image: null,
    quantity: 1,
    maxQuantity: 1,
    variant: "نسخه استاندارد",
    color: "مشکی",
  },
  {
    id: 2,
    title: "ساعت هوشمند مدل Ultra",
    shop: "تک شاپ",
    price: 4850000,
    image: null,
    quantity: 1,
    maxQuantity: 5,
    variant: "سایز ۴۹ میلی‌متر",
    color: "تیتانیومی",
  },
];

const formatNumber = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price);

const formatPrice = (price: number) =>
  `${formatNumber(price)} تومان`;

export function CartMenu({ onOpen }: { onOpen?: () => void }) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCart);
  const [updatingItems, setUpdatingItems] = useState<number[]>([]);
  const [mounted, setMounted] = useState(false);

  const cartRef = useRef<HTMLDivElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  // بستن با کلیک بیرون از پنل
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;

      const clickedButton =
        cartRef.current?.contains(target) ?? false;

      const clickedMobilePanel =
        mobilePanelRef.current?.contains(target) ?? false;

      if (!clickedButton && !clickedMobilePanel) {
        setIsCartOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  // بستن با Escape
  useEffect(() => {
    if (!isCartOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsCartOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCartOpen]);

  // جلوگیری از اسکرول صفحه اصلی
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  const toggleCart = () => {
    onOpen?.();
    setIsCartOpen((current) => !current);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  // افزایش و کاهش تعداد
  const updateQuantity = async (id: number, amount: number) => {
    if (updatingItems.includes(id)) return;

    const item = cartItems.find((product) => product.id === id);

    if (!item) return;

    if (
      amount > 0 &&
      item.maxQuantity != null &&
      item.quantity >= item.maxQuantity
    ) {
      return;
    }

    if (amount < 0 && item.quantity <= 1) {
      removeCartItem(id);
      return;
    }

    setUpdatingItems((current) => [...current, id]);

    await new Promise((resolve) =>
      window.setTimeout(resolve, 650)
    );

    setCartItems((current) =>
      current.map((product) =>
        product.id === id
          ? {
              ...product,
              quantity: Math.max(1, product.quantity + amount),
            }
          : product
      )
    );

    setUpdatingItems((current) =>
      current.filter((itemId) => itemId !== id)
    );
  };

  // حذف محصول
  const removeCartItem = (id: number) => {
    if (updatingItems.includes(id)) return;

    setCartItems((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  // محتوای مشترک سبد خرید
  const cartPanelContent = (
    <div className="flex h-full max-h-[100dvh] flex-col overflow-hidden bg-white md:h-auto md:max-h-[min(520px,calc(100dvh-120px))] md:rounded-[20px] md:border md:border-[#E8EEF3] md:shadow-[0_18px_55px_rgba(32,75,105,0.16)]">

      {/* سربرگ */}
      <div className="flex shrink-0 items-center justify-between border-b border-[#EEF2F5] px-4 py-4 pt-[max(16px,env(safe-area-inset-top))] md:px-6 md:pb-4 md:pt-5">

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={closeCart}
            aria-label="بازگشت"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F7F9] text-[#526170] transition hover:bg-[#EAF4FB] hover:text-[#398BC5] md:hidden"
          >
            <ArrowRight size={19} />
          </button>

          <div>
            <h3 className="text-[14px] font-bold text-[#263746]">
              سبد خرید شما
            </h3>

            <span className="mt-1 block text-[10px] text-gray-400">
              {cartCount.toLocaleString("fa-IR")} کالا در سبد خرید
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={closeCart}
          aria-label="بستن سبد خرید"
          className="flex h-9 w-9 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
        >
          <X size={19} />
        </button>
      </div>

      {/* عنوان بخش محصولات */}
      <div className="flex shrink-0 items-center justify-between px-4 py-3 md:px-5">
        <span className="text-[11px] font-semibold text-[#526170]">
          محصولات انتخاب‌شده
        </span>

        <span className="text-[10px] text-gray-400">
          {cartItems.length.toLocaleString("fa-IR")} محصول
        </span>
      </div>

      {/* لیست محصولات */}
      {cartItems.length > 0 ? (
        <>
          <div className="min-h-0 flex-1 divide-y divide-[#EEF2F5] overflow-y-auto overscroll-contain px-4 md:px-5">
            {cartItems.map((item) => {
              const isUpdating = updatingItems.includes(item.id);

              return (
                <div
                  key={item.id}
                  className="relative flex gap-3 py-4 md:gap-4"
                >
                  {isUpdating && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/80">
                      <LoaderCircle
                        size={22}
                        className="animate-spin text-[#398BC5]"
                      />
                    </div>
                  )}

                  {/* تصویر محصول */}
                  <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F5F8FA] md:h-[84px] md:w-[84px]">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <PackageSearch
                        size={27}
                        className="text-gray-300"
                      />
                    )}
                  </div>

                  {/* اطلاعات محصول */}
                  <div className="min-w-0 flex-1">
                    <h4 className="line-clamp-2 text-[12px] font-semibold leading-6 text-[#263746]">
                      {item.title}
                    </h4>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">

                      {/* کنترل تعداد */}
                      <div className="flex flex-col items-center">
                        <div className="flex h-[34px] items-center rounded-full bg-[#F3F7FA] px-1">
                          <button
                            type="button"
                            aria-label="افزایش تعداد"
                            disabled={
                              isUpdating ||
                              (item.maxQuantity != null &&
                                item.quantity >= item.maxQuantity)
                            }
                            onClick={() =>
                              updateQuantity(item.id, 1)
                            }
                            className="flex h-8 w-8 items-center justify-center text-gray-400 transition hover:text-[#398BC5] disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <Plus size={15} />
                          </button>

                          <span className="min-w-[24px] text-center text-[12px] font-medium text-gray-800">
                            {item.quantity.toLocaleString("fa-IR")}
                          </span>

                          <button
                            type="button"
                            aria-label={
                              item.quantity === 1
                                ? "حذف محصول"
                                : "کاهش تعداد"
                            }
                            disabled={isUpdating}
                            onClick={() =>
                              updateQuantity(item.id, -1)
                            }
                            className="flex h-8 w-8 items-center justify-center text-gray-400 transition hover:text-[#398BC5] disabled:opacity-30"
                          >
                            {item.quantity === 1 ? (
                              <Trash2 size={14} />
                            ) : (
                              <Minus size={14} />
                            )}
                          </button>
                        </div>

                        {item.maxQuantity != null &&
                          item.quantity >= item.maxQuantity && (
                            <span className="mt-1 text-[9px] text-gray-400">
                              حداکثر موجودی
                            </span>
                          )}
                      </div>

                      {/* قیمت */}
                      <p className="shrink-0 text-[12px] font-bold text-[#263746]">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* خلاصه پرداخت */}
          <div className="shrink-0 border-t border-[#EAF0F4] bg-[#FBFCFD] px-4 pb-[max(18px,env(safe-area-inset-bottom))] pt-4 md:px-6 md:pb-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[11px] text-[#71808C]">
                مبلغ قابل پرداخت
              </span>

              <span className="text-[15px] font-bold text-[#263746]">
                {formatPrice(cartTotal)}
              </span>
            </div>

            <Link
              href="/cart"
              onClick={closeCart}
              className="flex h-[48px] w-full items-center justify-center rounded-xl bg-[#398BC5] text-[12px] font-semibold text-white shadow-[0_4px_12px_rgba(57,139,197,0.16)] transition hover:bg-[#287EB7]"
            >
              ثبت سفارش
            </Link>
          </div>
        </>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-5 py-8 text-center">
          <ShoppingCart size={34} className="mb-4 text-gray-300" />

          <h4 className="text-[13px] font-semibold text-gray-700">
            سبد خرید شما خالی است
          </h4>

          <p className="mt-2 text-[11px] text-gray-400">
            هنوز محصولی به سبد خرید اضافه نکرده‌اید.
          </p>

          <button
            type="button"
            onClick={closeCart}
            className="mt-5 text-[12px] font-medium text-[#398BC5]"
          >
            ادامه خرید
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div ref={cartRef} className="relative z-30" dir="rtl">

      {/* دکمه سبد خرید */}
      <button
        dir="ltr"
        type="button"
        onClick={toggleCart}
        aria-label="سبد خرید"
        aria-expanded={isCartOpen}
        className={`relative flex h-[42px] items-center justify-center overflow-visible rounded-full border border-[#398BC5] bg-gradient-to-r from-[#398BC5] via-[#4D9DD1] to-[#78B9E0] text-white shadow-[0_3px_12px_rgba(57,139,197,0.14)] transition-[width,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isCartOpen
            ? "w-[44px]"
            : "w-[82px] hover:shadow-[0_5px_18px_rgba(57,139,197,0.2)]"
        }`}
      >
        <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center">
          <ShoppingCart size={19} strokeWidth={1.9} />
        </span>

        <span
          className={`flex h-full shrink-0 items-center justify-center overflow-hidden transition-[width,opacity,margin] duration-500 ${
            isCartOpen
              ? "ml-0 w-0 opacity-0"
              : "ml-1 w-[34px] opacity-100"
          }`}
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-semibold text-[#398BC5]">
            {cartCount.toLocaleString("fa-IR")}
          </span>
        </span>

        <span
          className={`absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full border-2 border-white bg-[#287EB7] px-1 text-[9px] font-bold text-white transition-all duration-300 ${
            isCartOpen
              ? "scale-100 opacity-100"
              : "scale-50 opacity-0"
          }`}
        >
          {cartCount.toLocaleString("fa-IR")}
        </span>
      </button>

      {/* پنل دسکتاپ */}
      <div
        aria-hidden={!isCartOpen}
        className={`absolute left-0 top-full z-50 mt-3 hidden w-[min(460px,calc(100vw-28px))] origin-top-left transition-[opacity,transform,visibility] duration-300 md:block ${
          isCartOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        {cartPanelContent}
      </div>

      {/* پنل تمام صفحه موبایل */}
      {mounted &&
        isCartOpen &&
        createPortal(
          <div className="fixed inset-0 z-[9999] md:hidden">

            {/* پس‌زمینه */}
            <button
              type="button"
              aria-label="بستن سبد خرید"
              onClick={closeCart}
              className="absolute inset-0 bg-[#263746]/30"
            />

            {/* صفحه سبد خرید */}
            <div
              ref={mobilePanelRef}
              className="absolute inset-0 h-[100dvh] w-full animate-[cartFullScreen_300ms_cubic-bezier(0.22,1,0.36,1)] bg-white"
            >
              {cartPanelContent}
            </div>

            <style jsx global>{`
              @keyframes cartFullScreen {
                from {
                  opacity: 0.85;
                  transform: translateY(100%);
                }
                to {
                  opacity: 1;
                  transform: translateY(0);
                }
              }
            `}</style>
          </div>,
          document.body
        )}
    </div>
  );
}