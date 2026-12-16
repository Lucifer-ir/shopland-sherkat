
"use client";

import { useEffect, useRef, useState } from "react";

export const categories = [
  {
    name: "موبایل",
    icon: "phone",
    title: "همه محصولات موبایل",
    columns: [
      { title: "انتخاب موبایل", items: ["گوشی‌های اپل", "آیفون ۱۸", "آیفون ۱۷", "آیفون ۱۶", "آیفون ۱۵"] },
      { title: "گوشی براساس قیمت", items: ["گوشی ارزان", "گوشی تا ۳ میلیون تومان", "گوشی تا ۵ میلیون تومان", "گوشی تا ۷ میلیون تومان", "گوشی تا ۱۰ میلیون تومان", "گوشی تا ۱۵ میلیون تومان", "گوشی تا ۲۰ میلیون تومان"] },
      { title: "لوازم جانبی موبایل", items: ["شارژر گوشی", "شارژر وایرلس", "شارژر تبلت", "کابل شارژ تایپ سی", "قاب گوشی", "گلس گوشی", "شارژر فندکی", "هولدر گوشی موبایل"] },
      { title: "داغ‌ترین‌ها", items: ["آیفون ۱۸", "گوشی S26", "آیفون ۱۷", "گوشی S25 سامسونگ", "ردمی نوت ۱۷", "ردمی نوت ۱۵", "ردمی نوت ۱۴ پرو"] },
    ],
  },
  {
    name: "لپ تاپ",
    icon: "laptop",
    title: "همه محصولات لپ تاپ",
    columns: [
      { title: "برندهای لپ تاپ", items: ["ایسوس", "لنوو", "اچ پی", "ایسر", "اپل", "مایکروسافت"] },
      { title: "لپ تاپ براساس کاربرد", items: ["لپ تاپ گیمینگ", "لپ تاپ دانشجویی", "لپ تاپ برنامه نویسی", "لپ تاپ طراحی", "لپ تاپ اداری"] },
      { title: "لوازم جانبی", items: ["کیف لپ تاپ", "شارژر لپ تاپ", "ماوس", "پایه خنک کننده"] },
    ],
  },
  {
    name: "کالای دیجیتال",
    icon: "monitor",
    title: "همه محصولات کالای دیجیتال",
    columns: [
      { title: "محصولات دیجیتال", items: ["مانیتور", "تبلت", "ساعت هوشمند", "هدفون", "هندزفری"] },
      { title: "لوازم جانبی", items: ["کیبورد", "ماوس", "اسپیکر", "وب کم", "کابل و مبدل"] },
    ],
  },
  {
    name: "لوازم خانگی برقی",
    icon: "home",
    title: "همه محصولات لوازم خانگی برقی",
    columns: [
      { title: "لوازم آشپزخانه", items: ["یخچال", "ماشین لباسشویی", "ماشین ظرفشویی", "اجاق گاز"] },
      { title: "لوازم برقی کوچک", items: ["جاروبرقی", "چای ساز", "قهوه ساز", "آبمیوه گیری"] },
    ],
  },
  {
    name: "خانه و آشپزخانه",
    icon: "kitchen",
    title: "همه محصولات خانه و آشپزخانه",
    columns: [
      { title: "خانه", items: ["مبلمان", "دکوراسیون", "روشنایی", "فرش و قالیچه"] },
      { title: "آشپزخانه", items: ["ظروف آشپزخانه", "سرویس قابلمه", "ظروف پذیرایی"] },
    ],
  },
  {
    name: "آرایشی بهداشتی",
    icon: "beauty",
    title: "همه محصولات آرایشی و بهداشتی",
    columns: [
      { title: "آرایشی", items: ["لوازم آرایش صورت", "آرایش چشم", "آرایش لب", "لاک ناخن"] },
      { title: "بهداشتی", items: ["مراقبت پوست", "مراقبت مو", "عطر و ادکلن", "محصولات بهداشتی"] },
    ],
  },
  {
    name: "مد و پوشاک",
    icon: "shirt",
    title: "همه محصولات مد و پوشاک",
    columns: [
      { title: "پوشاک مردانه", items: ["تی شرت", "شلوار", "پیراهن", "کفش"] },
      { title: "پوشاک زنانه", items: ["مانتو", "شومیز", "شلوار", "کیف و کفش"] },
    ],
  },
  {
    name: "طلا و نقره",
    icon: "gem",
    title: "همه محصولات طلا و نقره",
    columns: [
      { title: "طلا", items: ["انگشتر طلا", "گردنبند طلا", "دستبند طلا", "گوشواره طلا"] },
      { title: "نقره", items: ["انگشتر نقره", "گردنبند نقره", "دستبند نقره"] },
    ],
  },
  {
    name: "خودرو و موتورسیکلت",
    icon: "car",
    title: "همه محصولات خودرو و موتورسیکلت",
    columns: [
      { title: "خودرو", items: ["لوازم یدکی", "لوازم جانبی", "روغن موتور", "تجهیزات خودرو"] },
      { title: "موتورسیکلت", items: ["قطعات موتور", "کلاه ایمنی", "تجهیزات موتورسیکلت"] },
    ],
  },
  {
    name: "سلامت و پزشکی",
    icon: "health",
    title: "همه محصولات سلامت و پزشکی",
    columns: [
      { title: "تجهیزات پزشکی", items: ["فشارسنج", "دماسنج", "ترازو", "تجهیزات مراقبتی"] },
      { title: "سلامت", items: ["مراقبت شخصی", "تجهیزات ورزشی", "محصولات سلامت"] },
    ],
  },
];

