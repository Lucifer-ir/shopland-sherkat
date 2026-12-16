
export type FooterSocial = {
  id: string;
  label: string;
  href: string;
  icon:
    | "instagram"
    | "whatsapp"
    | "github"
    | "linkedin"
    | "x"
    | "telegram"
    | "youtube"
    | "facebook";
};

export type FooterTrustItem = {
  id: string;
  title: string;
  image: string;
  href?: string;
  alt?: string;
};

export type FooterLink = {
  label: string;
  href: string;
};

export type FooterLinkGroup = {
  id: string;
  title: string;
  links: FooterLink[];
};
