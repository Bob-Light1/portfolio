# Document de Conception — Portfolio Web International de Bob Guiogna

| Champ | Valeur |
|---|---|
| **Titre du document** | Document de Conception — Portfolio Web International de Bob Guiogna |
| **Projet** | Portfolio personnel & professionnel à vocation internationale |
| **Auteur / Maître d'ouvrage** | Bob Guiogna — Ingénieur Logiciel Full-Stack & Stratège Marketing (Yaoundé, Cameroun) |
| **Développeur** | Bob Guiogna (auto-développement, assisté par IA) |
| **Version** | 1.0 — Document initial |
| **Date** | Juin 2026 |
| **Statut** | Approuvé pour développement |
| **Technologie cible** | Next.js 15 (App Router) • TypeScript • Tailwind CSS • Framer Motion |
| **Internationalisation** | Bilingue FR / EN (next-intl), architecture extensible |
| **Hébergement prévu** | Vercel (gratuit, CDN mondial, HTTPS auto) |
| **URL cible** | `bobguiogna.com` (futur) ou `bobguiogna.vercel.app` |

---

## ◼ RÉSUMÉ EXÉCUTIF

### Objectif du projet
Concevoir et développer un **portfolio web haut de gamme à vocation internationale** servant de
vitrine commerciale et technique à Bob Guiogna. L'objectif est de **vendre ses applications, ses
compétences en développement logiciel et ses services de stratégie marketing** à des clients et
partenaires aussi bien à Yaoundé qu'à l'échelle mondiale (Afrique, Europe, international anglophone).

Ce portfolio est conçu comme une **preuve par l'acte** : sa qualité technique (Next.js, performance,
i18n, design soigné) démontre directement le niveau de son auteur.

### Contexte
Bob Guiogna est développeur full-stack et stratège marketing basé à Yaoundé. Il a déjà conçu et
développé des applications complètes et ambitieuses — une **plateforme de streaming musical premium
(mezik)**, un **ERP de gestion universitaire enterprise-grade (university)**, un **portail de
pré-inscription viral multilingue (partner)** — et collaboré avec des organisations réelles
(Global SprachInstitut, Fonction Publique du Cameroun, JEDBY, King City). Il a besoin d'une vitrine
unique, crédible et internationale pour convertir cette expertise en clients et opportunités.

### Résultat attendu
Un portfolio **bilingue, responsive, ultra-rapide, animé et professionnel**, déployé sur Vercel,
intégrant des **démonstrations vidéo**, des **liens directs vers les projets en production**, des
**témoignages clients** et des **appels à l'action** clairs (WhatsApp, formulaire, prise de
rendez-vous). Le portfolio doit positionner Bob comme un partenaire technique fiable de niveau
international.

---

## ◼ TABLE DES MATIÈRES

| Section | Titre |
|---|---|
| 1 | Objectifs et périmètre du projet |
| 2 | Profil des utilisateurs cibles (personas) |
| 3 | Architecture et structure du site |
| 4 | Description détaillée de chaque section |
| 5 | Charte graphique et design |
| 6 | Spécifications techniques |
| 7 | Maquettes fils de fer (wireframes) |
| 8 | Contenu textuel recommandé (bilingue + SEO) |
| 9 | Plan de développement et livrables |
| 10 | Tests, performance et mise en ligne |
| 11 | Évolutions futures (roadmap v2) |

---

## 1. OBJECTIFS ET PÉRIMÈTRE DU PROJET

### Objectifs principaux
- **Vendre les applications** de Bob (mezik, ERP universitaire, portail partenaire) à l'international.
- **Positionner Bob comme ingénieur logiciel full-stack** crédible auprès de clients et recruteurs mondiaux.
- **Vendre les services de stratégie marketing** (globale & digitale) à des entreprises et institutions.
- **Démontrer par l'acte** la maîtrise technique (le site lui-même est une vitrine de code).
- **Générer des contacts entrants qualifiés** : WhatsApp, formulaire, email, prise de rendez-vous.
- **Mettre en avant les démonstrations vidéo** et les liens live de chaque projet.

