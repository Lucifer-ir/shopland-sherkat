
"use client";

import type { FooterSocial } from "@/types/footer";

type Props = {
  items: FooterSocial[];
};

const socialIcons: Record<FooterSocial["icon"], string> = {
  instagram: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z",
  whatsapp: "M12 2a10 10 0 0 0-8.7 14.9L2 22l5.3-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3.1.8.8-3-.2-.3A8 8 0 1 1 12 20zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.3.2-.4.6-1 .1-.2 0-.3 0-.5l-.7-1.7c-.2-.4-.4-.3-.5-.3h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.1s.9 2.4 1 2.5a9.5 9.5 0 0 0 3.7 3.3c1.4.6 2 .7 2.7.6.4-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.4-.3z",
  github: "M12 .8a11.2 11.2 0 0 0-3.5 21.8c.6.1.8-.3.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.2-5.1-5.5 0-1.2.4-2.1 1.1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1a10.5 10.5 0 0 1 5.5 0c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.7 1.1 2.9 0 4.3-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.2 11.2 0 0 0 12 .8z",
  linkedin: "M5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM3.5 9h3v12h-3zM9 9h2.9v1.6h.1A3.2 3.2 0 0 1 15 8.8c3.1 0 3.7 2 3.7 4.7V21h-3v-6.7c0-1.6 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9z",
  x: "M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.7 5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.4 6.8zM17.8 20h1.7L7.1 3.9H5.3z",
  telegram: "M21.8 3.2 18.5 20c-.2 1.2-.9 1.5-1.9.9l-5.2-3.8-2.5 2.4c-.3.3-.5.5-1 .5l.4-5.3 9.7-8.8c.4-.4-.1-.6-.6-.2L5.5 13.4.4 11.8c-1.1-.3-1.1-1.1.2-1.6L20 2.6c.9-.3 1.7.2 1.4.6z",
  youtube: "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.3V8.7l5.7 3.3z",
  facebook: "M13.5 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.7 1.8-1.7h1.9V2.5c-.3 0-1.5-.1-2.8-.1-2.8 0-4.7 1.7-4.7 4.8v2.3H6.5V13h3.2v9z",
};

export function FooterSocials({ items }: Props) {
  return (
    <div className="flex items-center gap-1.5 sm:gap-2" dir="ltr">
      {items.map((item) => (
        <a
          key={item.id}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
          className="group flex h-9 w-9 items-center justify-center rounded-full text-[#737B84] transition-all duration-300 hover:-translate-y-1 hover:bg-[#EAF4FB] hover:text-[#398BC5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#398BC5]/40"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-[17px] w-[17px] fill-current transition-transform duration-300 group-hover:scale-110"
            aria-hidden="true"
          >
            <path d={socialIcons[item.icon]} />
          </svg>
        </a>
      ))}
    </div>
  );
}
