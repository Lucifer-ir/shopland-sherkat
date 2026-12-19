import type { FooterLinkGroup, FooterTrustItem } from "@/types/footer";
import { FooterLinks } from "./footer-links";
import { FooterMobileAccordion } from "./footer-mobile-accordion";
import { FooterTrust } from "./footer-trust";

type Props = { groups: FooterLinkGroup[]; trustItems: FooterTrustItem[] };

export function FooterMain({ groups, trustItems }: Props) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-7 border-b border-[#EDF0F2] py-8 sm:py-9 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,2fr)] lg:gap-10 lg:[direction:ltr]">
      {/* سمت چپ: مجوزها؛ ارتفاع کادر هم‌تراز با ستون لینک‌ها */}
      <div className="hidden h-full lg:block">
        <FooterTrust items={trustItems} />
      </div>

      {/* سمت راست: ستون‌های لینک */}
      <div className="hidden lg:block">
        <FooterLinks groups={groups} />
      </div>

      {/* موبایل و تبلت */}
      <div className="space-y-5 lg:hidden">
        <FooterTrust items={trustItems} />
        <FooterMobileAccordion groups={groups} />
      </div>
    </div>
  );
}