### Objectifs secondaires
- Améliorer le référencement (SEO international FR + EN) et le partage social (Open Graph).
- Servir de socle évolutif (blog technique, études de cas détaillées, espace téléchargement de CV).
- Rester **maintenable en autonomie**, sans CMS, avec un contenu structuré et typé.
- Construire une **marque personnelle** cohérente et mémorisable.

### Ce qui est DANS le périmètre (v1)
- ◼ Site one-page enrichi + pages détail projet (architecture hybride)
- ◼ Bilingue FR / EN avec sélecteur de langue
- ◼ Design responsive (mobile-first → desktop)
- ◼ Démonstrations vidéo intégrées par projet
- ◼ Liens directs vers les projets en production
- ◼ Section témoignages clients
- ◼ Formulaire de contact fonctionnel (sans backend)
- ◼ Bouton WhatsApp flottant
- ◼ Déploiement gratuit sur Vercel + HTTPS

### Ce qui est HORS périmètre (v1)
- ◼ Blog dynamique / CMS (prévu v2)
- ◼ Espace client / authentification
- ◼ Paiement en ligne / e-commerce
- ◼ Backend & base de données propres au portfolio
- ◼ Nom de domaine personnalisé payant (achat ultérieur)

---

## 2. PROFIL DES UTILISATEURS CIBLES (PERSONAS)

| Persona | Profil | Besoin | Ce qu'il cherche sur le portfolio |
|---|---|---|---|
| **Client / startup internationale** | PME, startup ou fondateur (Europe, Afrique, Amérique du Nord) cherchant un partenaire technique fiable. | Concevoir & livrer une application web ou mobile professionnelle. | Projets réels en production, stack technique, vidéos de démo, liens live, témoignages, contact rapide. |
| **Institution / entreprise (marketing)** | Direction d'institut, ONG, organisation politique ou commerciale. | Une stratégie marketing globale & digitale qui convertit. | Études de cas marketing (Global SprachInstitut, JEDBY), résultats, méthode, crédibilité. |
| **Recruteur / partenaire tech** | Entreprise ou CTO cherchant un ingénieur full-stack senior-junior à fort potentiel. | Profil technique solide, réalisations concrètes, vision. | Compétences, langages, GitHub/projets, architecture des apps, vision long terme. |
| **Établissement scolaire / étudiant** | École, université, parent ou étudiant. | Un enseignant en informatique & IA, ou une solution de gestion. | Expérience d'enseignement, ERP universitaire, cursus, sérieux et résultats. |
| **Décideur africain** | Entrepreneur ou institution au Cameroun / Afrique francophone. | Solutions digitales locales, fiables et abordables. | Preuve d'ancrage local (King City, Fonction Publique), contact WhatsApp direct, langue FR. |

---

## 3. ARCHITECTURE ET STRUCTURE DU SITE

**Structure choisie : one-page enrichi + pages détail.** La page d'accueil présente l'essentiel
sous forme de sections à ancres ; chaque projet majeur dispose d'une **page détail dédiée**
(`/projets/[slug]`) avec vidéo de démonstration, captures, stack et lien live. Ce choix combine la
fluidité d'un one-page et la profondeur nécessaire pour vendre des applications complexes à
l'international.

