"use client";

import { useEffect, useState } from "react";
import { HeaderTop } from "./header-top";
import { HeaderNavigation } from "./header-navigation";

export function SiteHeader() {
  const [showNavigation, setShowNavigation] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // جهت ورودی واقعی اسکرول را می‌خوانیم، نه تغییر scrollY؛
    // جمع شدن هدر دیگر باعث تغییر جهت کاذب و چشمک‌زدن نمی‌شود.
    const handleWheel = (event: WheelEvent) => {
      if (window.innerWidth < 768) return;

      if (event.deltaY > 0) {
        setShowNavigation(false);
      } else if (event.deltaY < 0) {
        setShowNavigation(true);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  useEffect(() => {
    if (window.scrollY <= 10) {
      setShowNavigation(true);
    }
  }, []);

  return (
    <header className="sticky top-0 z-[150] w-full bg-white">
      <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
        <HeaderTop onMobileMenuChange={setMobileMenuOpen} />

        <div
          className={`h-px w-full bg-[#F1F2F4] transition-opacity duration-200 ${
            mobileMenuOpen ? "invisible opacity-0" : "visible opacity-100"
          }`}
        />

        <div
          className={`hidden overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-in-out md:grid ${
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
