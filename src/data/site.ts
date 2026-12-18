export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  name: "Instagram" | "Facebook" | "YouTube";
  href: string;
  ariaLabel: string;
}

export const SITE_INFO = {
  name: "Acorn Shield Foundation School",
  shortName: "Acorn Shield",
  subtitle: "Foundation School",
  motto: "Safety Care Secured Frameworks for Learning...",
  tagline: "Where Excellence Meets Purpose",
  description:
    "Safety Care Secured Frameworks for Learning — nurturing confident, curious, and capable learners through Nigerian and Montessori education.",
  locationBadge: "Crèche • Nursery • Primary — Onike, Yaba, Lagos",
  address: "13, Yovi Street, Bickersteth Estate, Onike, Yaba, Lagos",
  landmark: "Opposite Oando Filling Station, Iwaya Road (behind UNILAG back gate)",
  phoneDisplay: "+234 906 446 7437",
  phoneHref: "tel:+2349064467437",
  whatsappHref:
    "https://wa.me/2349064467437?text=Hello%20Acorn%20Shield%20Foundation%20School%2C%20I%20would%20like%20to%20inquire%20about%20admissions.",
  email: "acornshieldfoundationschool@gmail.com",
  emailHref: "mailto:acornshieldfoundationschool@gmail.com",
  admissionsSession: "Admissions Open — 2026/2027",
  copyrightYear: 2026,
} as const;

export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Admissions", href: "/admissions" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const PROGRAM_LINKS: NavItem[] = [
  { label: "Crèche", href: "/programs#creche" },
  { label: "Pre-School & Nursery", href: "/programs#nursery" },
  { label: "Primary School (Grades 1–6)", href: "/programs#primary" },
  { label: "After-School & Saturday Care", href: "/programs#extended-care" },
  { label: "Summer School", href: "/programs#summer-school" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/acorn_shield_foundation_school/",
    ariaLabel: "Acorn Shield Foundation School on Instagram",
  },
  {
    name: "Facebook",
    href: "https://web.facebook.com/Acornshieldfoundationschool/",
    ariaLabel: "Acorn Shield Foundation School on Facebook",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@acornshieldfoundationschool",
    ariaLabel: "Acorn Shield Foundation School on YouTube",
  },
];
