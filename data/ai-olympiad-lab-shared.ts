import {
  danielBenceMukLinkedInUrl,
  emiliaSerbanLinkedInUrl,
  ianStefanCazacuLinkedInUrl,
  iulianNistorLinkedInUrl,
  mateiPopLinkedInUrl,
  razvanStanLinkedInUrl,
  type StudentItem
} from "@/data/ai-olympiad-lab";

export const siteOrigin = "https://manudragomir.ai";

export const labRoutes = {
  ro: "/ai-olympiad-lab",
  en: "/en/ai-olympiad-lab"
} as const;

/** Documented results from prior AI Olympiad coaching (not attributed to AI Olympiad Lab as an organization). */
export const coachedStudentAchievements: StudentItem[] = [
  {
    href: danielBenceMukLinkedInUrl,
    label: "Bence-Muk Daniel",
    results: ["ONIA 2026 — silver medal + national team", "IOAI 2026 — bronze medal"]
  },
  {
    href: iulianNistorLinkedInUrl,
    label: "Nistor Iulian",
    results: [
      "ONIA 2025 — bronze medal",
      "ONIA 2026 — bronze medal + national team",
      "ROAI 2026 — bronze medal",
      "CEOAI 2026 — silver medal",
      "IOAI 2026 — bronze medal"
    ]
  },
  {
    href: mateiPopLinkedInUrl,
    label: "Pop Matei",
    results: [
      "ONIA 2025 — participation",
      "ONIA 2026 — bronze medal + national team",
      "ROAI 2026 — gold medal",
      "IOAI 2026 — bronze medal"
    ]
  },
  {
    href: razvanStanLinkedInUrl,
    label: "Stan Razvan",
    results: ["ONIA 2026 — participation"]
  },
  {
    href: emiliaSerbanLinkedInUrl,
    label: "Șerban Emilia",
    results: ["ONIA 2026 — bronze medal"]
  },
  {
    href: ianStefanCazacuLinkedInUrl,
    label: "Ștefan-Cazacu Ian",
    results: ["ONIA 2025 — bronze medal", "ONIA 2026 — participation", "ROAI 2026 — bronze medal"]
  }
];