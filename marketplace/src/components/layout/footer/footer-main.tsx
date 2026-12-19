import type { FooterLinkGroup, FooterTrustItem } from "@/types/footer";
import { FooterLinks } from "./footer-links";
import { FooterMobileAccordion } from "./footer-mobile-accordion";
import { FooterTrust } from "./footer-trust";

type Props = { groups: FooterLinkGroup[]; trustItems: FooterTrustItem[] };

export function FooterMain({ groups, trustItems }: Props) {
  return (
    <div className="grid grid-cols-1 items-start gap-6 border-b border-[#EDF0F2] py-6 sm:py-7 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,2fr)] lg:gap-10">
      <div className="hidden lg:block">
        <FooterTrust items={trustItems} />
      </div>
      <div className="hidden lg:block">
        <FooterLinks groups={groups} />
      </div>
      <div className="space-y-4 lg:hidden">
        <FooterTrust items={trustItems} />
        <FooterMobileAccordion groups={groups} />
      </div>
    </div>
  );
}
