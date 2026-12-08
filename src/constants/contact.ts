export interface ContactSocialLink {
  id: string;
  title: string;
  href: string;
}

export const contactEmail = "hola@deboramilenova.com";

export const contactSocialLinks: ContactSocialLink[] = [
  {
    id: "instagram",
    title: "Instagram",
    href: "https://www.instagram.com/",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    href: "https://www.linkedin.com/",
  },
  {
    id: "behance",
    title: "Behance",
    href: "https://www.behance.net/",
  },
];
