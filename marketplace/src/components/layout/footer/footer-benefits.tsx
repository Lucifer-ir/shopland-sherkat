import { BadgeCheck, CreditCard, Headphones, Truck } from "lucide-react";

const benefits = [
  { title: "ارسال سریع و مطمئن", description: "تحویل سفارش در کوتاه‌ترین زمان", Icon: Truck },
  { title: "خرید مستقیم از تولیدی", description: "دریافت کالا با قیمت واقعی و بدون واسطه", Icon: BadgeCheck },
  { title: "پرداخت امن", description: "پرداخت آنلاین از درگاه‌های معتبر", Icon: CreditCard },
  { title: "پشتیبانی و پاسخ‌گویی", description: "همراه شما از خرید تا تحویل سفارش", Icon: Headphones },
];

export function FooterBenefits() {
  return (
    <section aria-label="مزیت‌های خرید از لودو" className="mb-8 grid grid-cols-1 gap-1 overflow-hidden rounded-2xl border border-[#E8EEF3] bg-[#F7FAFC] p-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:p-3">
      {benefits.map(({ title, description, Icon }, index) => (
        <div key={title} className={`flex min-w-0 items-center gap-3 rounded-xl px-3 py-4 sm:px-4 lg:px-5 ${index ? "lg:border-r lg:border-[#E3EAF0]" : ""}`}>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#398BC5] shadow-sm ring-1 ring-[#E8EEF3]">
            <Icon size={21} strokeWidth={1.7} />
          </span>
          <div className="min-w-0">
            <h3 className="text-[12px] font-bold text-[#263746]">{title}</h3>
            <p className="mt-1 text-[10px] leading-5 text-[#84919C]">{description}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
