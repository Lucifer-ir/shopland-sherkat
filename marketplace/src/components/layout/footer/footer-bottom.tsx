import Link from "next/link";

type Props = { copyright: string };

export function FooterBottom({ copyright }: Props) {
  return (
    <div className="flex flex-col items-center justify-between gap-2 rounded-xl border border-[#E9EEF2] bg-[#F7FAFC] px-4 py-4 text-center sm:flex-row sm:px-5 sm:text-right">
      <p className="text-[10px] leading-6 text-[#778591] sm:text-[11px]">{copyright}</p>
      <div className="flex shrink-0 items-center gap-4">
        <Link href="/rules" className="text-[10px] font-medium text-[#778591] transition-colors hover:text-[#398BC5]">قوانین و مقررات</Link>
        <span className="h-1 w-1 rounded-full bg-[#C5D0D9]" />
        <Link href="/" className="text-[12px] font-black tracking-wide text-[#398BC5] transition-opacity hover:opacity-70">LODO</Link>
      </div>
    </div>
  );
}
