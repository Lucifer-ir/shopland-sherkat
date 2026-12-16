
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LODO | فروشگاه اینترنتی",
  description: "بازار آنلاین خرید از فروشگاه‌های مختلف",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