export const quickLinks = [
  { name: "موبایل و تبلت", icon: "phone" },
  { name: "کامپیوتر", icon: "monitor" },
  { name: "لپ تاپ", icon: "laptop" },
  { name: "محصولات و لوازم دیجیتال", icon: "devices" },
  { name: "مواد غذایی", icon: "food" },
  { name: "سوپرمارکتی", icon: "basket" },
  { name: "زیبایی و سلامتی", icon: "beauty" },
  { name: "لوازم خانگی", icon: "home" },
];

export function CategoryIcon({ type }: { type: string }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case "phone":
      return <svg {...common}><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M11 18.5h2" /></svg>;
    case "laptop":
      return <svg {...common}><rect x="5" y="4" width="14" height="12" rx="1.5" /><path d="M2 20h20l-2-4H4l-2 4Z" /></svg>;
    case "monitor":
      return <svg {...common}><rect x="3" y="3" width="18" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>;
    case "devices":
      return <svg {...common}><rect x="3" y="4" width="13" height="12" rx="1.5" /><rect x="8" y="8" width="13" height="12" rx="1.5" /></svg>;
    case "home":
      return <svg {...common}><path d="m3 10 9-7 9 7" /><path d="M5 9v12h14V9M9 21v-7h6v7" /></svg>;
    case "kitchen":
      return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M3 9h18M9 3v6M15 3v6" /></svg>;
    case "beauty":
      return <svg {...common}><path d="M12 3v18M8 7h8M7 21h10l-1-10H8L7 21Z" /></svg>;
    case "shirt":
      return <svg {...common}><path d="m8 4 4 2 4-2 5 4-3 4-2-1v10H8V11l-2 1-3-4 5-4Z" /></svg>;
    case "gem":
      return <svg {...common}><path d="m3 9 4-6h10l4 6-9 12L3 9Z" /><path d="M3 9h18M7 3l2 6 3 12 3-12 2-6" /></svg>;
    case "car":
      return <svg {...common}><path d="m5 11 2-5h10l2 5 2 2v5H3v-5l2-2Z" /><path d="M5 11h14M6 18v2M18 18v2" /></svg>;
    case "food":
      return <svg {...common}><path d="M4 10h16l-1.5 10h-13L4 10Z" /><path d="M7 10 9 4M12 10V3M17 10l-2-6" /></svg>;
    case "basket":
      return <svg {...common}><path d="m4 10 2 10h12l2-10H4Z" /><path d="m8 10 4-7 4 7M9 13v4M15 13v4" /></svg>;
    case "health":
      return <svg {...common}><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" /><path d="M9 12h6M12 9v6" /></svg>;
    default:
      return <svg {...common}><circle cx="12" cy="12" r="9" /></svg>;
  }
}

