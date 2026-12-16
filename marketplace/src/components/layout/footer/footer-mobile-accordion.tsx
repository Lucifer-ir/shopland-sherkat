
"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { FooterLinkGroup } from "@/types/footer";

type Props = {
  groups: FooterLinkGroup[];
};

export function FooterMobileAccordion({ groups }: Props) {
  const [openGroup, setOpenGroup] = useState<string | null>(
    groups[0]?.id ?? null
  );

  return (
    <div className="space-y-2" dir="rtl">

      {groups.map((group) => {
        const isOpen = openGroup === group.id;

        return (
          <section
            key={group.id}
            className="overflow-hidden rounded-xl border border-[#EDF0F2] bg-white"
          >

            {/* عنوان آکاردئون */}
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() =>
                setOpenGroup(isOpen ? null : group.id)
              }
              className="flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-right"
            >
              <span className="text-[11px] font-bold text-[#303B45]">
                {group.title}
              </span>

              <ChevronDown
                size={16}
                className={`shrink-0 text-[#89939D] transition-transform duration-300 ${
                  isOpen
                    ? "rotate-180 text-[#398BC5]"
                    : "rotate-0"
                }`}
              />
            </button>

            {/* محتوای آکاردئون */}
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-hidden">

                <ul className="space-y-0 border-t border-[#F0F2F4] px-4 py-2">

                  {group.links.map((link) => (
                    <li
                      key={`${group.id}-${link.href}-${link.label}`}
                    >
                      <Link
                        href={link.href}
                        className="block py-2 text-[10px] leading-5 text-[#77818B] transition-colors hover:text-[#398BC5]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}

                </ul>

              </div>
            </div>

          </section>
        );
      })}

    </div>
  );
}
