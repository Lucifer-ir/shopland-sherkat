"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { assetPath } from "@/lib/asset-path";
import type { FooterTrustItem } from "@/types/footer";

type Props = { items: FooterTrustItem[] };

export function FooterTrust({ items }: Props) {
  const [failedImages, setFailedImages] = useState<string[]>([]);

  return (
    <div className="grid min-h-[170px] grid-cols-3 items-center gap-2 rounded-2xl border border-[#E8EEF3] bg-[#F7FAFC] p-4 sm:gap-3 sm:p-5">
      {items.map((item) => {
        const content = failedImages.includes(item.id) ? (
          <div className="flex min-h-[100px] flex-col items-center justify-center gap-2 text-[#398BC5]">
            <ShieldCheck size={30} strokeWidth={1.5} />
            <span className="max-w-full text-center text-[10px] leading-5 text-[#6F7A84]">{item.title}</span>
          </div>
        ) : (
          <div className="flex min-h-[100px] items-center justify-center">
            <img src={assetPath(item.image)} alt={item.alt || item.title} loading="lazy" className="max-h-[94px] max-w-full object-contain" onError={() => setFailedImages((current) => current.includes(item.id) ? current : [...current, item.id])} />
          </div>
        );

        return item.href ? (
          <a key={item.id} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined} title={item.title} className="flex h-full items-center justify-center rounded-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white">
            {content}
          </a>
        ) : (
          <div key={item.id} title={item.title} className="flex h-full items-center justify-center rounded-xl">{content}</div>
        );
      })}
    </div>
  );
}
