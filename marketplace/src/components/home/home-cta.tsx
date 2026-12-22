import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/asset-path";

export function HomeCta() {
  return (
    <section
      aria-label="خرید راحت، زندگی خوشمزه‌تر"
      dir="rtl"
      className="mx-auto w-full max-w-[1580px] px-4 pb-9 pt-8 sm:px-6 sm:pb-11 sm:pt-10 lg:px-8 lg:pt-[70px]"
    >
      <Link
        href="/shops"
        aria-label="مشاهده فروشگاه‌ها و خرید"
        className="group relative isolate flex aspect-[160/95] min-h-[190px] w-full flex-col items-center justify-start overflow-visible rounded-[14px] px-3 pb-2 pt-[108px] text-white outline-none transition-[filter,transform] duration-300 hover:brightness-[1.04] focus-visible:ring-2 focus-visible:ring-[#398BC5] focus-visible:ring-offset-4 sm:aspect-auto sm:min-h-[124px] sm:flex-row sm:items-center sm:justify-start sm:overflow-visible sm:rounded-[18px] sm:px-7 sm:pb-7 sm:pt-5 md:h-[184px] md:min-h-[184px] md:rounded-[24px] md:px-10 md:py-6"
      >
        <span className="absolute inset-0 -z-10 rounded-[14px] bg-gradient-to-b from-[#1685C8] to-[#0875BD] sm:rounded-[18px] sm:bg-gradient-to-l sm:from-[#0875BD] sm:via-[#1685C8] sm:to-[#4B9DD1] md:rounded-[24px]" />
        <div className="relative z-20 mx-auto flex w-full flex-col items-center text-center sm:ml-0 sm:mr-auto sm:w-[48%] sm:items-start sm:text-right">
          <h2 className="text-center text-[20px] font-bold leading-[1] tracking-[0] sm:text-right sm:text-[30px]" style={{ fontFamily: '"KalamehFaNum", sans-serif' }}>
            خــــرید راحـــت، زنـــدگی خوشــــمزه‌تـــر!
          </h2>
          <p className="mt-2 max-w-[420px] text-center text-[14px] font-semibold leading-[1] tracking-[0] text-white/90 sm:text-right sm:text-[16px] sm:leading-6" style={{ fontFamily: '"DanaFaNum", sans-serif' }}>
            تازه‌ترین و متنوع‌ترین محصولات خوراکی رو با چند کلیک سفارش بده و درب خونه تحویل بگیر.
          </p>
        </div>

        <div className="pointer-events-none absolute left-1/2 top-[-14px] z-10 h-[111px] w-[334px] max-w-[94%] -translate-x-1/2 sm:left-[57px] sm:top-[-24px] sm:h-[222px] sm:w-[664px] sm:max-w-[58%] sm:translate-x-0 md:top-[-24px] md:left-[57px] md:h-[222px] md:w-[664px] md:max-w-none">
          <Image
            src={assetPath("/images/home/cta/cta.png")}
            alt=""
            fill
            sizes="(max-width: 640px) 334px, 664px"
            className="object-contain object-center mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-[1.025] sm:object-left"
          />
        </div>
      </Link>


    </section>
  );
}
