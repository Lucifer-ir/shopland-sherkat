
import Link from "next/link";
import type { FooterLinkGroup } from "@/types/footer";

type Props = {
  groups: FooterLinkGroup[];
};

export function FooterLinks({ groups }: Props) {
  return (
    <div className="grid grid-cols-4 gap-5" dir="rtl">

      {groups.map((group) => (
        <section key={group.id} className="min-w-0">

          <h3 className="mb-4 text-[11px] font-bold text-[#263746]">
            {group.title}
          </h3>

          <ul className="space-y-3">
            {group.links.map((link) => (
              <li key={`${group.id}-${link.href}-${link.label}`}>
                <Link
                  href={link.href}
                  className="inline-block text-[10px] leading-5 text-[#77818B] transition-all duration-200 hover:translate-x-[-2px] hover:text-[#398BC5]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

        </section>
      ))}

    </div>
  );
}