| URL / Ancre | Section | Contenu principal | Priorité |
|---|---|---|---|
| `/[locale]` (`#hero`) | Hero / Accroche | Nom, titre, accroche, CTA, photo, sélecteur de langue | ◼ Critique |
| `#about` | À propos | Bio, parcours, valeurs, ce qui différencie Bob | ◼ Critique |
| `#services` | Services | 6 cartes de services (dev web, mobile, sites, marketing, marketing digital, enseignement) | ◼ Critique |
| `#projects` | Réalisations | Grille de projets phares avec vignette vidéo + lien live | ◼ Critique |
| `/projets/[slug]` | Détail projet | Vidéo démo, problème/solution, stack, captures, lien live | ◼ Critique |
| `#skills` | Compétences | Langages, frameworks, outils, IA, soft skills | ◼ Important |
| `#collaborations` | Collaborations | Logos & cas (Global SprachInstitut, Fonction Publique, JEDBY, King City) | ◼ Important |
| `#vision` | Vision | Vision personnelle & projets de création (université IA, réseau entrepreneurs, QIT) | ◼ Différenciant |
| `#testimonials` | Témoignages | Citations de clients & partenaires | ◼ Important |
| `#contact` | Contact | Formulaire, WhatsApp, email, réseaux, prise de RDV | ◼ Critique |
| Flottant | Bouton WhatsApp | Bouton vert flottant sur toutes les pages | ◼ Critique |

> ◼ La barre de navigation reste fixe (sticky) au défilement, avec sélecteur de langue FR/EN et
> changement de thème clair/sombre. Les ancres permettent le partage de liens directs vers chaque section.

---

## 4. DESCRIPTION DÉTAILLÉE DE CHAQUE SECTION

### 4.1 SECTION HERO — L'accroche décisive

**Contenu requis**
- Photo professionnelle de Bob (fond neutre, tenue soignée) ou avatar/logo de marque.
- Nom complet : **Bob Guiogna**
- Titre professionnel : *Ingénieur Logiciel Full-Stack & Stratège Marketing — Yaoundé · International*
- Accroche FR : *« Je conçois et je livre des applications web et mobiles de niveau mondial — et la stratégie marketing qui les fait grandir. »*
- Accroche EN : *« I design and ship world-class web & mobile applications — and the marketing strategy that grows them. »*
- 3 boutons CTA : **[Voir mes projets]** · **[Discutons sur WhatsApp]** · **[Télécharger mon CV]**
- Bandeau de confiance : logos/mention des collaborations + chiffres clés.

**Règles de design**
- Fond : dégradé sombre profond + effet *mesh/aurora* animé léger (Framer Motion).
- Texte clair sur fond sombre, accent en bleu électrique / teal.
- Animation d'entrée (fadeIn / slideUp) douce et performante.
- Hauteur ~100vh desktop, auto mobile.
- Sélecteur de langue + toggle thème visibles dès le hero.

### 4.2 SECTION À PROPOS

**Texte suggéré (FR, à personnaliser) :**
> « Je suis Bob Guiogna, ingénieur logiciel full-stack et stratège marketing basé à Yaoundé.
> Je conçois des produits numériques ambitieux — d'une plateforme de streaming musical premium à un
> ERP de gestion universitaire enterprise-grade — en m'appuyant sur des stacks modernes (Next.js,
> NestJS, React, Django) et une utilisation avancée de l'IA. J'accompagne aussi entreprises et
> institutions dans leur stratégie marketing globale et digitale. Mon objectif : transformer des
> idées complexes en produits fiables, élégants et rentables, à l'échelle internationale. »

**Éléments visuels :** photo secondaire + **chiffres clés** :
`4+ applications complètes` · `8 langues` (portail partenaire) · `4 collaborations institutionnelles` · `100% full-stack & IA-augmenté`.

### 4.3 SECTION SERVICES — Les cartes de services

> Règle de rédaction : commencer par le **bénéfice client**, pas par la tâche.

