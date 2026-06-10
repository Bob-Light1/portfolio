import type { I18nText } from "@/i18n/config";

export type SkillGroup = {
  id: string;
  icon: string;
  title: I18nText;
  items: { name: string; level?: number }[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    icon: "Code2",
    title: { fr: "Langages", en: "Languages" },
    items: [
      { name: "JavaScript / TypeScript", level: 92 },
      { name: "Python", level: 80 },
      { name: "Java", level: 55 },
      { name: "C / C++", level: 55 },
    ],
  },
  {
    id: "frameworks",
    icon: "Boxes",
    title: { fr: "Frameworks & Runtime", en: "Frameworks & Runtime" },
    items: [
      { name: "Next.js", level: 90 },
      { name: "React", level: 90 },
      { name: "NestJS", level: 80 },
      { name: "Express", level: 85 },
      { name: "Django", level: 78 },
      { name: "Node.js", level: 88 },
    ],
  },
  {
    id: "tools",
    icon: "Wrench",
    title: { fr: "Outils & Bases de données", en: "Tools & Databases" },
    items: [
      { name: "VS Code" },
      { name: "Postman" },
      { name: "Ubuntu / Linux" },
      { name: "Git" },
      { name: "MongoDB" },
      { name: "PostgreSQL" },
      { name: "Prisma" },
    ],
  },
  {
    id: "ai",
    icon: "Sparkles",
    title: { fr: "IA (depuis 2026)", en: "AI (since 2026)" },
    items: [
      { name: "Claude Code & Claude" },
      { name: "ChatGPT" },
      { name: "Gemini" },
      { name: "Grok" },
    ],
  },
  {
    id: "marketing",
    icon: "Megaphone",
    title: { fr: "Marketing & Business", en: "Marketing & Business" },
    items: [
      { name: "Stratégie marketing globale" },
      { name: "Marketing digital" },
      { name: "Acquisition & contenu" },
      { name: "Canva" },
    ],
  },
  {
    id: "soft",
    icon: "Languages",
    title: { fr: "Langues & autres", en: "Languages & other" },
    items: [
      { name: "Français" },
      { name: "English" },
      { name: "Excel / Word" },
      { name: "Enseignement" },
      { name: "Bases musicales" },
    ],
  },
];
