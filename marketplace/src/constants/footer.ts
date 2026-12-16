
import type {
  FooterLinkGroup,
  FooterSocial,
  FooterTrustItem,
} from "@/types/footer";

/* =========================================
   شبکه‌های اجتماعی
========================================= */

export const footerSocials: FooterSocial[] = [
  {
    id: "instagram",
    label: "اینستاگرام",
    href: "https://instagram.com/",
    icon: "instagram",
  },
  {
    id: "whatsapp",
    label: "واتساپ",
    href: "https://wa.me/",
    icon: "whatsapp",
  },
  {
    id: "github",
    label: "گیت‌هاب",
    href: "https://github.com/",
    icon: "github",
  },
  {
    id: "linkedin",
    label: "لینکدین",
    href: "https://linkedin.com/",
    icon: "linkedin",
  },
  {
    id: "x",
    label: "ایکس",
    href: "https://x.com/",
    icon: "x",
  },
];

/* =========================================
   لوگوهای اعتماد
========================================= */

export const footerTrustItems: FooterTrustItem[] = [
  {
    id: "enamad",
    title: "نماد اعتماد الکترونیکی",
    image: "/images/footer/trust/enamad.png",
    href: "#",
    alt: "نماد اعتماد الکترونیکی",
  },
  {
    id: "samandehi",
    title: "ساماندهی",
    image: "/images/footer/trust/samandehi.png",
    href: "#",
    alt: "لوگوی ساماندهی",
  },
  {
    id: "secure-payment",
    title: "نشان پرداخت امن",
    image: "/images/footer/trust/secure-payment.png",
    href: "#",
    alt: "نشان پرداخت امن",
  },
];

/* =========================================
   ستون‌های لینک فوتر
========================================= */

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    id: "quick-access",
    title: "دسترسی سریع",
    links: [
      {
        label: "صفحه اصلی",
        href: "/",
      },
      {
        label: "دسته‌بندی محصولات",
        href: "/categories",
      },
      {
        label: "فروشگاه‌ها",
        href: "/shops",
      },
      {
        label: "فروشنده شوید",
        href: "/seller/register",
      },
    ],
  },

  {
    id: "customer-guide",
    title: "راهنمای مشتریان",
    links: [
      {
        label: "نحوه ثبت سفارش",
        href: "/guide/order",
      },
      {
        label: "روش‌های پرداخت",
        href: "/guide/payment",
      },
      {
        label: "رویه ارسال سفارش",
        href: "/guide/shipping",
      },
      {
        label: "پیگیری سفارش",
        href: "/account/orders",
      },
    ],
  },

  {
    id: "help",
    title: "راهنما",
    links: [
      {
        label: "سوالات متداول",
        href: "/faq",
      },
      {
        label: "شرایط و قوانین",
        href: "/terms",
      },
      {
        label: "حریم خصوصی",
        href: "/privacy",
      },
      {
        label: "راهنمای خرید",
        href: "/guide",
      },
    ],
  },

  {
    id: "contact",
    title: "ارتباط با ما",
    links: [
      {
        label: "تماس با ما",
        href: "/contact",
      },
      {
        label: "درباره ما",
        href: "/about",
      },
      {
        label: "همکاری با ما",
        href: "/cooperation",
      },
      {
        label: "پشتیبانی",
        href: "/support",
      },
    ],
  },
];

/* =========================================
   توضیحات فروشگاه
========================================= */

export const footerAbout = {
  title: "هر چیزی که نیاز داری، از بهترین فروشگاه‌ها",

  shortText:
    "لودو تجربه‌ای ساده و مطمئن برای پیدا کردن محصولات متنوع از فروشگاه‌های مختلف فراهم می‌کند. در لودو می‌توانی محصولات را مقایسه کنی، فروشگاه مناسب را انتخاب کنی و خریدی راحت‌تر داشته باشی.",

  moreText:
    "هدف ما ایجاد یک تجربه خرید شفاف و سریع است؛ جایی که تنوع فروشگاه‌ها، دسترسی آسان به اطلاعات محصولات و فرایند ساده سفارش در کنار هم قرار بگیرند. لودو تلاش می‌کند مسیر انتخاب تا دریافت کالا را برای مشتریان و فروشندگان ساده‌تر کند.",
};

/* =========================================
   متن کپی‌رایت
========================================= */

export const footerCopyright =
  "تمامی حقوق مادی و معنوی این وب‌سایت متعلق به LODO است.";
