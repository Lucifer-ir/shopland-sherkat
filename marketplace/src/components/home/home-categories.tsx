import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { assetPath } from "@/lib/asset-path";

const categories = [
  {
    id: "mobile",
    title: "موبایل و دیجیتال",
    description: "تکنولوژی در دستان تو",
    image: "/images/home/category/موبایل.png",
    href: "/categories/mobile",
    order: "order-1 md:order-1",
  },
  {
    id: "beauty",
    title: "زیبایی و سلامت",
    description: "مراقبت بهداشتی و زیبایی",
    image: "/images/home/category/آرایشی.png",
    href: "/categories/beauty",
    order: "order-2 md:order-8",
  },
  {
    id: "fashion",
    title: "مد و پوشاک",
    description: "استایل جذاب تو با ما",
    image: "/images/home/category/مد-و-پوشاک.png",
    href: "/categories/fashion",
    order: "order-3 md:order-2",
  },
  {
    id: "home",
    title: "خانه و آشپزخانه",
    description: "زیبایی و راحتی در خانه",
    image: "/images/home/category/ماشین-لباسشویی.png",
    href: "/categories/home",
    order: "order-4 md:order-3",
  },
  {
    id: "supermarket",
    title: "سوپرمارکت",
    description: "خرید روزمره، آسان و همیشگی",
    image: "/images/home/category/سوپر مارکت.png",
    href: "/categories/supermarket",
    order: "order-5 md:order-7",
  },
  {
    id: "stationery",
    title: "کتاب و لوازم تحریر",
    description: "دنیای نوشتن و خلاقیت",
    image: "/images/home/category/لوازم-التحریر.png",
    href: "/categories/stationery",
    order: "order-6 md:order-6",
  },
  {
    id: "auto",
    title: "خودرو و ابزار",
    description: "ابزارهای کاربردی برای زندگی",
    image: "/images/home/category/خودرو.png",
    href: "/categories/automotive",
    order: "order-7 md:order-5",
  },
  {
    id: "travel",
    title: "ورزش و سفر",
    description: "آماده تجربه‌های جدید باش",
    image: "/images/home/category/ساک-دستی.png",
    href: "/categories/sports-travel",
    order: "order-8 md:order-4",
  },
];

export function HomeCategories() {
  return (
    <section
      aria-labelledby="home-categories-title"
      dir="rtl"
      className="mx-auto w-full max-w-[1580px] px-4 pb-10 pt-2 sm:px-6 sm:pb-12 lg:px-8"
    >
      <div className="mb-5 text-center sm:mb-6">
        <h2
          id="home-categories-title"
          className="text-center text-[18px] font-bold leading-[1] text-[#202833] md:text-[20px]"
          style={{ fontFamily: '"KalamehFaNum", sans-serif' }}
        >
          از هر چیزی که بخوای، اینجا هست!
        </h2>
        <p
          className="mt-2 text-center text-[14px] font-normal leading-[1] text-[#9299A1]"
          style={{ fontFamily: '"Dana", sans-serif' }}
        >
          دنیایی از محصولات متنوع برای خریدی راحت‌تر و انتخابی بهتر.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4 md:gap-3.5 lg:gap-4">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={category.href}
            className={`group relative flex h-[260px] min-w-0 flex-col items-stretch justify-start overflow-hidden rounded-[24px] bg-[#F6F7F9] px-4 pb-4 pt-6 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F1F4F7] hover:shadow-[0_8px_24px_rgba(27,48,68,0.06)] sm:px-5 md:h-[112px] md:flex-row md:items-center md:justify-between md:rounded-[16px] md:px-3 md:py-3 sm:px-5 md:sm:px-4 md:pt-3 md:pb-3 lg:h-[126px] ${category.order}`}
          >
            <div className="relative z-10 flex min-w-0 w-full flex-col items-end text-right md:w-auto md:flex-1 md:items-start">
              <h3
                className="text-right text-[14px] font-semibold leading-[2] text-[#27313B]"
                style={{ fontFamily: '"Dana", sans-serif' }}
              >
                {category.title}
              </h3>
              <p
                className="mt-0.5 line-clamp-1 text-right text-[12px] font-medium leading-none text-[#89919A]"
                style={{ fontFamily: '"Dana", sans-serif' }}
              >
                {category.description}
              </p>
              <span
                className="mt-8 inline-flex items-center gap-1 text-center text-[12px] font-normal leading-none text-[#68737E] transition-all duration-300 group-hover:gap-2 group-hover:text-[#398BC5] md:mt-2"
                style={{ fontFamily: '"Dana", sans-serif' }}
              >
                <ArrowLeft size={12} />
                مشاهده
              </span>
            </div>

            <div className="relative mx-auto mt-auto h-[112px] w-[132px] shrink-0 md:mx-0 md:ml-1 md:mt-0 md:h-[72px] md:w-[72px] lg:h-[88px] lg:w-[88px]">
              <Image
                src={assetPath(category.image)}
                alt={category.title}
                fill
                sizes="(max-width: 767px) 132px, 100px"
                className="object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-4 flex justify-start">
        <Link
          href="/categories"
          className="inline-flex items-center gap-2 text-[9px] font-medium text-[#398BC5] transition-all duration-300 hover:gap-3 sm:text-[10px]"
        >
          مشاهده همه دسته‌بندی‌ها
          <ArrowLeft size={13} />
        </Link>
      </div>
    </section>
  );
}
