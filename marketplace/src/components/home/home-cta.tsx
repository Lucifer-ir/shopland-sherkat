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
        className="group relative isolate flex min-h-[104px] w-full items-center overflow-hidden rounded-[14px] bg-gradient-to-l from-[#0875BD] via-[#1685C8] to-[#4B9DD1] px-4 py-4 text-white outline-none transition-[filter,transform] duration-300 hover:brightness-[1.04] focus-visible:ring-2 focus-visible:ring-[#398BC5] focus-visible:ring-offset-4 sm:min-h-[116px] sm:rounded-[18px] sm:px-7 md:min-h-[126px] md:px-10"
      >
        <div className="relative z-10 ml-0 flex w-[49%] flex-col items-start text-right sm:w-[48%]">
          <h2 className="text-[13px] font-extrabold leading-6 tracking-tight sm:text-[17px] md:text-[20px]">
            خرید راحت، زندگی هوشمندتر!
          </h2>
          <p className="mt-1 max-w-[330px] text-[8px] font-medium leading-[1.8] text-white/90 sm:text-[10px] md:text-[11px]">
            تنوعی از محصولات موردنیازت را با اطمینان انتخاب کن؛
            تجربه‌ای لذت‌بخش از خرید آنلاین با لودو.
          </p>
        </div>

        <div className="pointer-events-none absolute bottom-[-8%] left-[-1%] z-0 h-[125%] w-[56%] sm:bottom-[-13%] sm:left-[1%] sm:h-[145%] sm:w-[55%]">
          <Image
            src="/images/home/cta/cta.png"
            alt=""
            fill
            sizes="(max-width: 640px) 56vw, 55vw"
            className="object-contain object-left mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        </div>
      </Link>
    </section>
  );
}
