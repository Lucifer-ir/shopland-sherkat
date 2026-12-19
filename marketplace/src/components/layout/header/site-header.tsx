"use client";

import { useEffect, useRef, useState } from "react";
import { HeaderTop } from "./header-top";
import { HeaderNavigation } from "./header-navigation";

export function SiteHeader() {
  const [showNavigation, setShowNavigation] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const lastScrollY = useRef(0);
  const accumulatedScroll = useRef(0);
  const scrollDirection = useRef<"up" | "down" | null>(null);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current;

      lastScrollY.current = currentScrollY;

      // نزدیک ابتدای صفحه، نوار دسته‌بندی همیشه نمایش داده شود.
      if (currentScrollY <= 70) {
        accumulatedScroll.current = 0;
        scrollDirection.current = null;
        setShowNavigation(true);
        return;
      }

      // حرکت‌های بسیار کوچک ناشی از لرزش اسکرول نادیده گرفته شوند.
      if (Math.abs(delta) < 1) return;

      const nextDirection = delta > 0 ? "down" : "up";

      // با عوض شدن جهت، حرکت قبلی از ابتدا محاسبه شود.
      if (scrollDirection.current !== nextDirection) {
        scrollDirection.current = nextDirection;
        accumulatedScroll.current = 0;
      }

      accumulatedScroll.current += Math.abs(delta);

      // برای مخفی شدن و نمایش مجدد، حرکت پیوسته و معنادار لازم است.
      const threshold = nextDirection === "down" ? 22 : 30;

      if (accumulatedScroll.current >= threshold) {
        setShowNavigation(nextDirection === "up");
        accumulatedScroll.current = 0;
      }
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

        <div
          className={`h-px w-full bg-[#F1F2F4] transition-opacity duration-200 ${
            mobileMenuOpen ? "invisible opacity-0" : "visible opacity-100"
          }`}
        />

        {/* نوار دسته‌بندی فقط در دسکتاپ و با آستانه حرکتی پایدار نمایش داده می‌شود */}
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
