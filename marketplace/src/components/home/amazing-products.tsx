"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/asset-path";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  LoaderCircle,
  Minus,
  Plus,
  Search,
  Share2,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";

type ProductOption = {
  label: string;
  value: string;
  color: string;
};

export type Product = {
  id: string;
  title: string;
  image: string;
  category: "iphone" | "samsung" | "xiaomi";
  price: string;
  oldPrice?: string;
  badge?: string;
  topBadge?: string;
  href: string;
  maxQuantity?: number;
  optionLabel?: string;
  options?: ProductOption[];
};

export const products: Product[] = [
  {
    id: "tv",
    title: "تلویزیون LED هوشمند دوو مدل ۵۵ اینچ",
    image: "/images/home/amazing_product/tv.png",
    category: "samsung",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "دیجیتال پلاس",
    href: "/products/daewoo-smart-tv",
    optionLabel: "انتخاب سایز",
    options: [
      { label: "۵۵ اینچ", value: "55", color: "#D8E0E8" },
      { label: "۶۵ اینچ", value: "65", color: "#AAB8C8" },
      { label: "۷۵ اینچ", value: "75", color: "#65788D" },
    ],
  },
  {
    id: "adapter",
    title: "آداپتور شارژر دیواری اپل مدل USB-C",
    image: "/images/home/amazing_product/adaptour.png",
    category: "iphone",
    price: "۲٬۹۴۹٬۰۰۰",
    oldPrice: "۳٬۴۰۰٬۰۰۰",
    badge: "پیشنهاد ویژه",
    href: "/products/apple-adapter",
    maxQuantity: 1,
  },
  {
    id: "ps5",
    title: "کنسول بازی سونی مدل PlayStation 5 Pro",
    image: "/images/home/amazing_product/ps5.png",
    category: "samsung",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "دیجیتال پلاس",
    href: "/products/playstation-5-pro",
    optionLabel: "انتخاب مدل",
    options: [
      { label: "دیجیتال", value: "digital", color: "#F5F5F5" },
      { label: "دیسک‌خور", value: "disc", color: "#C9D2DC" },
    ],
  },
  {
    id: "laptop",
    title: "لپ‌تاپ گیمینگ لنوو IdeaPad Gaming",
    image: "/images/home/amazing_product/laptob.png",
    category: "xiaomi",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "پیشنهاد ویژه",
    topBadge: "جدید",
    href: "/products/lenovo-ideapad-gaming",
    optionLabel: "انتخاب رنگ",
    options: [
      { label: "خاکستری", value: "gray", color: "#68717D" },
      { label: "مشکی", value: "black", color: "#20242A" },
      { label: "نقره‌ای", value: "silver", color: "#D8DDE2" },
    ],
  },
  {
    id: "laptop-repeat-1",
    title: "لپ‌تاپ گیمینگ لنوو IdeaPad Gaming",
    image: "/images/home/amazing_product/laptob.png",
    category: "xiaomi",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "پیشنهاد ویژه",
    topBadge: "جدید",
    href: "/products/lenovo-ideapad-gaming",
    optionLabel: "انتخاب رنگ",
    options: [
      { label: "خاکستری", value: "gray", color: "#68717D" },
      { label: "مشکی", value: "black", color: "#20242A" },
      { label: "نقره‌ای", value: "silver", color: "#D8DDE2" },
    ],
  },
  {
    id: "ps5-repeat-1",
    title: "کنسول بازی سونی مدل PlayStation 5 Pro",
    image: "/images/home/amazing_product/ps5.png",
    category: "samsung",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "دیجیتال پلاس",
    href: "/products/playstation-5-pro",
    optionLabel: "انتخاب مدل",
    options: [
      { label: "دیجیتال", value: "digital", color: "#F5F5F5" },
      { label: "دیسک‌خور", value: "disc", color: "#C9D2DC" },
    ],
  },
  {
    id: "tv-repeat-1",
    title: "تلویزیون LED هوشمند دوو مدل ۵۵ اینچ",
    image: "/images/home/amazing_product/tv.png",
    category: "samsung",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "دیجیتال پلاس",
    href: "/products/daewoo-smart-tv",
    optionLabel: "انتخاب سایز",
    options: [
      { label: "۵۵ اینچ", value: "55", color: "#D8E0E8" },
      { label: "۶۵ اینچ", value: "65", color: "#AAB8C8" },
      { label: "۷۵ اینچ", value: "75", color: "#65788D" },
    ],
  },
  {
    id: "adapter-repeat-1",
    title: "آداپتور شارژر دیواری اپل مدل USB-C",
    image: "/images/home/amazing_product/adaptour.png",
    category: "iphone",
    price: "۲٬۹۴۹٬۰۰۰",
    oldPrice: "۳٬۴۰۰٬۰۰۰",
    badge: "پیشنهاد ویژه",
    href: "/products/apple-adapter",
    maxQuantity: 1,
  },
  {
    id: "laptop-repeat-2",
    title: "لپ‌تاپ گیمینگ لنوو IdeaPad Gaming",
    image: "/images/home/amazing_product/laptob.png",
    category: "xiaomi",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "پیشنهاد ویژه",
    topBadge: "جدید",
    href: "/products/lenovo-ideapad-gaming",
    optionLabel: "انتخاب رنگ",
    options: [
      { label: "خاکستری", value: "gray", color: "#68717D" },
      { label: "مشکی", value: "black", color: "#20242A" },
      { label: "نقره‌ای", value: "silver", color: "#D8DDE2" },
    ],
  },
  {
    id: "tv-repeat-2",
    title: "تلویزیون LED هوشمند دوو مدل ۵۵ اینچ",
    image: "/images/home/amazing_product/tv.png",
    category: "samsung",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "پیشنهاد ویژه",
    href: "/products/daewoo-smart-tv",
  },
  {
    id: "ps5-repeat-2",
    title: "کنسول بازی سونی مدل PlayStation 5 Pro",
    image: "/images/home/amazing_product/ps5.png",
    category: "samsung",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "پیشنهاد ویژه",
    href: "/products/playstation-5-pro",
  },
  {
    id: "adapter-repeat-2",
    title: "آداپتور شارژر دیواری اپل مدل USB-C",
    image: "/images/home/amazing_product/adaptour.png",
    category: "iphone",
    price: "۲٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "پیشنهاد ویژه",
    href: "/products/apple-adapter",
  },
  {
    id: "laptop-repeat-3",
    title: "لپ‌تاپ گیمینگ لنوو IdeaPad Gaming",
    image: "/images/home/amazing_product/laptob.png",
    category: "xiaomi",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "پیشنهاد ویژه",
    href: "/products/lenovo-ideapad-gaming",
  },
  {
    id: "tv-repeat-3",
    title: "تلویزیون LED هوشمند دوو مدل ۵۵ اینچ",
    image: "/images/home/amazing_product/tv.png",
    category: "samsung",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "پیشنهاد ویژه",
    href: "/products/daewoo-smart-tv",
  },
  {
    id: "ps5-repeat-3",
    title: "کنسول بازی سونی مدل PlayStation 5 Pro",
    image: "/images/home/amazing_product/ps5.png",
    category: "samsung",
    price: "۲۰۰٬۹۴۹٬۰۰۰",
    oldPrice: "۲۲۰٬۰۰۰٬۰۰۰",
    badge: "پیشنهاد ویژه",
    href: "/products/playstation-5-pro",
  },
];

