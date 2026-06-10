import type { I18nText } from "@/i18n/config";

export type Collaboration = {
  id: string;
  name: string;
  role: I18nText;
  result: I18nText;
  icon: string;
};

export const collaborations: Collaboration[] = [
  {
    id: "global-sprachinstitut",
    name: "Global SprachInstitut",
    role: {
      fr: "Conception & pilotage de la stratégie marketing globale",
      en: "Design & management of the global marketing strategy",
    },
    result: {
      fr: "Institut d'allemand & d'immigration (Yaoundé) — positionnement et acquisition renforcés.",
      en: "German-language & immigration institute (Yaoundé) — strengthened positioning and acquisition.",
    },
    icon: "Languages",
  },
  {
    id: "fonction-publique",
    name: "Fonction Publique du Cameroun",
    role: {
      fr: "Enseignement (Maths, Physique, Chimie, Informatique — 6ᵉ à Terminale)",
      en: "Teaching (Maths, Physics, Chemistry, IT — secondary to high school)",
    },
    result: {
      fr: "Formation de nombreux élèves dans le cadre du service public.",
      en: "Trained many students within the public-service framework.",
    },
    icon: "GraduationCap",
  },
  {
    id: "jedby",
    name: "JEDBY",
    role: {
      fr: "Conception de la stratégie marketing de campagne présidentielle",
      en: "Design of the presidential-campaign marketing strategy",
    },
    result: {
      fr: "Jeunesse Dynamique du Président Biya — stratégie de campagne à grande échelle.",
      en: "Dynamic Youth for President Biya — large-scale campaign strategy.",
    },
    icon: "Megaphone",
  },
  {
    id: "king-city",
    name: "King City",
    role: {
      fr: "Conception & déploiement d'une application web de gestion",
      en: "Design & deployment of a management web application",
    },
    result: {
      fr: "Cité universitaire (Yaoundé, face UPAC) — gestion digitalisée et utilisée en réel.",
      en: "Student residence (Yaoundé, facing UPAC) — digitized management used in production.",
    },
    icon: "Building2",
  },
];
