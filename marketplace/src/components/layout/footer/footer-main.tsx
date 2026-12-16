
import type {
  FooterLinkGroup,
  FooterTrustItem,
} from "@/types/footer";

import { FooterLinks } from "./footer-links";
import { FooterMobileAccordion } from "./footer-mobile-accordion";
import { FooterTrust } from "./footer-trust";

type Props = {
  groups: FooterLinkGroup[];
  trustItems: FooterTrustItem[];
};

export function FooterMain({ groups, trustItems }: Props) {
  return (
    <div className="grid grid-cols-1 gap-5 py-5 sm:gap-7 sm:py-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-start lg:gap-10">

      {/* دسکتاپ: لوگوهای اعتماد */}
      <div className="hidden lg:block">
        <FooterTrust items={trustItems} />
      </div>

      {/* دسکتاپ: ستون لینک‌ها */}
      <div className="hidden lg:block">
        <FooterLinks groups={groups} />
      </div>

      {/* موبایل و تبلت */}
      <div className="space-y-4 lg:hidden">
        <FooterTrust items={trustItems} />
        <FooterMobileAccordion groups={groups} />
      </div>

    </div>
  );
}
