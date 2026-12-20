import Image from "next/image";
import Link from "next/link";

export function HomeCta() {
  return (
    <section
      aria-label="خرید راحت، زندگی هوشمندتر"
      dir="rtl"
      className="mx-auto w-full max-w-[1580px] px-4 pb-8 pt-1 sm:px-6 sm:pb-10 lg:px-8"
    >
      <Link
        href="/shops"
        aria-label="مشاهده فروشگاه‌ها و خرید"
        className="group relative block w-full overflow-hidden rounded-[14px] outline-none focus-visible:ring-2 focus-visible:ring-[#398BC5] focus-visible:ring-offset-4 sm:rounded-[18px]"
      >
        <Image
          src="/images/home/cta/cta.png"
          alt="خرید راحت، زندگی هوشمندتر؛ تجربه خرید از فروشگاه‌های معتبر"
          width={1600}
          height={366}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1500px"
          className="block h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.01]"
          priority={false}
        />
      </Link>
    </section>
  );
}