const filters = [
  { id: "iphone", label: "آیفون" },
  { id: "xiaomi", label: "شیائومی" },
  { id: "samsung", label: "سامسونگ" },
  { id: "all", label: "همه" },
] as const;

type CartState = {
  quantity: number;
  selectedOption?: string;
};

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onQuickView,
  archiveCard = false,
}: {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onQuickView: () => void;
  archiveCard?: boolean;
}) {
  const [cart, setCart] = useState<CartState>({ quantity: 0 });
  const [loading, setLoading] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [expandedQuantity, setExpandedQuantity] = useState(false);
  const [selectedOption, setSelectedOption] = useState<ProductOption | null>(null);
  const [shareCopied, setShareCopied] = useState(false);
  const collapseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isLimited = product.maxQuantity === 1;
  const hasOptions = Boolean(product.options?.length);

  useEffect(() => {
    return () => {
      if (collapseTimer.current) clearTimeout(collapseTimer.current);
    };
  }, []);

  const scheduleCollapse = () => {
    if (collapseTimer.current) clearTimeout(collapseTimer.current);
    collapseTimer.current = setTimeout(() => setExpandedQuantity(false), 2600);
  };

  const animateAdd = (option?: ProductOption) => {
    if (loading || cart.quantity > 0) return;
    if (collapseTimer.current) clearTimeout(collapseTimer.current);
    setLoading(true);
    setShowOptions(false);
    setSelectedOption(option ?? null);

    window.setTimeout(() => {
      setLoading(false);
      setCart({ quantity: 1, selectedOption: option?.value });

      setExpandedQuantity(!isLimited);
      if (!isLimited) scheduleCollapse();
    }, 550);
  };

  const removeFromCart = () => {
    if (loading) return;
    setLoading(true);
    window.setTimeout(() => {
      setCart({ quantity: 0 });
      setLoading(false);
      setExpandedQuantity(false);
      setSelectedOption(null);
    }, 350);
  };

  const changeQuantity = (delta: number) => {
    if (loading) return;
    if (delta < 0 && cart.quantity <= 1) {
      removeFromCart();
      return;
    }

    setCart((current) => ({
      ...current,
      quantity: Math.max(1, current.quantity + delta),
    }));
    setExpandedQuantity(true);
    scheduleCollapse();
  };

  const handleMainAction = () => {
    if (cart.quantity > 0) {
      if (isLimited) {
        removeFromCart();
      } else {
        setExpandedQuantity((value) => !value);
        scheduleCollapse();
      }
      return;
    }

    if (hasOptions) {
      setShowOptions((value) => !value);
    } else {
      animateAdd();
    }
  };

  return (
    <article className={`relative box-border flex h-[453px] ${archiveCard ? "w-full min-w-0 lg:w-[304px] lg:min-w-[304px]" : "w-[308px] min-w-[308px] sm:w-[302px] sm:min-w-[302px]"} shrink-0 snap-start flex-col rounded-[24px] bg-[#F3F5F7] p-2`} style={{ fontFamily: '"Dana", sans-serif' }}>
      <div className="relative h-[255px] shrink-0 overflow-hidden rounded-[20px] border-[1.22px] border-[#EAEAEA] bg-white p-2">
        <Link href={product.href} className="absolute inset-0">
          <Image
            src={assetPath(product.image)}
            alt={product.title}
            fill
            draggable={false}
            onDragStart={(event) => event.preventDefault()}
            sizes="292px"
            className="pointer-events-none select-none object-contain"
          />
        </Link>

        {product.topBadge && (
          <span className="absolute right-2 top-2 z-10 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#398BC5] to-[#176FA9] px-2.5 py-1 text-[13px] font-semibold leading-none text-white shadow-sm">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
            {product.topBadge}
          </span>
        )}

        <div className="absolute left-2 top-2 flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label={isFavorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
            aria-pressed={isFavorite}
            className={`flex h-7 w-7 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:scale-110 ${
              isFavorite ? "text-rose-500" : "text-[#7E8790]"
            }`}
          >
            <Heart size={14} fill={isFavorite ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            onClick={onQuickView}
            aria-label="مشاهده سریع محصول"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#7E8790] shadow-sm backdrop-blur transition hover:scale-110 hover:text-[#398BC5]"
          >
            <Search size={14} />
          </button>
          <button
            type="button"
            onClick={async () => {
              const url = new URL(product.href, window.location.origin).toString();
              if (navigator.share) {
                try { await navigator.share({ title: product.title, url }); } catch { return; }
              } else if (navigator.clipboard) {
                try {
                  await navigator.clipboard.writeText(url);
                  setShareCopied(true);
                  window.setTimeout(() => setShareCopied(false), 1800);
                } catch { /* clipboard permission unavailable */ }
              }
            }}
            aria-label="اشتراک‌گذاری محصول"
            title={shareCopied ? "لینک کپی شد" : "اشتراک‌گذاری محصول"}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#7E8790] shadow-sm backdrop-blur transition hover:scale-110 hover:text-[#398BC5]"
          >
            {shareCopied ? <Check size={14} /> : <Share2 size={14} />}
          </button>
        </div>


      </div>

      <div className="mt-2 flex min-h-6 items-center"><span className="rounded-md bg-[#EAF4FB] px-2 py-1 text-[13px] font-semibold leading-none text-[#398BC5]" style={{ fontFamily: '"Dana", sans-serif' }}>{product.badge}</span></div>
      <Link href={product.href} className="mt-1 block min-h-[48px] shrink-0 overflow-hidden">
        <h3 className="line-clamp-2 text-right text-[14px] font-semibold leading-[1] text-[#303B46] transition-colors group-hover:text-[#398BC5]" style={{ fontFamily: '"Dana", sans-serif' }}>
          {product.title}
        </h3>
        {selectedOption && cart.quantity > 0 && (
          <p className="mt-0.5 text-[8px] text-[#8B959F]">{selectedOption.label}</p>
        )}
      </Link>

      <div className="mt-auto flex items-end justify-between gap-2 border-t border-[#E6E9ED] pt-3">
        <div className="min-w-0 text-right">
          {product.oldPrice && <p className="text-right text-xs font-semibold leading-none text-[#A6ADB4] line-through" style={{ fontFamily: '"Dana", sans-serif' }}>{product.oldPrice}</p>}
          <p className="whitespace-nowrap text-right text-lg font-semibold leading-7 tabular-nums text-[#202833]" style={{ fontFamily: '"Dana", sans-serif' }}>
            {product.price} <span className="text-[10px] font-normal text-[#8B949D]" style={{ fontFamily: '"Dana", sans-serif' }}>تومان</span>
          </p>
        </div>
        <div className="relative flex min-h-8 items-center">
          {showOptions && hasOptions && cart.quantity === 0 && (
            <div className="absolute bottom-full left-0 z-30 mb-3 w-[min(250px,calc(100vw-64px))] rounded-xl border border-[#E8EDF1] bg-white p-3 shadow-[0_12px_32px_rgba(24,42,60,0.18)] animate-in fade-in slide-in-from-bottom-2 duration-200">
              <div className="mb-2 text-right text-[9px] font-bold text-[#34414D]">{product.optionLabel}</div>
              <div className="flex flex-wrap items-center justify-end gap-2">
                {product.options?.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    title={option.label}
                    onClick={() => animateAdd(option)}
                    className="flex items-center gap-1.5 rounded-full border border-[#E8EDF1] bg-white py-1 pl-2 pr-1 transition-colors duration-200 hover:border-[#398BC5] hover:bg-[#F3F9FD]"
                  >
                    <span className="h-5 w-5 rounded-full border border-black/10 shadow-inner" style={{ backgroundColor: option.color }} />
                    <span className="text-[8px] font-medium text-[#58636E]">{option.label}</span>
                  </button>
                ))}
              </div>
              <span className="absolute -bottom-1.5 left-3 h-3 w-3 rotate-45 border-b border-r border-[#E8EDF1] bg-white" />
            </div>
          )}
          {cart.quantity === 0 ? (
            <button
              type="button"
              onClick={handleMainAction}
              disabled={loading}
              aria-label={hasOptions ? "انتخاب ویژگی و افزودن به سبد" : "افزودن به سبد خرید"}
              className={`flex h-8 w-8 items-center justify-center rounded-full text-white shadow-[0_3px_8px_rgba(57,139,197,0.2)] transition-all duration-300 disabled:opacity-70 ${showOptions ? "rotate-45 bg-gradient-to-br from-[#F18B91] to-[#D94E5D]" : "rotate-0 bg-gradient-to-br from-[#55A9D7] to-[#287FB5]"}`}
            >
              {loading ? <LoaderCircle size={16} className="animate-spin" /> : <Plus size={17} />}
            </button>
          ) : isLimited ? (
            <>
            <Link
              href="/cart"
              aria-label="رفتن به سبد خرید"
              className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#43C99A] to-[#159B70] text-white md:hidden"
            >
              <ShoppingCart size={15} />
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full border border-white bg-[#263746] px-1 text-[8px] font-bold text-white">{cart.quantity}</span>
            </Link>
            <Link
              href="/cart"
              aria-label="رفتن به سبد خرید"
              className="relative hidden h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#43C99A] to-[#159B70] text-white transition-transform duration-200 active:scale-95 md:flex"
            >
              <ShoppingCart size={15} />
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 animate-in zoom-in items-center justify-center rounded-full border border-white bg-[#263746] px-1 text-[8px] font-bold text-white">{cart.quantity}</span>
            </Link>
            </>
          ) : (
            <>
            <Link
              href="/cart"
              aria-label="رفتن به سبد خرید"
              className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#43C99A] to-[#159B70] text-white md:hidden"
            >
              <ShoppingCart size={15} />
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full border border-white bg-[#263746] px-1 text-[8px] font-bold text-white">{cart.quantity}</span>
            </Link>
            <div
              className="group/quantity relative hidden flex-row-reverse items-center gap-1.5 md:flex"
              onMouseEnter={() => {
                if (collapseTimer.current) clearTimeout(collapseTimer.current);
                setExpandedQuantity(true);
              }}
              onMouseLeave={scheduleCollapse}
            >
              <Link
                href="/cart"
                aria-label="رفتن به سبد خرید"
                className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#43C99A] to-[#159B70] text-white transition-transform duration-200 active:scale-95"
              >
                <ShoppingCart size={15} />
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 animate-in zoom-in items-center justify-center rounded-full border border-white bg-[#263746] px-1 text-[8px] font-bold text-white">{cart.quantity}</span>
              </Link>

              <div className="flex h-8 w-0 items-center justify-between overflow-hidden rounded-full border-0 border-transparent bg-white px-0 opacity-0 transition-[width,opacity] duration-300 ease-out group-hover/quantity:w-[88px] group-hover/quantity:border group-hover/quantity:border-[#E6EBEF] group-hover/quantity:px-1 group-hover/quantity:opacity-100">
                <button
                  type="button"
                  onClick={() => changeQuantity(-1)}
                  aria-label={cart.quantity === 1 ? "حذف محصول از سبد" : "کاهش تعداد"}
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F3F5F7] text-[#66717C] opacity-0 transition-opacity duration-200 group-hover/quantity:opacity-100"
                >
                  {cart.quantity === 1 ? <Trash2 size={12} /> : <Minus size={13} />}
                </button>
                <span className="min-w-[14px] shrink-0 text-center text-[10px] font-bold tabular-nums text-[#34414D] opacity-0 transition-opacity duration-200 group-hover/quantity:opacity-100">{cart.quantity}</span>
                <button
                  type="button"
                  onClick={() => changeQuantity(1)}
                  aria-label="افزایش تعداد"
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF7F1] text-[#159B69] opacity-0 transition-opacity duration-200 group-hover/quantity:opacity-100"
                >
                  <Plus size={13} />
                </button>
              </div>
            </div>
            </>
          )}
        </div>

      </div>
    </article>
  );
}

export function AmazingProducts() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false });
  const suppressClick = useRef(false);

  const handleCarouselPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    // لمس و قلم را به اسکرول طبیعی مرورگر می‌سپاریم تا ورق‌زدن با انگشت روان باشد.
    if (event.pointerType === "touch" || event.pointerType === "pen") return;
    if (event.button !== 0) return;
    if ((event.target as HTMLElement).closest("button, input, textarea, select")) return;

    const element = carouselRef.current;
    if (!element) return;

    dragState.current = {
      active: true,
      startX: event.clientX,
      startScrollLeft: element.scrollLeft,
      moved: false,
    };
    suppressClick.current = false;
    element.setPointerCapture(event.pointerId);
  };

  const handleCarouselPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || event.pointerType === "pen") return;
    const element = carouselRef.current;
    if (!element || !dragState.current.active) return;

    const distance = event.clientX - dragState.current.startX;
    if (Math.abs(distance) > 5) dragState.current.moved = true;
    if (dragState.current.moved) {
      element.scrollLeft = dragState.current.startScrollLeft - distance;
    }
  };

  const handleCarouselPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || event.pointerType === "pen") return;
    const element = carouselRef.current;
    if (element?.hasPointerCapture(event.pointerId)) {
      element.releasePointerCapture(event.pointerId);
    }
    suppressClick.current = dragState.current.moved;
    dragState.current.active = false;
    if (suppressClick.current) {
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);
    }
  };

  const visibleProducts =
    activeFilter === "all"
      ? products
      : products.filter((product) => product.category === activeFilter);
  const showViewAllCard = visibleProducts.length > 14;
  const carouselProducts = visibleProducts.slice(0, showViewAllCard ? 14 : 15);

  const scrollCarousel = (direction: "previous" | "next") => {
    const element = carouselRef.current;
    if (!element) return;
    const firstCard = element.querySelector<HTMLElement>("[data-product-slide]");
    const distance = firstCard ? firstCard.getBoundingClientRect().width + (window.matchMedia("(min-width: 640px)").matches ? 16 : 12) : 320;
    element.scrollBy({ left: direction === "next" ? -distance : distance, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="amazing-products-title"
      dir="rtl"
      className="mx-auto w-full max-w-[1580px] px-4 pb-10 pt-2 sm:px-6 sm:pb-12 lg:px-8"
    >
      <div className="mb-4 flex flex-col gap-3 sm:mb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h2
            id="amazing-products-title"
            className="text-right text-[18px] font-bold leading-[1] text-[#202833] sm:text-[20px]" style={{ fontFamily: '"KalamehFaNum", sans-serif' }}
          >
            پیشنهادهای شگفت‌انگیز
          </h2>
          <div className="mt-2 flex items-center gap-2.5 sm:gap-3">
            <div className="flex shrink-0 items-center pr-1" dir="rtl" aria-label="بیش از ۱۵ فروشنده معتبر">
              <span className="relative z-50 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-white text-[9px] font-extrabold text-[#303944] shadow-[0_2px_8px_rgba(20,30,40,0.12)] sm:h-9 sm:w-9">+۱۰</span>
              <span className="relative z-40 -mr-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#E8AD18] text-[13px] font-black text-white shadow-sm sm:h-9 sm:w-9">✦</span>
              <span className="relative z-30 -mr-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#5652D9] text-[13px] font-black text-white shadow-sm sm:h-9 sm:w-9">◆</span>
              <span className="relative z-20 -mr-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#D92B8A] text-[13px] font-black text-white shadow-sm sm:h-9 sm:w-9">⌁</span>
              <span className="relative z-10 -mr-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#17191D] text-[13px] font-black text-white shadow-sm sm:h-9 sm:w-9">✦</span>
            </div>

            <div className="min-w-0 text-right">
              <p className="text-right text-[12px] font-bold leading-[1] text-[#303944]" style={{ fontFamily: '"Dana", sans-serif' }}>
                از ۱۵ فروشنده معتبر
              </p>
              <p className="mt-1 whitespace-nowrap text-right text-[10px] font-normal leading-4 text-[#9299A1]" style={{ fontFamily: '"Dana", sans-serif' }}>
                دسترسی به محصولات متنوع از فروشگاه‌های مختلف.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-[10px] flex w-full items-center justify-between gap-3 sm:justify-end">
          <div className="flex h-[50px] w-full items-center gap-0 rounded-[22px] border border-[#E8EAED] bg-[#F5F6F8] p-[4px] sm:h-auto sm:w-auto sm:gap-1 sm:rounded-full sm:border-0 sm:bg-[#F4F6F8] sm:p-1">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={activeFilter === filter.id}
                className={`flex h-full flex-1 items-center justify-center rounded-[17px] px-2 py-1 text-[14px] font-semibold leading-5 transition-all duration-300 sm:h-auto sm:flex-none sm:rounded-full sm:px-4 sm:py-2 ${
                  activeFilter === filter.id
                    ? "bg-white text-[#398BC5] shadow-sm"
                    : "text-[#737D87] hover:text-[#263746]"
                }`}
              >
                <span style={{ fontFamily: '"Dana", sans-serif' }}>{filter.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={carouselRef}
        onPointerDown={handleCarouselPointerDown}
        onPointerMove={handleCarouselPointerMove}
        onPointerUp={handleCarouselPointerUp}
        onPointerCancel={handleCarouselPointerUp}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (suppressClick.current) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
        className="amazing-products-track mx-0 flex w-full cursor-grab select-none snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-smooth touch-pan-x px-0 pb-2 active:cursor-grabbing sm:mx-3 sm:w-auto sm:gap-4 sm:px-3"
      >
        {carouselProducts.map((product, index) => (
          <div
            key={`${activeFilter}-${product.id}`}
            data-product-slide
            className="amazing-product-enter relative isolate box-border w-[308px] min-w-[308px] shrink-0 overflow-hidden sm:w-[302px] sm:min-w-[302px]"
            style={{ animationDelay: `${Math.min(index * 70, 560)}ms` }}
          >
            <ProductCard
              product={product}
              isFavorite={favorites.includes(product.id)}
              onToggleFavorite={() => setFavorites((current) => current.includes(product.id) ? current.filter((id) => id !== product.id) : [...current, product.id])}
              onQuickView={() => setQuickView(product)}
            />
          </div>
        ))}
        {showViewAllCard && (
          <div className="w-[72%] min-w-[72%] shrink-0 sm:w-[308px] sm:min-w-[308px]">
            <Link
              href="/products"
              aria-label="مشاهده همه پیشنهادها"
              className="group flex h-[420px] w-full flex-col items-center justify-center rounded-[18px] border border-[#E8EEF3] bg-[#F8FAFC] p-5 text-center transition-colors duration-300 hover:border-[#C8DCEB] hover:bg-[#F1F7FB] sm:h-[453px]"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#398BC5] transition-transform duration-300 group-hover:-translate-x-1">
                <ArrowLeft size={21} />
              </span>
              <span className="text-[13px] font-extrabold text-[#263746]">مشاهده همه</span>
              <span className="mt-2 text-[10px] leading-5 text-[#8996A1]">تمام پیشنهادهای ویژه</span>
            </Link>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <p className="text-[9px] text-[#9AA1A9]">برای جابه‌جایی محصولات از دکمه‌ها یا کشیدن اسلایدر استفاده کنید</p>
        <div className="flex items-center gap-2" dir="ltr">
          <button
            type="button"
            onClick={() => scrollCarousel("previous")}
            aria-label="اسلاید قبلی"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8EDF1] bg-white text-[#687783] transition-colors hover:border-[#398BC5] hover:text-[#398BC5]"
          >
            <ArrowLeft size={15} />
          </button>
          <button
            type="button"
            onClick={() => scrollCarousel("next")}
            aria-label="اسلاید بعدی"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E8EDF1] bg-white text-[#687783] transition-colors hover:border-[#398BC5] hover:text-[#398BC5]"
          >
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {quickView && (
        <div
          className="fixed inset-0 z-[300] flex items-center justify-center bg-[#111827]/45 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="مشاهده سریع محصول"
          onClick={() => setQuickView(null)}
        >
          <div
            className="relative w-full max-w-[420px] rounded-2xl bg-white p-5 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuickView(null)}
              aria-label="بستن"
              className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F5F7] text-[#66717C]"
            >
              <X size={16} />
            </button>
            <div className="relative mx-auto h-[190px] w-full">
              <Image src={assetPath(quickView.image)} alt={quickView.title} fill className="object-contain" />
            </div>
            <h3 className="mt-3 text-[13px] font-bold text-[#263746]">{quickView.title}</h3>
            <p className="mt-2 text-[18px] font-semibold text-[#202833]" style={{ fontFamily: '"Dana", sans-serif' }}>{quickView.price} تومان</p>
            <div className="mt-4 flex gap-2">
              <Link
                href={quickView.href}
                className="flex flex-1 items-center justify-center rounded-xl bg-gradient-to-br from-[#55A9D7] to-[#287FB5] px-4 py-3 text-[11px] font-semibold text-white transition hover:brightness-105"
              >
                مشاهده محصول
              </Link>
              <button
                type="button"
                onClick={() => setQuickView(null)}
                className="flex items-center justify-center rounded-xl bg-[#F1F5F8] px-4 text-[10px] font-semibold text-[#66717C]"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .amazing-products-track {
          scrollbar-width: none;
          touch-action: pan-x pan-y;
          -webkit-overflow-scrolling: touch;
          -ms-overflow-style: none;
        }
        .amazing-products-track::-webkit-scrollbar { display: none; }
        .amazing-product-enter {
          flex: 0 0 auto;
          animation: amazingProductReveal 560ms cubic-bezier(.2,.75,.25,1) both;
        }
        @keyframes amazingProductReveal {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .amazing-product-enter { animation: none !important; }
        }
      `}</style>
    </section>
  );
}
