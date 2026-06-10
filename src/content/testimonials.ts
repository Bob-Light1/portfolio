import type { I18nText } from "@/i18n/config";

export type Testimonial = {
  id: string;
  quote: I18nText;
  author: string;
  role: I18nText;
  initials: string;
};

/**
 * PLACEHOLDER testimonials — replace the quotes/authors with real client
 * approvals before publishing. Keep the bilingual {fr,en} structure.
 */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote: {
      fr: "Bob a structuré toute notre stratégie marketing avec une rigueur remarquable. Les résultats ont dépassé nos attentes.",
      en: "Bob structured our entire marketing strategy with remarkable rigor. The results exceeded our expectations.",
    },
    author: "Global SprachInstitut",
    role: { fr: "Institut de langue & immigration, Yaoundé", en: "Language & immigration institute, Yaoundé" },
    initials: "GS",
  },
  {
    id: "t2",
    quote: {
      fr: "L'application web qu'il a développée pour notre cité a transformé notre gestion quotidienne. Fiable et simple à utiliser.",
      en: "The web app he built for our residence transformed our daily operations. Reliable and easy to use.",
    },
    author: "King City",
    role: { fr: "Cité universitaire, Yaoundé", en: "Student residence, Yaoundé" },
    initials: "KC",
  },
  {
    id: "t3",
    quote: {
      fr: "Un développeur sérieux et un excellent pédagogue. Il explique l'informatique et l'IA avec une clarté rare.",
      en: "A serious developer and an excellent teacher. He explains computing and AI with rare clarity.",
    },
    author: "Étudiant·e",
    role: { fr: "Cours d'informatique & IA", en: "Computer science & AI student" },
    initials: "ET",
  },
];
