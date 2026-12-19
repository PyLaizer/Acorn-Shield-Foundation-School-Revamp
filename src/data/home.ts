export type IconTone = "gold" | "forest";

export interface TrustPillar {
  id: string;
  title: string;
  subtitle: string;
  icon: "book-open" | "shield-check" | "stethoscope" | "clock";
  tone: IconTone;
}

export interface ProgramPreview {
  id: string;
  title: string;
  ageLabel: string;
  badgeVariant: "gold" | "forest";
  description: string;
  placeholderLabel: string;
  href: string;
}

export interface SafetyFacility {
  id: string;
  title: string;
  description: string;
  icon: "stethoscope" | "shield-check" | "flame" | "users" | "bus" | "zap";
  tone: IconTone;
}

export interface GalleryPreviewItem {
  id: string;
  category: string;
  badgeVariant: "gold" | "forest";
  placeholderLabel: string;
  href: string;
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: "curriculum",
    title: "Nigerian + Montessori",
    subtitle: "Blended hands-on curriculum",
    icon: "book-open",
    tone: "gold",
  },
  {
    id: "security",
    title: "24/7 CCTV & Fire Safety",
    subtitle: "Secured Onike, Yaba campus",
    icon: "shield-check",
    tone: "forest",
  },
  {
    id: "nurse",
    title: "Qualified Nurse On-Site",
    subtitle: "Equipped school sick bay",
    icon: "stethoscope",
    tone: "gold",
  },
  {
    id: "care",
    title: "After-School & Saturday Care",
    subtitle: "Flexible support for working parents",
    icon: "clock",
    tone: "forest",
  },
];

export const PROGRAM_PREVIEWS: ProgramPreview[] = [
  {
    id: "creche",
    title: "Crèche",
    ageLabel: "3 Months – 2 Years",
    badgeVariant: "gold",
    description:
      "Safe, loving infant & toddler care with sensory play and structured rest routines.",
    placeholderLabel: "Photo Placeholder • Crèche Care Room (16:10)",
    href: "/programs#creche",
  },
  {
    id: "nursery",
    title: "Pre-School & Nursery",
    ageLabel: "Ages 2 – 5",
    badgeVariant: "forest",
    description:
      "Phonics, early numeracy, and Montessori hands-on discovery in warm classrooms.",
    placeholderLabel: "Photo Placeholder • Montessori Nursery Activity (16:10)",
    href: "/programs#nursery",
  },
  {
    id: "primary",
    title: "Primary School",
    ageLabel: "Grades 1 – 6",
    badgeVariant: "gold",
    description:
      "Strong Nigerian curriculum foundations in literacy, STEM, and character.",
    placeholderLabel: "Photo Placeholder • Primary Classroom Learning (16:10)",
    href: "/programs#primary",
  },
  {
    id: "extended-care",
    title: "Extended & Holiday Care",
    ageLabel: "Year-Round",
    badgeVariant: "forest",
    description:
      "After-School Care, Saturday Drop-off & Pick-up, and enriching Summer School.",
    placeholderLabel: "Photo Placeholder • After-School & Summer Club (16:10)",
    href: "/programs#extended-care",
  },
];

export const SAFETY_FACILITIES: SafetyFacility[] = [
  {
    id: "sick-bay",
    title: "Sick Bay & Qualified Nurse",
    description: "Immediate, professional medical care on campus.",
    icon: "stethoscope",
    tone: "forest",
  },
  {
    id: "cctv",
    title: "CCTV Surveillance & Security",
    description: "Controlled campus access and active monitoring.",
    icon: "shield-check",
    tone: "gold",
  },
  {
    id: "fire-safety",
    title: "Fire Alarm & Safety Systems",
    description: "Certified emergency readiness across classrooms.",
    icon: "flame",
    tone: "gold",
  },
  {
    id: "educators",
    title: "Trained & Caring Educators",
    description: "Experienced early-years and primary specialists.",
    icon: "users",
    tone: "forest",
  },
  {
    id: "transport",
    title: "School Transportation",
    description: "Functional, dependable pupil pick-up & drop-off.",
    icon: "bus",
    tone: "forest",
  },
  {
    id: "labs-power",
    title: "Labs, Studio & Steady Power",
    description: "Conducive learning spaces, playground, and backup power.",
    icon: "zap",
    tone: "gold",
  },
];

export const GALLERY_PREVIEWS: GalleryPreviewItem[] = [
  {
    id: "excursions",
    category: "Excursions",
    badgeVariant: "gold",
    placeholderLabel: "Photo Placeholder • Nike Art Gallery Excursion (4:3)",
    href: "/gallery?category=excursions",
  },
  {
    id: "theme-days",
    category: "Theme Days",
    badgeVariant: "forest",
    placeholderLabel: "Photo Placeholder • Green Day & Plant Learning (4:3)",
    href: "/gallery?category=theme-days",
  },
  {
    id: "cultural-arts",
    category: "Cultural & Arts",
    badgeVariant: "gold",
    placeholderLabel: "Photo Placeholder • Independence Day Performance (4:3)",
    href: "/gallery?category=cultural",
  },
  {
    id: "celebrations",
    category: "Celebrations",
    badgeVariant: "forest",
    placeholderLabel: "Photo Placeholder • Graduation & Children's Day (4:3)",
    href: "/gallery?category=celebrations",
  },
];
