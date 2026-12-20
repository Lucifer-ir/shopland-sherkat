"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type Props = { title: string; shortText: string; moreText: string };

export function FooterAbout({ title, shortText, moreText }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="border-b border-[#E9EEF2] py-7 sm:py-9" dir="rtl">
      <div className="mb-4 flex items-center gap-3">
        <span className="h-5 w-1 rounded-full bg-[#398BC5]" />
        <h2 className="text-[13px] font-extrabold text-[#263746] sm:text-[14px]">{title}</h2>
      </div>
      <p className="text-justify text-[11px] leading-8 text-[#788692] sm:text-[12px]">{shortText}</p>
      <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="min-h-0 overflow-hidden">
          <p className="pt-2 text-justify text-[11px] leading-8 text-[#788692] sm:text-[12px]">{moreText}</p>
        </div>
      </div>
      <button type="button" aria-expanded={expanded} onClick={() => setExpanded((current) => !current)} className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#EFF7FC] px-3 py-2 text-[10px] font-bold text-[#398BC5] transition-colors hover:bg-[#E3F1FA]">
        {expanded ? "بستن توضیحات" : "بیشتر بخوانید"}
        <ChevronDown size={13} className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
      </button>
    </section>
  );
}
