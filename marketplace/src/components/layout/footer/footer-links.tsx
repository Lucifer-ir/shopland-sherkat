import Link from "next/link";
import type { FooterLinkGroup } from "@/types/footer";

type Props = { groups: FooterLinkGroup[] };

export function FooterLinks({ groups }: Props) {
  return (
    <div className="grid grid-cols-2 gap-x-7 gap-y-8 sm:grid-cols-4 sm:gap-x-5" dir="rtl">
      {groups.map((group) => (
        <section key={group.id} className="min-w-0">
          <h3 className="mb-5 text-[13px] font-extrabold text-[#263746]">{group.title}</h3>
          <span className="mb-4 block h-[2px] w-7 rounded-full bg-[#398BC5]" />
          <ul className="space-y-3">
            {group.links.map((link) => (
              <li key={`${group.id}-${link.href}-${link.label}`}>
                <Link href={link.href} className="inline-block text-[11px] leading-5 text-[#788692] transition-all duration-200 hover:translate-x-[-2px] hover:text-[#398BC5]">{link.label}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
