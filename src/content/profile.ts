import type { I18nText } from "@/i18n/config";

const phoneRaw = "237674207381";

export const profile = {
  name: "Bob Guiogna",
  initials: "BG",
  title: {
    fr: "Ingénieur Logiciel Full-Stack & Stratège Marketing",
    en: "Full-Stack Software Engineer & Marketing Strategist",
  } as I18nText,
  location: {
    fr: "Yaoundé, Cameroun · International",
    en: "Yaoundé, Cameroon · Worldwide",
  } as I18nText,
  email: "boblagno6@gmail.com",
  phoneDisplay: "+237 674 20 73 81",
  phoneRaw,
  whatsapp: `https://wa.me/${phoneRaw}`,
  // Update these with your real profile URLs:
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  cvUrl: "/cv-bob-guiogna.pdf",

  tagline: {
    fr: "Je conçois et je livre des applications web et mobiles de niveau mondial — et la stratégie marketing qui les fait grandir.",
    en: "I design and ship world-class web & mobile applications — and the marketing strategy that grows them.",
  } as I18nText,

  about: {
    fr: "Je suis Bob Guiogna, ingénieur logiciel full-stack et stratège marketing basé à Yaoundé. Je conçois des produits numériques ambitieux — d'une plateforme de streaming musical premium à un ERP de gestion universitaire enterprise-grade — avec des stacks modernes (Next.js, NestJS, React, Django) et une utilisation avancée de l'IA. J'accompagne aussi entreprises et institutions dans leur stratégie marketing globale et digitale. Mon objectif : transformer des idées complexes en produits fiables, élégants et rentables, à l'échelle internationale.",
    en: "I'm Bob Guiogna, a full-stack software engineer and marketing strategist based in Yaoundé. I build ambitious digital products — from a premium music-streaming platform to an enterprise-grade university ERP — with modern stacks (Next.js, NestJS, React, Django) and advanced AI workflows. I also help companies and institutions with global and digital marketing strategy. My goal: turn complex ideas into reliable, elegant and profitable products, on a global scale.",
  } as I18nText,

  stats: [
    {
      value: "4+",
      label: { fr: "Applications complètes", en: "Complete applications" } as I18nText,
    },
    {
      value: "8",
      label: { fr: "Langues supportées", en: "Languages supported" } as I18nText,
    },
    {
      value: "4",
      label: { fr: "Collaborations majeures", en: "Major collaborations" } as I18nText,
    },
    {
      value: "100%",
      label: { fr: "Full-stack & IA-augmenté", en: "Full-stack & AI-augmented" } as I18nText,
    },
  ],
};

export type Profile = typeof profile;
