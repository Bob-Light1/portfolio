import type { I18nText } from "@/i18n/config";

export type Project = {
  slug: string;
  name: string;
  category: I18nText;
  tagline: I18nText;
  description: I18nText;
  problem: I18nText;
  solution: I18nText;
  build: I18nText;
  stack: string[];
  status: "live" | "wip";
  /** Embed URL (YouTube/Vimeo) or MP4 path. Leave empty until ready. */
  videoUrl?: string;
  /** Direct link to the live project. Leave empty until ready. */
  liveUrl?: string;
  githubUrl?: string;
  /** Optional downloadable asset (e.g. PDF). */
  downloadUrl?: string;
  /** Real cover screenshot in /public (e.g. "/projects/mezik.webp"). Falls back to the gradient. */
  coverImage?: string;
  /** Extra screenshots shown in the detail-page gallery. */
  screenshots?: string[];
  /** Gradient used for the visual placeholder. */
  gradient: [string, string];
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "mezik",
    name: "mezik",
    category: { fr: "Plateforme SaaS — Streaming musical premium", en: "SaaS platform — Premium music streaming" },
    tagline: {
      fr: "Une plateforme de streaming musical mondiale, pensée pour une clientèle exigeante.",
      en: "A global music-streaming platform built for a discerning audience.",
    },
    description: {
      fr: "Plateforme de streaming musical premium : lecture audio HLS, paiements Stripe, traduction par IA, temps réel (Socket.io), recherche full-text et upload transcodé. Architecture modulaire et sécurisée du backend NestJS jusqu'au frontend immersif Next.js.",
      en: "Premium music-streaming platform: HLS audio playback, Stripe payments, AI translation, real-time (Socket.io), full-text search and transcoded uploads. A modular, secure architecture from the NestJS backend to the immersive Next.js frontend.",
    },
    problem: {
      fr: "Offrir une expérience d'écoute haut de gamme, mondiale et multilingue, exige une infrastructure capable de gérer le streaming audio, les paiements, le temps réel et la sécurité à grande échelle.",
      en: "Delivering a premium, global and multilingual listening experience requires infrastructure able to handle audio streaming, payments, real-time and security at scale.",
    },
    solution: {
      fr: "Une architecture découplée : un backend NestJS/Prisma/PostgreSQL robuste (auth JWT RS256, 2FA, files BullMQ/Redis, transcodage HLS) et un frontend Next.js 15 luxueux (lecteur Howler.js, formes d'onde, animations Framer Motion).",
      en: "A decoupled architecture: a robust NestJS/Prisma/PostgreSQL backend (JWT RS256 auth, 2FA, BullMQ/Redis queues, HLS transcoding) and a luxurious Next.js 15 frontend (Howler.js player, waveforms, Framer Motion animations).",
    },
    build: {
      fr: "Conception complète du domaine, modèles Prisma, API REST documentée (Swagger), pipeline de transcodage audio (ffmpeg/HLS), paiements Stripe avec webhooks, traduction asynchrone (DeepL → fallback OpenAI), gateway WebSocket, et une UI accessible et immersive multilingue (12+ langues, RTL).",
      en: "End-to-end domain design, Prisma models, documented REST API (Swagger), audio transcoding pipeline (ffmpeg/HLS), Stripe payments with webhooks, async translation (DeepL → OpenAI fallback), WebSocket gateway, and an accessible, immersive multilingual UI (12+ languages, RTL).",
    },
    stack: ["NestJS", "Prisma", "PostgreSQL", "Redis", "BullMQ", "Socket.io", "Stripe", "Next.js 15", "TanStack Query", "Howler.js", "Tailwind"],
    status: "wip",
    gradient: ["#7c3aed", "#2563eb"],
    featured: true,
  },
  {
    slug: "erp-universitaire",
    name: "University ERP",
    category: { fr: "Application web — ERP de gestion universitaire", en: "Web application — University management ERP" },
    tagline: {
      fr: "Un ERP enterprise-grade pour piloter des campus universitaires en toute sécurité.",
      en: "An enterprise-grade ERP to run university campuses securely.",
    },
    description: {
      fr: "Système de gestion scolaire/universitaire multi-campus : isolation stricte des données par campus, contrôle d'accès par rôles (RBAC), tableaux de bord analytiques et interface multilingue. En production.",
      en: "Multi-campus school/university management system: strict per-campus data isolation, role-based access control (RBAC), analytics dashboards and a multilingual interface. In production.",
    },
    problem: {
      fr: "Les établissements multi-campus ont besoin d'un système central fiable, mais le moindre défaut d'isolation des données entre campus crée une faille de sécurité critique.",
      en: "Multi-campus institutions need a reliable central system, but any flaw in cross-campus data isolation creates a critical security vulnerability.",
    },
    solution: {
      fr: "Un backend Node/Express/MongoDB durci : filtre de campus appliqué côté serveur pour chaque requête, RBAC complet (admin, directeur, gestionnaire de campus, enseignant, étudiant) et validation des opérations inter-campus avant écriture.",
      en: "A hardened Node/Express/MongoDB backend: a server-side campus filter applied to every query, full RBAC (admin, director, campus manager, teacher, student) and validation of cross-campus operations before any write.",
    },
    build: {
      fr: "Modélisation Mongoose, sécurisation de l'isolation multi-campus, API REST, et un frontend React 19 + MUI riche (i18next multilingue avec support RTL, graphiques Recharts, animations Framer Motion). Déployé en production.",
      en: "Mongoose modeling, multi-campus isolation hardening, REST API, and a rich React 19 + MUI frontend (multilingual i18next with RTL support, Recharts charts, Framer Motion animations). Deployed to production.",
    },
    stack: ["Node.js", "Express", "MongoDB", "Mongoose", "React 19", "MUI", "i18next", "Recharts", "Vite"],
    status: "live",
    // ERP backend API is live in production:
    liveUrl: "https://foruni-backend.onrender.com",
    coverImage: "/projects/erp-universitaire.png",
    gradient: ["#2563eb", "#06b6d4"],
    featured: true,
  },
  {
    slug: "portail-partenaire",
    name: "Partner Portal",
    category: { fr: "Application web — Portail de pré-inscription viral", en: "Web application — Viral pre-registration portal" },
    tagline: {
      fr: "Un portail d'acquisition viral, gamifié et multilingue, branché sur l'ERP.",
      en: "A viral, gamified and multilingual acquisition portal, plugged into the ERP.",
    },
    description: {
      fr: "Portail public de pré-inscription connecté à l'ERP universitaire : capture de leads, quiz, compétition mensuelle avec compte à rebours, badge partageable, et boucle virale WhatsApp avec attribution partenaire — le tout en 8 langues.",
      en: "Public pre-registration portal connected to the university ERP: lead capture, quizzes, a monthly competition with countdown, shareable badge, and a WhatsApp viral loop with partner attribution — all in 8 languages.",
    },
    problem: {
      fr: "Convertir des prospects en pré-inscrits demande un parcours engageant, partageable et traçable, sans exposer l'ERP ni ses secrets côté navigateur.",
      en: "Converting prospects into pre-registrants requires an engaging, shareable and trackable journey, without exposing the ERP or its secrets to the browser.",
    },
    solution: {
      fr: "Une app Next.js 15 totalement découplée de l'ERP : tous les appels passent par des route handlers serveur (clé API jamais exposée), attribution partenaire persistée par cookies, et contenu dynamique bilingue servi par l'ERP.",
      en: "A Next.js 15 app fully decoupled from the ERP: all calls go through server route handlers (the API key never reaches the browser), partner attribution persisted via cookies, and bilingual dynamic content served by the ERP.",
    },
    build: {
      fr: "Architecture i18n à 8 locales (dont l'arabe en RTL), gamification (quiz, classement, compétition mensuelle), badge QR partageable, propagation du code de parrainage dans les liens WhatsApp, et intégration analytics privacy-first.",
      en: "8-locale i18n architecture (including RTL Arabic), gamification (quiz, leaderboard, monthly competition), shareable QR badge, referral-code propagation across WhatsApp links, and privacy-first analytics integration.",
    },
    stack: ["Next.js 15", "TypeScript", "Tailwind 4", "next-intl", "React Hook Form", "Zod", "Zustand"],
    status: "wip",
    coverImage: "/projects/portail-partenaire.png",
    screenshots: ["/projects/portail-partenaire-quiz.png"],
    gradient: ["#06b6d4", "#7c3aed"],
    featured: true,
  },
  {
    slug: "king-city",
    name: "King City",
    category: { fr: "Application web — Gestion de cité universitaire", en: "Web application — Student residence management" },
    tagline: {
      fr: "L'application web qui gère une cité universitaire réelle à Yaoundé.",
      en: "The web app running a real student residence in Yaoundé.",
    },
    description: {
      fr: "Application web de gestion conçue et déployée pour King City, une cité universitaire à Yaoundé (face UPAC) : gestion des résidents, des chambres et des opérations courantes, utilisée en conditions réelles.",
      en: "A management web app designed and deployed for King City, a student residence in Yaoundé (facing UPAC): residents, rooms and day-to-day operations, used in real conditions.",
    },
    problem: {
      fr: "La gestion manuelle d'une cité universitaire (résidents, chambres, paiements) est source d'erreurs et de pertes de temps.",
      en: "Running a student residence manually (residents, rooms, payments) is error-prone and time-consuming.",
    },
    solution: {
      fr: "Une application web centralisée et simple d'usage qui digitalise la gestion quotidienne de la cité et donne au gérant une vue claire en temps réel.",
      en: "A centralized, easy-to-use web application that digitizes daily operations and gives the manager a clear, real-time view.",
    },
    build: {
      fr: "Conception du modèle de données, des écrans de gestion et déploiement de l'application en production pour un usage réel par la cité.",
      en: "Data model design, management screens and production deployment for real use by the residence.",
    },
    stack: ["React", "Node.js", "Express", "MongoDB"],
    status: "live",
    gradient: ["#f59e0b", "#2563eb"],
    featured: false,
  },
  {
    slug: "cursus-erp-ia",
    name: "Cursus ERP & IA",
    category: { fr: "Ingénierie pédagogique — Cursus Informatique & IA", en: "Instructional design — CS & AI curriculum" },
    tagline: {
      fr: "Un cursus académique structuré pour former au développement et à l'IA.",
      en: "A structured academic curriculum to train in development and AI.",
    },
    description: {
      fr: "Conception d'un cursus académique complet (plan de cours ERP, parcours de prérequis) pour la formation en informatique et en intelligence artificielle, en français et en anglais.",
      en: "Design of a complete academic curriculum (ERP course plan, prerequisite tracks) for training in computer science and artificial intelligence, in French and English.",
    },
    problem: {
      fr: "Former efficacement à l'informatique et à l'IA exige un parcours pédagogique clair, progressif et orienté projet.",
      en: "Training people effectively in CS and AI requires a clear, progressive and project-oriented learning path.",
    },
    solution: {
      fr: "Un cursus structuré en parcours et prérequis, documenté et prêt à l'emploi, démontrant des compétences en ingénierie pédagogique et en rédaction technique.",
      en: "A curriculum structured into tracks and prerequisites, documented and ready to use, demonstrating instructional-design and technical-writing skills.",
    },
    build: {
      fr: "Rédaction des plans de cours, définition des prérequis et des parcours d'apprentissage, en versions française et anglaise.",
      en: "Authoring of course plans, definition of prerequisites and learning tracks, in French and English versions.",
    },
    stack: ["Instructional design", "Technical writing", "AI", "Curriculum"],
    status: "live",
    gradient: ["#7c3aed", "#f59e0b"],
    featured: false,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
