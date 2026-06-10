import type { I18nText } from "@/i18n/config";

export const personalVision: { icon: string; text: I18nText }[] = [
  {
    icon: "BrainCircuit",
    text: {
      fr: "Maîtriser le développement d'applications d'IA pour la gestion des entreprises.",
      en: "Master the development of AI applications for business management.",
    },
  },
  {
    icon: "Atom",
    text: {
      fr: "Maîtriser le fonctionnement des ordinateurs quantiques.",
      en: "Master how quantum computers work.",
    },
  },
  {
    icon: "Landmark",
    text: {
      fr: "Maîtriser la finance mondiale et comprendre le système bancaire.",
      en: "Master global finance and understand the banking system.",
    },
  },
];

export type CreationVision = {
  id: string;
  icon: string;
  title: I18nText;
  description: I18nText;
};

export const creationVisions: CreationVision[] = [
  {
    id: "university-ai",
    icon: "School",
    title: {
      fr: "La meilleure app de gestion universitaire au monde",
      en: "The world's best university-management app",
    },
    description: {
      fr: "Une application web de gestion universitaire de référence mondiale, avec une IA intégrée au cœur de chaque décision.",
      en: "A world-class university-management web application, with AI built into every decision.",
    },
  },
  {
    id: "africa-network",
    icon: "Network",
    title: {
      fr: "Le réseau des jeunes entrepreneurs africains",
      en: "The young African entrepreneurs network",
    },
    description: {
      fr: "Un réseau social de jeunes entrepreneurs africains, propulsé par une IA experte en gestion business.",
      en: "A social network of young African entrepreneurs, powered by an AI expert in business management.",
    },
  },
  {
    id: "qit",
    icon: "Cpu",
    title: {
      fr: "QIT — Quantum Intelligent Tablet",
      en: "QIT — Quantum Intelligent Tablet",
    },
    description: {
      fr: "Une tablette quantique intelligente capable de gérer les affaires des élèves, étudiants et travailleurs africains en leur absence — sans aucune perte d'argent.",
      en: "An intelligent quantum tablet able to run the businesses of African students and workers in their absence — with zero money lost.",
    },
  },
];
