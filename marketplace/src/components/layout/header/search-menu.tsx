"use client";

import { useEffect, useRef, useState } from "react";
import type { DragEvent, FormEvent } from "react";
import Link from "next/link";
import {
  Camera, Search, ShoppingCart, Clock3, TrendingUp, UploadCloud,
  ImagePlus, X, Image as ImageIcon, LoaderCircle, PackageSearch,
  ChevronLeft, Store,
} from "lucide-react";

type SearchMode = "text" | "image";

type SearchProduct = {
  id: number;
  title: string;
  price: number;
  image: string | null;
  shop: string;
};

type SearchMenuProps = { closeSignal: number };

const searchableProducts: SearchProduct[] = [
  { id: 1, title: "گوشی موبایل سامسونگ Galaxy A55", price: 18500000, image: null, shop: "فروشگاه دیجیتال" },
  { id: 2, title: "گوشی سامسونگ Galaxy S24 Ultra", price: 68900000, image: null, shop: "موبایل سنتر" },
  { id: 3, title: "هدفون بلوتوثی سامسونگ Buds FE", price: 3200000, image: null, shop: "صوتی تصویری پلاس" },
  { id: 4, title: "لپ‌تاپ ایسوس Vivobook", price: 42500000, image: null, shop: "فروشگاه لپ‌تاپ" },
  { id: 5, title: "ساعت هوشمند سامسونگ Galaxy Watch", price: 8900000, image: null, shop: "تک شاپ" },
  { id: 6, title: "اسپیکر بلوتوثی قابل حمل", price: 2100000, image: null, shop: "صوتی پلاس" },
  { id: 7, title: "آیفون 16 پرو", price: 98500000, image: null, shop: "اپل استور" },
  { id: 8, title: "کنسول بازی پلی استیشن 5", price: 36500000, image: null, shop: "گیم سنتر" },
];

function normalizeSearchText(value: string) {
  return value.toLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\\s+/g, " ").trim();
}

const recentSearches = [
  "گوشی سامسونگ",
  "هدفون بلوتوثی",
  "لپ‌تاپ",
  "ساعت هوشمند",
];

const popularSearches = [
  "آیفون",
  "لوازم جانبی موبایل",
  "کنسول بازی",
  "اسپیکر بلوتوثی",
  "مانیتور",
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price) + " تومان";

