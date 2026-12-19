import {
  footerAbout,
  footerCopyright,
  footerLinkGroups,
  footerSocials,
  footerTrustItems,
} from "@/constants/footer";
import { FooterBenefits } from "./footer-benefits";
import { FooterTop } from "./footer-top";
import { FooterMain } from "./footer-main";
import { FooterAbout } from "./footer-about";
import { FooterBottom } from "./footer-bottom";

export function SiteFooter() {
  return (
    <footer dir="rtl" className="w-full border-t border-[#EDF0F2] bg-white text-[#263746]">
      <div className="mx-auto w-full max-w-[1580px] px-4 sm:px-6 lg:px-8">
        <FooterBenefits />
        <FooterTop socials={footerSocials} />
        <FooterMain groups={footerLinkGroups} trustItems={footerTrustItems} />
        <FooterAbout
          title={footerAbout.title}
          shortText={footerAbout.shortText}
          moreText={footerAbout.moreText}
        />
        <div className="pb-4">
          <FooterBottom copyright={footerCopyright} />
        </div>
      </div>
    </footer>
  );
}
