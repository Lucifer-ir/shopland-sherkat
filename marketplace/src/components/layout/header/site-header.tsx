
"use client";

import { useEffect, useRef, useState } from "react";
import { HeaderTop } from "./header-top";
import { HeaderNavigation } from "./header-navigation";

export function SiteHeader() {
  const [showNavigation, setShowNavigation] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const difference = currentScrollY - lastScrollY.current;

      if (currentScrollY <= 10) {
        setShowNavigation(true);
      } else if (difference > 3) {
        setShowNavigation(false);
      } else if (difference < -3) {
        setShowNavigation(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-[150] w-full bg-white">
      <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">

        <HeaderTop onMobileMenuChange={setMobileMenuOpen} />

        {/* خط جداکننده؛ هنگام باز بودن منوی موبایل مخفی می‌شود */}
        <div
          className={`h-px w-full bg-[#F1F2F4] transition-opacity duration-200 ${
            mobileMenuOpen
              ? "invisible opacity-0"
              : "visible opacity-100"
          }`}
        />

        {/* فقط دسکتاپ */}
        <div
          className={`hidden transition-[grid-template-rows,opacity] duration-300 ease-in-out md:grid ${
            showNavigation
              ? "grid-rows-[1fr] opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0">
            <HeaderNavigation />
          </div>
        </div>
      </div>

      <div className="h-px w-full bg-[#F1F2F4]" />
    </header>
  );
}
