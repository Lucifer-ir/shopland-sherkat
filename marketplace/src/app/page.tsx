
import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />
      <section className="min-h-[500px]" />
      <SiteFooter />
    </main>
  );
}