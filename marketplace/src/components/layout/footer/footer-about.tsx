
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type Props = {
  title: string;
  shortText: string;
  moreText: string;
};

export function FooterAbout({
  title,
  shortText,
  moreText,
}: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      className="border-t border-[#EDF0F2] py-5 sm:py-6"
      dir="rtl"
    >

      <h2 className="mb-3 text-[12px] font-bold text-[#263746] sm:text-[13px]">
        {title}
      </h2>

      <p className="text-justify text-[10px] leading-7 text-[#7B858F] sm:text-[11px]">
        {shortText}
      </p>

      {/* متن تکمیلی */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
          expanded
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="pt-1 text-justify text-[10px] leading-7 text-[#7B858F] sm:text-[11px]">
            {moreText}
          </p>
        </div>
      </div>

      {/* دکمه باز و بسته کردن */}
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() =>
          setExpanded((current) => !current)
        }
        className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-[#398BC5] transition-colors hover:text-[#246F9F]"
      >
        {expanded ? "بستن توضیحات" : "بیشتر بخوانید"}

        <ChevronDown
          size={13}
          className={`transition-transform duration-300 ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </button>

    </section>
  );
}
