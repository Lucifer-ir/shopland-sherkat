
import Link from "next/link";

type Props = {
  copyright: string;
};

export function FooterBottom({ copyright }: Props) {
  return (
    <div className="flex flex-col items-center justify-between gap-2 rounded-xl bg-[#F6F7F9] px-4 py-3 text-center sm:flex-row sm:gap-4 sm:text-right">

      <p className="text-[9px] leading-5 text-[#737D87] sm:text-[10px]">
        {copyright}
      </p>

      <Link
        href="/"
        className="shrink-0 text-[10px] font-black tracking-wide text-[#398BC5] transition-opacity hover:opacity-70"
      >
        LODO
      </Link>

    </div>
  );
}
