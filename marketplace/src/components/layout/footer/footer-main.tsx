import type { FooterLinkGroup, FooterTrustItem } from "@/types/footer";
import { FooterLinks } from "./footer-links";
import { FooterMobileAccordion } from "./footer-mobile-accordion";
import { FooterTrust } from "./footer-trust";

type Props = { groups: FooterLinkGroup[]; trustItems: FooterTrustItem[] };

export function FooterMain({ groups, trustItems }: Props) {
  return (
    <div className="grid grid-cols-1 gap-8 border-b border-[#E9EEF2] py-8 sm:py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)] lg:items-center lg:gap-12 lg:[direction:ltr]">
      <div className="hidden lg:block">
        <FooterTrust items={trustItems} />
      </div>
      <div className="hidden lg:block">
        <FooterLinks groups={groups} />
      </div>
      <div className="space-y-7 lg:hidden">
        <FooterTrust items={trustItems} />
        <FooterMobileAccordion groups={groups} />
      </div>
    </div>
  );
}