export function HeaderNavigation() {
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);
  const [contentVisible, setContentVisible] = useState(true);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const active = categories[activeCategory];

  useEffect(() => {
    return () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
    };
  }, []);

  const changeCategory = (index: number) => {
    if (index === activeCategory) return;

    if (hoverTimer.current) clearTimeout(hoverTimer.current);

    setContentVisible(false);

    hoverTimer.current = setTimeout(() => {
      setActiveCategory(index);
      setContentVisible(true);
    }, 110);
  };

  return (
    <nav
      dir="rtl"
      className="relative z-[10] flex h-[52px] w-full items-center justify-between"
      onMouseLeave={() => setCategoriesOpen(false)}
    >
      <div className="flex min-w-0 flex-1 items-center gap-5">
        <button
          type="button"
          aria-expanded={categoriesOpen}
          onClick={() => setCategoriesOpen((value) => !value)}
          className={`flex h-[40px] shrink-0 items-center gap-2.5 rounded-xl px-4 text-[12px] font-medium transition-all duration-300 ${
            categoriesOpen
              ? "bg-[#EAF4FB] text-[#398BC5]"
              : "bg-[#F5F7F9] text-[#454B54] hover:bg-[#EDF4F9] hover:text-[#398BC5]"
          }`}
        >
          <CategoryIcon type="monitor" />
          <span>دسته بندی محصولات</span>
          <svg
            className={`transition-transform duration-300 ease-in-out ${categoriesOpen ? "rotate-180" : ""}`}
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        <div className="h-7 w-px shrink-0 bg-[#ECEEF1]" />

        <div className="flex min-w-0 flex-1 items-center gap-5 overflow-hidden">
          {quickLinks.map((item) => (
            <button
              key={item.name}
              type="button"
              className="group flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[11px] font-medium text-[#626873] transition-all duration-300 hover:text-[#398BC5]"
            >
              <span className="text-[#929BA5] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-[#398BC5]">
                <CategoryIcon type={item.icon} />
              </span>
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mr-5 flex h-7 shrink-0 items-center border-r border-[#ECEEF1] pr-5">
        <a
          href="#"
          className="whitespace-nowrap text-[11px] font-semibold text-[#398BC5] transition-colors duration-300 hover:text-[#2875AA]"
        >
          فروشنده شوید
        </a>
      </div>

      <div
        className={`absolute right-0 top-full z-[200] w-full origin-top-right pt-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          categoriesOpen
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-2 scale-[0.98] opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden rounded-b-xl border border-[#EDEFF2] bg-white shadow-[0_16px_45px_rgba(20,35,50,0.12)]">
          <div className="flex min-h-[460px]">
            <aside className="w-[220px] shrink-0 border-l border-[#EEF0F2] bg-[#FAFBFC] py-3">
              {categories.map((category, index) => {
                const selected = activeCategory === index;

                return (
                  <button
                    key={category.name}
                    type="button"
                    onMouseEnter={() => changeCategory(index)}
                    onClick={() => changeCategory(index)}
                    className={`group relative flex h-[43px] w-full items-center gap-3 px-5 text-right transition-all duration-300 ${
                      selected
                        ? "bg-white font-semibold text-[#398BC5]"
                        : "text-[#525B67] hover:bg-white hover:text-[#398BC5]"
                    }`}
                  >
                    {selected && (
                      <span className="absolute right-0 top-2 bottom-2 w-[3px] rounded-l-full bg-[#398BC5]" />
                    )}

                    <span className={`transition-all duration-300 ${selected ? "text-[#398BC5]" : "text-[#929BA5] group-hover:text-[#398BC5]"}`}>
                      <CategoryIcon type={category.icon} />
                    </span>

                    <span className="text-[12px]">{category.name}</span>

                    <svg
                      className={`mr-auto transition-all duration-300 ${
                        selected
                          ? "translate-x-0 opacity-100 text-[#398BC5]"
                          : "translate-x-1 opacity-0 text-[#929BA5] group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>
                );
              })}
            </aside>

            <section className="min-w-0 flex-1 p-7">
              <div
                className={`transition-all duration-300 ease-out ${
                  contentVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-1 opacity-0"
                }`}
              >
                <div className="mb-7 flex items-center justify-between border-b border-[#F0F1F3] pb-5">
                  <h3 className="text-[15px] font-bold text-[#303741]">
                    {active.title}
                  </h3>

                  <a
                    href="#"
                    className="flex items-center gap-2 text-[11px] font-medium text-[#398BC5] transition-all duration-200 hover:gap-3 hover:text-[#2875AA]"
                  >
                    مشاهده همه محصولات
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-x-8 gap-y-7 lg:grid-cols-4">
                  {active.columns.map((column) => (
                    <div key={column.title} className="min-w-0">
                      <h4 className="mb-5 flex items-center gap-2 text-[12px] font-bold text-[#303741]">
                        <span className="h-[15px] w-[2px] rounded-full bg-[#398BC5]" />
                        {column.title}
                      </h4>

                      <div className="flex flex-col items-start gap-[17px]">
                        {column.items.map((item) => (
                          <a
                            key={item}
                            href="#"
                            className="text-right text-[11px] leading-5 text-[#858B94] transition-all duration-200 hover:translate-x-[-2px] hover:text-[#398BC5]"
                          >
                            {item}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </nav>
  );
}
