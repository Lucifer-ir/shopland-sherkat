import { SiteHeader } from "@/components/layout/header/site-header";
import { SiteFooter } from "@/components/layout/footer/site-footer";
import { HeroSection } from "@/components/home/hero-section";
import { HomeCategories } from "@/components/home/home-categories";
import { AmazingProducts } from "@/components/home/amazing-products";
import { HomeCta } from "@/components/home/home-cta";
import { PopularShops } from "@/components/home/popular-shops";
import { BestSellingMobile } from "@/components/home/best-selling-mobile";
import { FeaturedCategories } from "@/components/home/featured-categories";
import { MobileShoppingCta } from "@/components/home/mobile-shopping-cta";
import { FashionShowcase } from "@/components/home/fashion-showcase";
import { HomeAppliancesShowcase } from "@/components/home/home-appliances-showcase";
import { SellerPromotionBanner } from "@/components/home/seller-promotion-banner";

export default function Home() {
  return (
    <main className="mobile-readable-type min-h-screen bg-white">
      <SiteHeader />
      <HeroSection />
      <HomeCategories />
      <AmazingProducts />
      <HomeCta />
      <PopularShops />
      <BestSellingMobile />
      <FeaturedCategories />
      <MobileShoppingCta />
      <FashionShowcase />
      <HomeAppliancesShowcase />
      <SellerPromotionBanner />
      <SiteFooter />
    </main>
  );
}
