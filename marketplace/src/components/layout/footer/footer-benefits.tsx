import { BadgeCheck, CreditCard, Headphones, Truck } from "lucide-react";

const benefits = [
  { title: "ارسال سریع و مطمئن", description: "تحویل سفارش در کوتاه‌ترین زمان", Icon: Truck },
  { title: "خرید آسان و مطمئن", description: "تجربه خریدی ساده از فروشگاه‌های معتبر", Icon: BadgeCheck },
  { title: "پرداخت امن", description: "پرداخت آنلاین با درگاه‌های معتبر", Icon: CreditCard },
  { title: "پشتیبانی پاسخ‌گو", description: "همراه شما در تمام مراحل خرید", Icon: Headphones },
];

export function FooterBenefits() {
  return (
    <section aria-label="مزیت‌های خرید از لودو" className="mb-7 grid grid-cols-2 gap-3 rounded-2xl bg-[#F7F8FA] px-4 py-4 md:grid-cols-4 md:gap-5 md:px-6">
      {benefits.map(({ title, description, Icon }) => (
        <div key={title} className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#398BC5]">
            <Icon size={19} strokeWidth={1.6} />
          </span>
          <div className="min-w-0">
            <h3 className="text-[10px] font-bold text-[#303B45] sm:text-[11px]">{title}</h3>
            <p className="mt-1 text-[9px] leading-4 text-[#89929B]">{description}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
