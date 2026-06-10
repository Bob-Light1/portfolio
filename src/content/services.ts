import type { I18nText } from "@/i18n/config";

export type Service = {
  id: string;
  icon: string; // lucide-react icon name
  title: I18nText;
  description: I18nText;
  price: I18nText;
  accent: "primary" | "secondary" | "tertiary" | "accent";
};

export const services: Service[] = [
  {
    id: "web-apps",
    icon: "Globe",
    title: { fr: "Applications web", en: "Web applications" },
    description: {
      fr: "Des applications web rapides, sécurisées et scalables (Next.js, React, Django). De l'idée à la production.",
      en: "Fast, secure and scalable web applications (Next.js, React, Django). From idea to production.",
    },
    price: { fr: "Sur devis", en: "On request" },
    accent: "primary",
  },
  {
    id: "mobile-apps",
    icon: "Smartphone",
    title: { fr: "Applications mobiles (Android & iOS)", en: "Mobile apps (Android & iOS)" },
    description: {
      fr: "Une présence mobile native et fluide pour atteindre vos utilisateurs partout, sur tous les écrans.",
      en: "A native, fluid mobile presence to reach your users everywhere, on every screen.",
    },
    price: { fr: "Sur devis", en: "On request" },
    accent: "secondary",
  },
  {
    id: "websites",
    icon: "LayoutTemplate",
    title: { fr: "Création de sites web", en: "Website creation" },
    description: {
      fr: "Un site vitrine professionnel, responsive et optimisé pour le SEO, livré rapidement.",
      en: "A professional, responsive and SEO-optimized showcase website, delivered fast.",
    },
    price: { fr: "À partir de 150 000 FCFA", en: "From 150,000 FCFA" },
    accent: "tertiary",
  },
  {
    id: "marketing-strategy",
    icon: "Target",
    title: { fr: "Stratégie marketing", en: "Marketing strategy" },
    description: {
      fr: "Une stratégie marketing globale qui clarifie votre positionnement et accélère votre croissance.",
      en: "A global marketing strategy that clarifies your positioning and accelerates growth.",
    },
    price: { fr: "Sur devis", en: "On request" },
    accent: "accent",
  },
  {
    id: "digital-marketing",
    icon: "TrendingUp",
    title: { fr: "Stratégie marketing digital", en: "Digital marketing strategy" },
    description: {
      fr: "Acquisition, contenu, réseaux et conversion : un plan digital mesurable, orienté résultats.",
      en: "Acquisition, content, social and conversion: a measurable, results-driven digital plan.",
    },
    price: { fr: "Sur devis", en: "On request" },
    accent: "primary",
  },
  {
    id: "teaching",
    icon: "GraduationCap",
    title: { fr: "Enseignement Informatique & IA", en: "Computer Science & AI teaching" },
    description: {
      fr: "Cours d'informatique et d'intelligence artificielle (jusqu'au niveau L1), en ligne ou en présentiel.",
      en: "Computer science and artificial intelligence courses (up to undergraduate L1), online or in person.",
    },
    price: { fr: "10–20 $/h", en: "$10–20/hr" },
    accent: "secondary",
  },
];
