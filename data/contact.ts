import { ContactLink } from "@/types";

export const contactLinks: ContactLink[] = [
  {
    type: "email",
    label: "Send an email to Boitumelo Kotane",
    href: "mailto:bkotane@icloud.com",
    icon: "email",
    opensInNewTab: false,
  },
  {
    type: "phone",
    label: "Call Boitumelo Kotane",
    href: "tel:+27815280418",
    icon: "phone",
    opensInNewTab: false,
  },
  {
    type: "github",
    label: "Visit Boitumelo Kotane's GitHub profile",
    href: "https://github.com/TumiKotane",
    icon: "github",
    opensInNewTab: true,
  },
  {
    type: "linkedin",
    label: "Visit Boitumelo Kotane's LinkedIn profile",
    href: "https://linkedin.com/in/boitumelo-kotane",
    icon: "linkedin",
    opensInNewTab: true,
  },
];