| Service | Icône | Description (bénéfice) | Tarif indicatif |
|---|---|---|---|
| **Applications web** | `code` / `globe` | Des applications web rapides, sécurisées et scalables (Next.js, React, Django). De l'idée à la production. | Sur devis |
| **Applications mobiles (Android & iOS)** | `smartphone` | Une présence mobile native et fluide pour toucher vos utilisateurs partout. | Sur devis |
| **Création de sites web** | `layout` | Un site vitrine professionnel, responsive et optimisé SEO, livré rapidement. | À partir de 150 000 FCFA |
| **Stratégie marketing** | `target` | Une stratégie marketing globale qui clarifie votre positionnement et accélère votre croissance. | Sur devis |
| **Stratégie marketing digital** | `trending-up` | Acquisition, contenu, réseaux et conversion : un plan digital mesurable et orienté résultats. | Sur devis |
| **Enseignement Informatique & IA** | `graduation-cap` | Cours d'informatique et d'intelligence artificielle (jusqu'au niveau L1), en ligne ou présentiel. | 10–20 $/h |

**Note de design :** chaque service = 1 carte (fond clair/sombre selon thème, ombre douce, icône
colorée, titre, description, bouton **[Demander un devis]**). Grille 1 col. mobile / 2 tablette / 3 desktop.

### 4.4 SECTION RÉALISATIONS (PORTFOLIO)

Chaque projet majeur : **vignette vidéo de démonstration**, titre, pitch d'une ligne, badges de
stack, **bouton [Voir le projet] (page détail)** et **[Lien live]**.

| Projet | Type | Description à afficher | Démo / Lien |
|---|---|---|---|
| **mezik** | Plateforme SaaS — streaming musical premium | Plateforme de streaming musical mondiale haut de gamme : lecture HLS, paiements Stripe, traduction IA, temps réel (Socket.io). Backend NestJS/Prisma/PostgreSQL, frontend Next.js 15. | Vidéo démo + lien live |
| **university (ERP)** | Application web — ERP de gestion universitaire | ERP enterprise-grade : isolation multi-campus sécurisée, RBAC, tableaux de bord, multilingue. Node/Express/MongoDB + React/MUI. **En production.** | Vidéo démo + lien live (Render) |
| **partner** | Application web — portail de pré-inscription viral | Portail public d'acquisition : quiz, compétition mensuelle, gamification, boucle virale WhatsApp, 8 langues. Next.js 15 + next-intl. | Vidéo démo + lien live |
| **King City** | Application web — gestion de cité universitaire | Application de gestion d'une cité universitaire à Yaoundé (face UPAC), utilisée en conditions réelles. | Vidéo démo + capture |
| **Courses / Cursus ERP & IA** | Ingénierie pédagogique | Conception d'un cursus académique structuré (prérequis, parcours) pour la formation en informatique & IA. | PDF téléchargeable |

> **Démonstration vidéo :** chaque carte projet intègre une vidéo (hébergée sur YouTube/Vimeo en
> *unlisted*, ou MP4 optimisé) en lecture *lightbox*. **Lien direct** vers la page d'accueil/live de
> chaque projet en production. Les projets sans démo encore prête affichent « Démo bientôt disponible ».

### 4.5 SECTION COMPÉTENCES

- **Langages :** JavaScript (React, Next.js, Express), Python (Django), C, C++, Java (bases).
- **Frameworks/Runtime :** Next.js, NestJS, React, Express, Django, Node.js.
- **Outils :** VS Code, Postman, Ubuntu/Linux, Git, Docker, Prisma, MongoDB, PostgreSQL.
- **IA (depuis 2026) :** Claude Code & Claude (principal), ChatGPT (secondaire), Gemini & Grok (tertiaire).
- **Marketing :** stratégie globale, marketing digital, acquisition, contenu.
- **Soft / autres :** Français & Anglais, Excel, Word, Canva, bases musicales, enseignement.

Représentation : **tags + barres de niveau** regroupés par catégorie, avec animation au scroll.

### 4.6 SECTION COLLABORATIONS

Bandeau de **preuve sociale** présentant les organisations avec lesquelles Bob a collaboré :

| Organisation | Rôle de Bob | Résultat / valeur |
|---|---|---|
| **Global SprachInstitut** (institut d'allemand & immigration, Yaoundé) | Conception & pilotage de la stratégie marketing globale | Positionnement et acquisition renforcés |
| **Fonction Publique du Cameroun** | Enseignement (Maths, Physique, Chimie, Informatique — 6ᵉ à Terminale) | Formation de nombreux élèves |
| **JEDBY** (Jeunesse Dynamique du Président Biya) | Conception de la stratégie marketing de campagne présidentielle | Stratégie de campagne à grande échelle |
| **King City** (cité universitaire, Yaoundé — face UPAC) | Conception & déploiement d'une application web de gestion | Gestion réelle de la cité |

### 4.7 SECTION VISION (différenciant international)

Section narrative inspirante positionnant Bob comme **bâtisseur de produits à fort impact**.

- **Vision personnelle :** maîtriser le développement d'applications d'IA pour la gestion
  d'entreprise ; comprendre les ordinateurs quantiques ; maîtriser la finance mondiale et le
  système bancaire.
- **Vision de création (projets phares) :**
  1. **La meilleure application web de gestion universitaire au monde**, avec une IA intégrée.
  2. **Un réseau social de jeunes entrepreneurs africains**, propulsé par une IA experte en gestion business.
  3. **Le QIT — Quantum Intelligent Tablet :** une tablette quantique intelligente capable de gérer
     les affaires des élèves, étudiants et travailleurs africains en leur absence, sans perte d'argent.

### 4.8 SECTION TÉMOIGNAGES

Carrousel de 2 à 4 citations (client, partenaire institutionnel, élève). Au lancement, afficher
les retours des collaborations existantes ; sinon mention « Témoignages en cours de collecte —
premières missions 2026 ». Chaque témoignage : citation, nom, rôle/organisation, photo/initiales.

### 4.9 SECTION CONTACT

- Formulaire (Nom / Email / Sujet / Message) via **Formspree** ou **Resend** (route API Next.js).
- **WhatsApp** : `+237 674 20 73 81` (lien `wa.me`).
- **Email** : `boblagno6@gmail.com`.
- **Réseaux** : GitHub, LinkedIn (à fournir).
- **Prise de rendez-vous** : lien Calendly optionnel.
- Bouton WhatsApp flottant présent sur toutes les pages.

---

## 5. CHARTE GRAPHIQUE ET DESIGN

### 5.1 Palette de couleurs (thème sombre dominant, clair en option)

| Rôle | Couleur | HEX | Usage |
|---|---|---|---|
| Fond principal (sombre) | Noir bleuté profond | `#0A0E1A` | Fond global, hero |
| Surface | Bleu nuit | `#111827` | Cartes, sections |
| Accent primaire | Bleu électrique | `#2563EB` | CTA, liens, focus |
| Accent secondaire | Cyan / Teal | `#06B6D4` | Survols, dégradés, mise en valeur |
| Accent tertiaire | Violet | `#7C3AED` | Dégradés hero, sections vision |
| Succès / chaleur | Ambre | `#F59E0B` | Highlights humains, chiffres clés |
| Texte principal | Blanc cassé | `#F3F4F6` | Corps de texte (sur sombre) |
| Texte secondaire | Gris clair | `#9CA3AF` | Légendes, notes |
| WhatsApp | Vert WhatsApp | `#25D366` | Bouton flottant uniquement |

> Thème clair (toggle) : fonds `#FFFFFF` / `#F4F6F9`, texte `#111827`, mêmes accents.

### 5.2 Typographie

| Élément | Police | Taille | Poids |
|---|---|---|---|
| Titre principal (H1) | Poppins / Space Grotesk | 2.5–4rem | 700 |
| Titres de section (H2) | Poppins | 1.8–2.4rem | 600 |
| Sous-titres (H3) | Poppins | 1.2–1.6rem | 500 |
| Corps de texte | Inter | 1rem (16px) | 400 |
| Boutons / Nav | Inter / Poppins | 0.9–1rem | 500–600 |
| Mono (code/badges) | JetBrains Mono | 0.85rem | 400 |

Import via `next/font` (Google Fonts) — chargement optimisé, zéro CLS.

### 5.3 Style visuel
- **Glassmorphism** léger sur les cartes, ombres douces, coins arrondis (`rounded-2xl`).
- **Micro-interactions** (hover, tilt léger, apparition au scroll) via Framer Motion.
- **Dégradés** bleu→violet→cyan pour les accents et titres clés.
- Iconographie **lucide-react**. Badges de stack en mono.

---

## 6. SPÉCIFICATIONS TECHNIQUES

### Stack technologique
- **Next.js 15 (App Router)** + **TypeScript** (strict).
- **Tailwind CSS** (design tokens, dark mode).
- **next-intl** pour le bilingue FR/EN (routing `/[locale]`).
- **Framer Motion** pour les animations.
- **lucide-react** (icônes), **next/font** (typographie), **next/image** (images optimisées).
- **React Hook Form + Zod** pour le formulaire de contact.
- **Formspree** (sans backend) ou **route API Next.js + Resend** pour l'envoi d'emails.
- **next-themes** pour le toggle clair/sombre.
- Vidéos : composant *lightbox* (YouTube/Vimeo embed ou `<video>` MP4 optimisé).

### Architecture du contenu
- Données projets/services/témoignages **typées** dans `src/content/` (TypeScript), pour une
  maintenance sans CMS et une cohérence bilingue (`{ fr, en }`).

### Hébergement & déploiement
- **Vercel** : déploiement continu depuis GitHub, HTTPS auto, CDN mondial, previews par PR.
- Domaine : `*.vercel.app` (gratuit) puis domaine personnalisé `bobguiogna.com` (futur).

### Performance requise
- **Core Web Vitals** : LCP < 2.5 s, CLS < 0.1, INP < 200 ms.
- Score Lighthouse **> 90** (mobile & desktop).
- Images **WebP/AVIF** optimisées via `next/image`, vidéos en *lazy-load*.

### Compatibilité & responsive
- **Mobile-first.** Breakpoints Tailwind : `sm 640 / md 768 / lg 1024 / xl 1280`.
- Navigateurs : Chrome (priorité), Firefox, Edge, Safari ; Android & iOS.
- Menu burger mobile, navigation sticky, smooth scroll.
- **Accessibilité** : contraste AA, navigation clavier, `alt` sur images, focus visibles.

### SEO & partage
- `<html lang>` dynamique, balises `title`/`description` par locale, **hreflang FR/EN**.
- **Open Graph** + Twitter Card (image de marque), `sitemap.xml`, `robots.txt`.
- Données structurées **JSON-LD** (`Person`, `WebSite`).

---

## 7. MAQUETTES FILS DE FER (WIREFRAMES)

### 7.1 Wireframe Desktop (défilement vertical)

```
◼ NAV FIXE | Logo BG · À propos · Services · Projets · Compétences · Vision · Contact | [FR/EN] [☾] [WhatsApp]
──────────────────────────────────────────────────────────────────────────────────────────
HERO        Nom + Titre + Accroche + [Voir mes projets] [WhatsApp] [CV]        [ Photo / Visuel ]
            Bandeau confiance : Global SprachInstitut · Fonction Publique · JEDBY · King City
──────────────────────────────────────────────────────────────────────────────────────────
À PROPOS    [ Photo ]   Bio · 4 chiffres clés (4+ apps · 8 langues · 4 collabs · IA)
──────────────────────────────────────────────────────────────────────────────────────────
SERVICES — Titre de section
[App web]      [App mobile]      [Site web]
[Marketing]    [Marketing dig.]  [Enseignement IA]
──────────────────────────────────────────────────────────────────────────────────────────
PROJETS — Titre de section
[▶ Vidéo mezik]   mezik — streaming premium        [Voir] [Live]
[▶ Vidéo ERP]     university — ERP universitaire    [Voir] [Live]
[▶ Vidéo partner] partner — portail viral 8 langues [Voir] [Live]
[▶ King City]     gestion de cité universitaire     [Voir]
──────────────────────────────────────────────────────────────────────────────────────────
COMPÉTENCES — Langages · Frameworks · Outils · IA · Marketing (tags + barres)
──────────────────────────────────────────────────────────────────────────────────────────
COLLABORATIONS — Global SprachInstitut · Fonction Publique · JEDBY · King City
──────────────────────────────────────────────────────────────────────────────────────────
VISION — Vision personnelle + 3 projets de création (Université IA · Réseau · QIT)
──────────────────────────────────────────────────────────────────────────────────────────
TÉMOIGNAGES — Carrousel de citations clients/partenaires
──────────────────────────────────────────────────────────────────────────────────────────
CONTACT — Formulaire (Nom/Email/Sujet/Message) + WhatsApp + Email + RDV
──────────────────────────────────────────────────────────────────────────────────────────
FOOTER — © 2026 Bob Guiogna · Yaoundé, Cameroun · International · réseaux sociaux
```

### 7.2 Wireframe page détail projet `/projets/[slug]`

```
◼ NAV FIXE
HERO PROJET — Titre + pitch + badges de stack + [Lien live] [Code GitHub]
[ ▶ VIDÉO DE DÉMONSTRATION (lightbox / player intégré) ]
LE PROBLÈME → LA SOLUTION → CE QUE J'AI CONSTRUIT (architecture, choix techniques)
GALERIE DE CAPTURES (carrousel)
RÉSULTATS / IMPACT + technologies
[ CTA : Un projet similaire ? Discutons → WhatsApp / Contact ]
```

> Sur mobile : grilles 3 colonnes → 1 colonne, menu hamburger, vidéos en pleine largeur.

---

## 8. CONTENU TEXTUEL RECOMMANDÉ (BILINGUE + SEO)

### 8.1 Métadonnées SEO

- **`<title>` (FR)** : Bob Guiogna — Ingénieur Logiciel Full-Stack & Stratège Marketing | Yaoundé
- **`<title>` (EN)** : Bob Guiogna — Full-Stack Software Engineer & Marketing Strategist | Cameroon
- **`meta description` (FR)** : Développeur full-stack & stratège marketing à Yaoundé. Applications web & mobiles, ERP, stratégie marketing. Discutons de votre projet.
- **`meta description` (EN)** : Full-stack developer & marketing strategist. Web & mobile apps, ERP systems, growth strategy. Let's build your product.
- **Mots-clés** : full-stack developer Cameroon, Next.js developer, web app development, mobile app, marketing strategy, ERP, freelance Yaoundé.
- **`hreflang`** : `fr`, `en`. **Open Graph** : `og:title`, `og:description`, `og:image` (visuel de marque).

### 8.2 Textes clés à préparer (gabarits)

| Texte | Longueur cible | Conseils |
|---|---|---|
| Accroche hero | 1–2 lignes | « Je » + verbe d'action + bénéfice + ambition internationale. |
| Bio (À propos) | 100–140 mots | Parcours, produits réels, stack, IA, marketing, ambition mondiale. |
| Description service | 30–50 mots | Commencer par le bénéfice client, pas la tâche. |
| Description projet | 50–80 mots | Contexte → Ce qui a été construit → Stack → Résultat/impact. |
| CTA | 3–7 mots | « Discutons sur WhatsApp », « Demander un devis », « Voir le projet ». |

> Tout contenu est rédigé en **FR et EN** et stocké en `{ fr, en }` dans `src/content/`.

---

## 9. PLAN DE DÉVELOPPEMENT ET LIVRABLES

| Étape | Tâche | Livrable |
|---|---|---|
| 1 — Préparation | Rassembler photo, textes FR/EN, vidéos de démo, liens live, logos collaborations. | Dossier `/public/assets/` + `src/content/` |
| 2 — Scaffold | Initialiser Next.js 15 + TS + Tailwind + next-intl + Framer Motion. | Projet qui build |
| 3 — Design system | Tokens couleurs, typographie `next/font`, thème clair/sombre, composants UI de base. | `globals.css` + composants |
| 4 — Sections | Hero, À propos, Services, Projets, Compétences, Collaborations, Vision, Témoignages, Contact, Footer. | Page d'accueil complète |
| 5 — Pages projet | Template `/projets/[slug]` + vidéos + galeries. | Pages détail |
| 6 — i18n | Messages FR/EN, sélecteur de langue, hreflang. | Site bilingue |
| 7 — Contact | Formulaire (Formspree/Resend) + WhatsApp flottant. | Formulaire fonctionnel |
| 8 — SEO & perf | Métadonnées, OG, sitemap, JSON-LD, optimisation images/vidéos. | Lighthouse > 90 |
| 9 — Tests | Mobile (Android/iOS), Chrome/Firefox/Safari, accessibilité. | Site validé |
| 10 — Mise en ligne | Push GitHub + déploiement Vercel. | URL publique |

> Le développement étant **assisté par IA (Claude Code)**, les délais sont fortement compressés.

---

## 10. TESTS, PERFORMANCE ET MISE EN LIGNE

### Checklist fonctionnelle
- ◻ Toutes les sections s'affichent correctement (FR & EN)
- ◻ Sélecteur de langue + toggle thème fonctionnent
- ◻ Navigation sticky + smooth scroll sur ancres
- ◻ Menu burger mobile s'ouvre/ferme
- ◻ Vidéos de démo se lancent (lightbox)
- ◻ Liens live des projets s'ouvrent dans un nouvel onglet
- ◻ Formulaire de contact envoie les messages
- ◻ Bouton WhatsApp ouvre la conversation (`+237 674 20 73 81`)
- ◻ CV PDF téléchargeable

### Checklist design, SEO & accessibilité
- ◻ Responsive smartphone (Android & iOS)
- ◻ Contraste AA, focus clavier, `alt` sur images
- ◻ `title`/`description` + `hreflang` FR/EN remplis
- ◻ Open Graph + favicon présents
- ◻ Lighthouse > 90 (mobile)
- ◻ `sitemap.xml` + `robots.txt` + JSON-LD
- ◻ URL partageable ajoutée aux profils & WhatsApp Bio

### Ressources gratuites recommandées
| Ressource | Utilité |
|---|---|
| Vercel | Hébergement gratuit, CDN, HTTPS, CI/CD |
| Google Fonts (via next/font) | Poppins, Inter, JetBrains Mono |
| lucide-react | Icônes |
| Formspree / Resend | Formulaire sans backend |
| TinyPNG / Squoosh | Compression images |
| Cloudflare Stream / YouTube unlisted | Hébergement vidéos de démo |
| PageSpeed / Lighthouse | Tests de performance |
| remove.bg | Détourage photo de profil |

---

## 11. ÉVOLUTIONS FUTURES (ROADMAP V2)

- Blog technique & études de cas détaillées (MDX).
- Domaine personnalisé `bobguiogna.com`.
- Multilingue étendu (allemand pour Global SprachInstitut, etc.).
- Espace de prise de rendez-vous intégré (Calendly / Cal.com).
- Statistiques & analytics privacy-first (Plausible / PostHog).
- Page dédiée « Stratégie Marketing » avec études de cas chiffrées.
- Génération automatique du CV PDF depuis les données du portfolio.

---

*Document de Conception v1.0 • Portfolio Web International de Bob Guiogna • Yaoundé, Cameroun • Juin 2026*
*« Chaque ligne de code de ce portfolio est une démonstration de compétence. »*
