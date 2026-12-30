import type { Lang } from "./i18n";

export type ToolCategory = "sweden" | "education" | "dev" | "apps";

export interface ToolItem {
  id: string;
  title: { sv: string; en: string };
  url: string;
  category: ToolCategory;
  badge: { sv: string; en: string };
  description: { sv: string; en: string };
}

export const TOOLS_LIST: ToolItem[] = [
  {
    id: "medborgarskapsprov",
    title: { sv: "Medborgarskapsprov", en: "Medborgarskapsprov" },
    url: "https://indomet.github.io/medborgarskapsprov/",
    category: "sweden",
    badge: { sv: "498 frågor", en: "498 questions" },
    description: {
      sv: "Övningsportal med 498 frågor, provsimulering på tid och boken Sverige i fokus.",
      en: "498 practice questions, timed mock exams, and the full Sverige i fokus study guide.",
    },
  },
  {
    id: "migrationsstatistik",
    title: { sv: "Migrationsstatistik", en: "Migrationsstatistik" },
    url: "https://indomet.github.io/migrationsstatistik/",
    category: "sweden",
    badge: { sv: "Statistik", en: "Live data" },
    description: {
      sv: "Handläggningstider, beviljandegrad och beslutsdata från Migrationsverket.",
      en: "Processing times, approval rates, and historical decision data for Sweden.",
    },
  },
  {
    id: "begaran-om-att-avgora-arende",
    title: {
      sv: "Begäran om att avgöra ärende",
      en: "Request to conclude a case",
    },
    url: "https://indomet.github.io/begaran-om-att-avgora-arende/",
    category: "sweden",
    badge: { sv: "Blankett 270011", en: "Form 270011" },
    description: {
      sv: "Räkna ut tidigaste måldatum enligt 12 § FL och guide för blankett 270011.",
      en: "Target date calculator (12 § Administrative Procedure Act) & form 270011 guide.",
    },
  },
  {
    id: "date-magic-assist",
    title: { sv: "Dagar mellan datum", en: "Date Calculator" },
    url: "https://indomet.github.io/date-magic-assist/",
    category: "sweden",
    badge: { sv: "Kalkylator", en: "Calculator" },
    description: {
      sv: "Räkna dagar, veckor, arbetsdagar och frånvaro mellan flera datum.",
      en: "Count exact days, business days, and multi-trip duration between dates.",
    },
  },
  {
    id: "exam-archive",
    title: { sv: "Exam Archive", en: "Exam Archive" },
    url: "https://indomet.github.io/exam-archive/",
    category: "education",
    badge: { sv: "3 800+ tentor", en: "3,800+ exams" },
    description: {
      sv: "Sökbart arkiv med 3 800+ gamla tentor och lösningar från Chalmers, GU och LNU.",
      en: "Searchable archive of 3,800+ past university exams and solutions (Chalmers, GU, LNU).",
    },
  },
  {
    id: "chalmers-course-archive",
    title: { sv: "Chalmers Course Archive", en: "Chalmers Course Archive" },
    url: "https://indomet.github.io/chalmers-course-archive/",
    category: "education",
    badge: { sv: "2 600+ kurser", en: "2,600+ courses" },
    description: {
      sv: "2 600+ kurssidor från Chalmers, arkiverade Canvas-rum och studenttips.",
      en: "2,600+ Chalmers course pages, archived Canvas rooms, and anonymous student tips.",
    },
  },
  {
    id: "paperbench",
    title: { sv: "Paperbench", en: "Paperbench" },
    url: "https://indomet.github.io/Paperbench/",
    category: "dev",
    badge: { sv: "60+ PDF-verktyg", en: "60+ PDF tools" },
    description: {
      sv: "60+ gratis PDF- och dokumentverktyg direkt i webbläsaren — helt privat.",
      en: "60+ private in-browser PDF and document tools that never upload your files.",
    },
  },
  {
    id: "gitdownloader",
    title: { sv: "GitDownloader", en: "GitDownloader" },
    url: "https://indomet.github.io/GitDownloader/",
    category: "dev",
    badge: { sv: "ZIP-verktyg", en: "ZIP extractor" },
    description: {
      sv: "Ladda ner enskilda mappar eller filer från GitHub som ZIP utan att klona.",
      en: "Download specific GitHub subfolders or files directly as a ZIP archive.",
    },
  },
  {
    id: "becreative",
    title: { sv: "BeCreative Toolbox", en: "BeCreative Toolbox" },
    url: "https://indomet.github.io/becreative/",
    category: "dev",
    badge: { sv: "23 metoder", en: "23 methods" },
    description: {
      sv: "Interaktiv samling av 23 metoder för idégenerering, brainstorming och design.",
      en: "Interactive collection of 23 ideation, brainstorming, and design techniques.",
    },
  },
  {
    id: "chromedriver",
    title: { sv: "ChromeDriver Helper", en: "ChromeDriver Helper" },
    url: "https://indomet.github.io/chromedriver/",
    category: "dev",
    badge: { sv: "Selenium / QA", en: "Selenium / QA" },
    description: {
      sv: "Snabbreferens och versionsmatchning för ChromeDriver-binärer.",
      en: "Quick version matcher and download helper for ChromeDriver binaries.",
    },
  },
  {
    id: "macs-gatukok",
    title: { sv: "Mac's Gatukök", en: "Mac's Gatukök" },
    url: "https://www.macsgatukok.se/",
    category: "apps",
    badge: { sv: "Kundprojekt", en: "Client site" },
    description: {
      sv: "Restauranghemsida i Majorna, Göteborg — meny, omdömen och direktuppringning.",
      en: "Restaurant website in Majorna, Gothenburg — menu, reviews, and quick calling.",
    },
  },
  {
    id: "chroma-rush",
    title: { sv: "Chroma Rush: Color Runner", en: "Chroma Rush: Color Runner" },
    url: "https://play.google.com/store/apps/details?id=com.indomet.colormatch",
    category: "apps",
    badge: { sv: "Android", en: "Android" },
    description: {
      sv: "Eget färgreaktions-arkadspel publicerat på Google Play.",
      en: "Original color-reflex arcade game published on Google Play.",
    },
  },
  {
    id: "indomet-hub",
    title: { sv: "Indomet Hub", en: "Indomet Hub" },
    url: "https://indomet.github.io/",
    category: "apps",
    badge: { sv: "Portal", en: "Hub" },
    description: {
      sv: "Guider, artiklar och hela verktygskatalogen samlad på ett ställe.",
      en: "Guides, articles, and the full public tools hub in one place.",
    },
  },
];

export const TOOLS_COPY: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    description: string;
    all: string;
    categories: Record<ToolCategory, string>;
    fullDirectory: string;
    close: string;
  }
> = {
  sv: {
    eyebrow: "Projekt & verktyg",
    heading: "Fria webbverktyg & projekt",
    description:
      "Snabba länkar till publika verktyg, arkiv och appar byggda av Indomet — samlade utan att ta plats på startsidan.",
    all: "Alla",
    categories: {
      sweden: "Sverige",
      education: "Studier",
      dev: "Utvecklare",
      apps: "Webb & Appar",
    },
    fullDirectory: "Öppna hela katalogen",
    close: "Stäng",
  },
  en: {
    eyebrow: "Projects & tools",
    heading: "Free web tools & projects",
    description:
      "Quick links to public tools, archives, and apps built by Indomet — tucked away neatly so the main page stays focused.",
    all: "All",
    categories: {
      sweden: "Sweden",
      education: "Study",
      dev: "Developer",
      apps: "Web & Apps",
    },
    fullDirectory: "Open full directory",
    close: "Close",
  },
};
