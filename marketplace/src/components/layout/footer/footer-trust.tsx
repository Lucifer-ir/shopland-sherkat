
"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import type { FooterTrustItem } from "@/types/footer";

type Props = {
  items: FooterTrustItem[];
};

export function FooterTrust({ items }: Props) {
  const [failedImages, setFailedImages] = useState<string[]>([]);

  return (
    <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#F7F8FA] p-3 sm:gap-3 sm:p-4">

      {items.map((item) => {
        const content = failedImages.includes(item.id) ? (
          <div className="flex h-[62px] flex-col items-center justify-center gap-1 text-[#398BC5]">
            <ShieldCheck size={25} strokeWidth={1.5} />

            <span className="max-w-full text-center text-[9px] leading-4 text-[#6F7A84]">
              {item.title}
            </span>
          </div>
        ) : (
          <div className="flex h-[62px] items-center justify-center">
            <img
              src={item.image}
              alt={item.alt || item.title}
              loading="lazy"
              className="max-h-[58px] max-w-full object-contain"
              onError={() =>
                setFailedImages((current) => [...current, item.id])
              }
            />
          </div>
        );

        return item.href ? (
          <a
            key={item.id}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noreferrer" : undefined}
            title={item.title}
            className="rounded-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            {content}
          </a>
        ) : (
          <div
            key={item.id}
            title={item.title}
            className="rounded-xl"
          >
            {content}
          </div>
        );
      })}

    </div>
  );
}
