"use client";

import { useEffect, useState } from "react";

const stats = [
  { target: 900, label: "فروشگاه مورد اعتماد" },
  { target: 5000, label: "کالای اورجینال" },
  { target: 50000, label: "سفارش ثبت‌شده" },
];

function CountUp({ target, start }: { target: number; start: boolean }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let frame = 0;
    let startTime = 0;
    const duration = 1500;
    const tick = (time: number) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, target]);
  return <>{`+${new Intl.NumberFormat("fa-IR").format(value)}`}</>;
}

export function AboutStats() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = document.querySelector("[data-about-stats]");
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div data-about-stats className="about-stats absolute -bottom-6 left-1/2 z-[2] grid w-[min(100%-32px,440px)] -translate-x-1/2 grid-cols-3 gap-3 rounded-t-[48px] rounded-b-[28px] bg-white px-4 pb-4 pt-5 sm:w-[440px] sm:gap-5 sm:px-6">
      {stats.map(({ target, label }, index) => (
        <div key={label} className="about-stat-item flex flex-col items-center justify-center gap-1.5" style={{ animationDelay: `${index * 120}ms` }}>
          <strong className="text-[14px] font-bold text-[#202833] sm:text-[16px]"><CountUp target={target} start={visible} /></strong>
          <span className="text-center text-[9px] leading-5 text-[#9299A1] sm:text-[10px]">{label}</span>
        </div>
      ))}
    </div>
  );
}
