# Portfolio — Bob Guiogna

Portfolio web international, bilingue (FR/EN), de Bob Guiogna — Ingénieur Logiciel
Full-Stack & Stratège Marketing (Yaoundé, Cameroun).

Construit avec **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS 4**,
**motion** (animations), **next-themes** (clair/sombre) et un i18n maison léger.

Le document de conception complet est dans [`DOCUMENT_DE_CONCEPTION.md`](./DOCUMENT_DE_CONCEPTION.md).

## Démarrage

```bash
npm run dev      # développement → http://localhost:3000 (redirige vers /fr)
npm run build    # build de production
npm run start    # serveur de production
npm run lint     # ESLint
```

## Structure

```
src/
├── app/
│   ├── [locale]/                # pages localisées (fr | en)
│   │   ├── layout.tsx           # <html>, fonts, thème, nav, footer, metadata, hreflang
│   │   ├── page.tsx             # page d'accueil (assemble les sections) + JSON-LD
│   │   └── projets/[slug]/      # page détail projet (vidéo, problème/solution, stack)
│   ├── globals.css              # design tokens (clair/sombre) + utilitaires
│   ├── sitemap.ts / robots.ts   # SEO
│   └── favicon.ico
├── proxy.ts                     # ex-"middleware" (Next 16) — détection & routing de locale
├── i18n/
│   ├── config.ts                # locales, helper pick()
│   └── dictionaries.ts          # libellés d'interface FR/EN
├── content/                     # DONNÉES ÉDITABLES (bilingues {fr,en})
│   ├── profile.ts               # nom, contact, accroche, bio, chiffres clés
│   ├── services.ts              # 6 services
│   ├── projects.ts              # projets (vidéo, lien live, stack…)
│   ├── skills.ts                # compétences & outils
│   ├── collaborations.ts        # Global SprachInstitut, Fonction Publique, JEDBY, King City
│   ├── vision.ts                # vision personnelle + projets de création (QIT…)
│   └── testimonials.ts          # témoignages (À REMPLACER par de vrais avis)
└── components/                  # layout/, sections/, ui/, providers/
```

## Personnaliser le contenu

Tout le contenu vit dans `src/content/` en bilingue `{ fr, en }`. Points à compléter :

- **`profile.ts`** : `github`, `linkedin`, `cvUrl` (placez votre CV dans `public/cv-bob-guiogna.pdf`).
- **`projects.ts`** : pour chaque projet, renseignez :
  - `videoUrl` → URL d'intégration YouTube/Vimeo (`https://www.youtube.com/embed/XXXX`)
    ou un MP4 dans `public/` (`/demos/mezik.mp4`). Tant que vide → « Démo bientôt disponible ».
  - `liveUrl` → lien direct vers le projet en production.
  - `githubUrl`, `downloadUrl` (optionnels).
  - `coverImage` → vraie capture de couverture (voir « Images » ci-dessous).
  - `screenshots` → tableau d'images pour la galerie de la page détail.
- **`testimonials.ts`** : remplacez les avis (placeholders) par de vrais témoignages clients.

### Images / captures
Les vignettes projet utilisent un dégradé de marque par défaut (aucune image cassée).
Pour une vraie capture, déposez l'image dans `public/projects/` et renseignez
`coverImage: "/projects/mon-projet.png"` dans `src/content/projects.ts`. Idem pour
`screenshots` (galerie). `next/image` optimise automatiquement (WebP/AVIF).

Déjà intégrées (captures réelles générées depuis vos apps) :
- `partner` → `public/projects/portail-partenaire.png` + `…-quiz.png`
- `university` (ERP) → `public/projects/erp-universitaire.png`

Pour les **vidéos de démo**, renseignez `videoUrl` (URL d'intégration YouTube/Vimeo
`https://www.youtube.com/embed/XXXX`, ou un MP4 dans `public/demos/…`). Tant que vide,
le bouton affiche « Démo bientôt disponible ».

## i18n
- Locales dans `src/i18n/config.ts`. Le `proxy.ts` redirige `/` vers la langue détectée.
- Libellés d'interface dans `src/i18n/dictionaries.ts` (gardez les clés FR et EN alignées).
- Contenu dynamique via `pick(obj, locale)`.

## Déploiement (Vercel)
1. `git init && git add . && git commit -m "feat: portfolio"` puis push sur GitHub.
2. Importez le dépôt sur [vercel.com](https://vercel.com) — détection Next.js automatique.
3. Variable d'env (optionnelle) : `NEXT_PUBLIC_SITE_URL` = votre URL finale
   (utilisée par les metadata, hreflang, sitemap, OG). Voir `.env.example`.
4. Déployez. HTTPS et CDN mondial inclus.

## Formulaire de contact
Le formulaire poste vers la route serveur `src/app/api/contact/route.ts`, qui envoie
réellement le message si vous configurez **une** des options (voir `.env.example`) :

- **Resend** (`RESEND_API_KEY` + `CONTACT_FROM_EMAIL` sur un domaine vérifié) — recommandé.
- **Formspree** (`FORMSPREE_ENDPOINT`) — le plus simple, sans domaine.

Si rien n'est configuré, le formulaire **ouvre automatiquement le client mail** de
l'utilisateur (repli, fonctionne partout). Un champ honeypot bloque les bots.