export function SearchMenu({ closeSignal }: SearchMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    if (closeSignal > 0) setIsOpen(false);
  }, [closeSignal]);

  const [mode, setMode] = useState<SearchMode>("text");
  const [query, setQuery] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const [results, setResults] = useState<SearchProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchError, setSearchError] = useState("");


  const uploadRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const normalizedQuery = query.trim();
  const hasValidQuery = normalizedQuery.length >= 4;



  const openSearch = () => {
    setMode("text");
    setIsOpen(true);
  };

  const openImageSearch = () => {
    setMode("image");
    setIsOpen(true);
  };

  const closeSearch = () => setIsOpen(false);

  const clearSearch = () => {
    setQuery("");
    setResults([]);
    setSearchError("");
    setIsLoading(false);
    setMode("text");
    setIsOpen(true);
    searchInputRef.current?.focus();
  };

  const selectSearch = (value: string) => {
    setQuery(value);
    setMode("text");
    setIsOpen(true);
    searchInputRef.current?.focus();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (hasValidQuery) setIsOpen(true);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Static client-side search (compatible with GitHub Pages)
  useEffect(() => {
    if (!hasValidQuery || mode !== "text") {
      setResults([]);
      setIsLoading(false);
      setSearchError("");
      return;
    }

    setIsLoading(true);
    setSearchError("");
    const timeout = window.setTimeout(() => {
      const normalized = normalizeSearchText(normalizedQuery);
      const matches = searchableProducts.filter((product) =>
        normalizeSearchText(product.title).includes(normalized)
      );
      setResults(matches);
      setIsLoading(false);
    }, 350);

    return () => window.clearTimeout(timeout);
  }, [normalizedQuery, hasValidQuery, mode]);

  // IMAGE SEARCH

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();

    const file = event.dataTransfer.files?.[0];

    if (file && file.type.startsWith("image/")) {
      setSelectedImage(file);
      openImageSearch();
    }
  };

  const handleImageChange = (file: File | null) => {
    if (file && file.type.startsWith("image/")) {
      setSelectedImage(file);
      openImageSearch();
    }
  };

  const removeSelectedImage = () => {
    setSelectedImage(null);
    if (uploadRef.current) uploadRef.current.value = "";
    if (cameraRef.current) cameraRef.current.value = "";
  };

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="بستن جستجو"
          onClick={closeSearch}
          className="fixed inset-0 z-40 cursor-default bg-black/25 backdrop-blur-[1px]"
        />
      )}


      <div className="relative z-50 min-w-0 flex-1 md:w-[380px] md:flex-none lg:w-[430px]">
            <form
              role="search"
              onSubmit={handleSubmit}
              className="relative z-20 flex h-[42px] w-full items-center rounded-full border border-[#F0F1F3] bg-[#F7F8FA] px-3 transition-colors duration-200 focus-within:border-[#398BC5]/40"
            >
              <button
                type="button"
                aria-label="جستجوی تصویری"
                onClick={openImageSearch}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                  mode === "image" && isOpen
                    ? "bg-blue-100 text-[#398BC5]"
                    : "text-gray-600 hover:bg-gray-200 hover:text-[#398BC5]"
                }`}
              >
                <Camera size={18} strokeWidth={1.8} />
              </button>

              <input
                ref={searchInputRef}
                type="text"
                name="q"
                autoComplete="off"
                value={query}
                onFocus={openSearch}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setMode("text");
                  setIsOpen(true);
                }}
                placeholder={
                  mode === "image" && isOpen
                    ? "جستجوی تصویری فعال است..."
                    : "به دنبال چه محصولی هستید؟"
                }
                className="h-full min-w-0 flex-1 bg-transparent px-2 text-right text-[11px] text-gray-700 outline-none placeholder:text-gray-400 sm:text-xs"
              />

              <button
                type={hasValidQuery ? "button" : "submit"}
                aria-label={hasValidQuery ? "پاک کردن جستجو" : "جستجو"}
                onClick={hasValidQuery ? clearSearch : undefined}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-200 hover:text-[#398BC5]"
              >
                {hasValidQuery ? <X size={18} /> : <Search size={19} />}
              </button>
            </form>

            {/* SEARCH PANEL */}

            <div
              aria-hidden={!isOpen}
              className={`absolute right-0 top-full z-30 mt-2 w-full transition-[opacity,visibility] duration-200 ${
                isOpen
                  ? "visible opacity-100"
                  : "invisible pointer-events-none opacity-0"
              }`}
            >
              <div className={`grid overflow-hidden rounded-[20px] border border-[#E9EDF1] bg-white shadow-[0_15px_40px_rgba(0,0,0,0.10)] transition-[grid-template-rows] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="min-h-0 overflow-hidden">
                  <div className="p-4 sm:p-5">
                    {mode === "text" && (
                      <>
                        {hasValidQuery ? (
                          <>
                            <div className="mb-4 flex items-center justify-between gap-3">
                              <div>
                                <h3 className="text-sm font-bold text-gray-800">نتایج جستجو</h3>
                                <p className="mt-1 text-[11px] text-gray-400">
                                  محصولات مرتبط با «{normalizedQuery}»
                                </p>
                              </div>
                              {isLoading ? (
                                <LoaderCircle size={18} className="animate-spin text-[#398BC5]" />
                              ) : (
                                <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] text-[#398BC5]">
                                  {results.length.toLocaleString("fa-IR")} محصول
                                </span>
                              )}
                            </div>

                            <div className="mb-3 border-t border-gray-100" />

                            {isLoading && results.length === 0 && (
                              <div className="space-y-3">
                                {[1, 2, 3].map((item) => (
                                  <div key={item} className="flex items-center gap-3">
                                    <div className="h-[62px] w-[62px] animate-pulse rounded-xl bg-gray-100" />
                                    <div className="flex-1 space-y-2">
                                      <div className="h-3 w-3/4 animate-pulse rounded-full bg-gray-100" />
                                      <div className="h-2.5 w-1/3 animate-pulse rounded-full bg-gray-100" />
                                      <div className="h-3 w-1/2 animate-pulse rounded-full bg-gray-100" />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}

                            {!isLoading && searchError && (
                              <div className="rounded-xl bg-red-50 p-5 text-center text-xs text-red-500">
                                {searchError}
                              </div>
                            )}

                            {!searchError && results.length > 0 && (
                              <div className="max-h-[390px] space-y-1 overflow-y-auto pr-1">
                                {results.map((product) => (
                                  <Link
                                    key={product.id}
                                    href={`/product/${product.id}`}
                                    onClick={closeSearch}
                                    className="group flex items-center gap-3 rounded-xl border border-transparent p-2.5 transition-all hover:border-[#E8F1F8] hover:bg-[#F7FAFD]"
                                  >
                                    <div className="flex h-[66px] w-[66px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-[#F7F8FA]">
                                      {product.image ? (
                                        <img src={product.image} alt={product.title} className="h-full w-full object-cover" />
                                      ) : (
                                        <PackageSearch size={25} className="text-gray-300" />
                                      )}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <p className="truncate text-xs font-semibold text-gray-800 group-hover:text-[#398BC5]">{product.title}</p>
                                      <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-gray-400">
                                        <Store size={12} />
                                        <span className="truncate">{product.shop}</span>
                                      </div>
                                      <p className="mt-2 text-xs font-bold text-[#398BC5]">{formatPrice(product.price)}</p>
                                    </div>
                                    <ChevronLeft size={17} className="shrink-0 text-gray-300" />
                                  </Link>
                                ))}
                              </div>
                            )}

                            {!isLoading && !searchError && results.length === 0 && (
                              <div className="flex min-h-[150px] flex-col items-center justify-center gap-3 text-center">
                                <PackageSearch size={30} className="text-gray-300" />
                                <p className="text-xs font-semibold text-gray-700">محصولی پیدا نشد</p>
                                <p className="text-[10px] text-gray-400">عبارت دیگری را جستجو کن.</p>
                              </div>
                            )}
                          </>
                        ) : (
                          <>
                            <section className="mb-5">
                              <div className="mb-3 flex items-center justify-between">
                                <h3 className="text-sm font-semibold text-gray-800">جستجوهای اخیر</h3>
                                <Clock3 size={16} className="text-gray-400" />
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {recentSearches.map((item) => (
                                  <button key={item} type="button" onClick={() => selectSearch(item)} className="rounded-full bg-[#F5F6F8] px-3 py-2 text-[11px] text-gray-600 hover:bg-blue-50 hover:text-[#398BC5]">
                                    {item}
                                  </button>
                                ))}
                              </div>
                            </section>

                            <div className="mb-5 border-t border-gray-100" />

                            <section className="mb-5">
                              <div className="mb-3 flex items-center justify-between">
                                <h3 className="text-sm font-semibold text-gray-800">جستجوهای پرطرفدار</h3>
                                <TrendingUp size={17} className="text-[#398BC5]" />
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {popularSearches.map((item, index) => (
                                  <button key={item} type="button" onClick={() => selectSearch(item)} className="flex items-center gap-2 rounded-full border border-gray-100 px-3 py-2 text-[11px] text-gray-600 hover:border-blue-200 hover:bg-blue-50 hover:text-[#398BC5]">
                                    <span className="text-[10px] text-gray-400">{index + 1}</span>
                                    {item}
                                  </button>
                                ))}
                              </div>
                            </section>

                            <Link href="/offers" onClick={closeSearch} className="group relative flex min-h-[105px] items-center justify-between overflow-hidden rounded-xl bg-gradient-to-l from-[#DCEFFC] via-[#EDF6FC] to-[#F4F9FD] px-5 py-4">
                              <div className="relative z-10">
                                <span className="mb-2 block text-[10px] font-medium text-[#398BC5]">پیشنهادهای ویژه LODO</span>
                                <h4 className="text-sm font-bold text-gray-800">خرید هوشمندانه، انتخاب بهتر</h4>
                                <span className="mt-2 inline-flex text-[10px] text-gray-500 group-hover:text-[#398BC5]">مشاهده پیشنهادها</span>
                              </div>
                              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/80 text-[#398BC5]">
                                <ShoppingCart size={30} />
                              </div>
                            </Link>
                          </>
                        )}
                      </>
                    )}

                    {/* IMAGE SEARCH */}

                    {mode === "image" && (
                      <div>
                        <div className="mb-4 flex items-center justify-between">
                          <div>
                            <h3 className="text-sm font-bold text-gray-800">جستجو با تصویر</h3>
                            <p className="mt-1 text-[11px] text-gray-400">تصویر محصول موردنظرت رو انتخاب کن</p>
                          </div>
                          <button type="button" onClick={closeSearch} className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-gray-500">
                            <X size={17} />
                          </button>
                        </div>

                        <input ref={uploadRef} type="file" accept="image/*" className="hidden" onChange={(event) => handleImageChange(event.target.files?.[0] ?? null)} />
                        <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={(event) => handleImageChange(event.target.files?.[0] ?? null)} />

                        <div onDragOver={(event) => event.preventDefault()} onDrop={handleDrop} className="flex min-h-[150px] flex-col items-center justify-center rounded-xl border border-dashed border-[#B8D7EB] bg-[#F7FBFE] p-5 text-center">
                          {selectedImage ? (
                            <>
                              <ImageIcon size={30} className="mb-3 text-[#398BC5]" />
                              <p className="max-w-full truncate text-xs font-medium text-gray-700">{selectedImage.name}</p>
                              <button type="button" onClick={removeSelectedImage} className="mt-3 text-[11px] text-red-500">حذف تصویر</button>
                            </>
                          ) : (
                            <>
                              <UploadCloud size={32} className="mb-3 text-[#398BC5]" />
                              <p className="text-xs font-semibold text-gray-700">تصویرت رو اینجا رها کن</p>
                              <p className="mt-2 text-[10px] text-gray-400">یا از طریق دکمه زیر انتخاب کن</p>
                            </>
                          )}
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3">
                          <button type="button" onClick={() => uploadRef.current?.click()} className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#398BC5] text-xs font-medium text-white">
                            <ImagePlus size={17} /> آپلود تصویر
                          </button>
                          <button type="button" onClick={() => cameraRef.current?.click()} className="flex h-11 items-center justify-center gap-2 rounded-lg border border-gray-200 text-xs font-medium text-gray-700">
                            <Camera size={17} /> گرفتن عکس
                          </button>
                        </div>
                        <p className="mt-3 text-center text-[10px] text-gray-400">فرمت‌های مجاز: JPG، PNG و WEBP</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
    </>
  );
}
