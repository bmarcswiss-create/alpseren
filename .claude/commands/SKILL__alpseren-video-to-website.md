---
name: alpseren-video-to-website
description: Expérience scroll-driven vidéo pour ALPSEREN. Transforme 241 frames WebP en expérience cinématique pilotée par le scroll. Next.js 16 + Tailwind v4 + GSAP + Lenis.
---

Lire **`alpseren-frontend-design`** en complément. Toutes les règles de marque s'appliquent ici.

---

## 0. Fichiers Confirmés

| Fichier | Détail |
|---|---|
| Vidéo source | Video_Alpseren_1_0.mp4 |
| Durée | 10 secondes |
| Frames | 241 frames à 24fps |
| Résolution source | 3856 × 2148px |
| Résolution extraite | 1920px de large |
| Format frames | WebP qualité 80 |
| Dossier | `/public/frames/frame_0001.webp` … `frame_0241.webp` |

---

## 1. Architecture Fichiers

```
alpseren/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx          ← page principale
├── components/
│   ├── Header.tsx         ← logo + nav + switcher FR/EN
│   ├── Hero.tsx           ← section initiale plein écran
│   ├── VideoPhone.tsx     ← canvas des frames dans un iPhone (316×644)
│   ├── ScrollSections.tsx ← sections superposées
│   └── ContactForm.tsx    ← formulaire de contact
├── lib/
│   └── translations.ts    ← textes FR + EN
└── public/
    ├── ALPSEREN_*.svg     ← sources logo (inline dans components/Logo.tsx)
    └── frames/            ← 241 fichiers WebP
```

---

## 2. Séquence Scroll

```
[0%]      HERO
          Logo ALPSEREN centré, fond --night
          Tagline FR: "L'Excellence du Quotidien"
          Tagline EN: "Everyday Excellence"
          Scroll indicator "Découvrir ↓"

[0→8%]   TRANSITION
          Hero fade out
          Canvas circle-wipe (clip-path 0% → 75%)

[8→100%] CANVAS SCROLL-DRIVEN
          241 frames défilent avec le scroll
          Vue aérienne descendante sur propriété de nuit

[15→30%] Section Estate Management (gauche)
          Fond texte : rgba(45,41,38,0.82) sur mobile
          Animation : fade-up

[35→50%] Section Lifestyle Services (droite)
          Animation : slide-left

[55→70%] Overlay sombre --night (opacity 0.88)
          Marquee : "ESTATE MANAGEMENT · LIFESTYLE SERVICES · ALPSEREN ·"
          Opacity marquee : 0.08

[72→88%] Section Contact (centré)
          Formulaire : champs de `components/ContactForm.tsx`
          Animation : fade-up

[90→100%] CTA Final (persist)
           Logo + PRIVATE ESTATE & LIFESTYLE
           contact@alpseren.com
           Ne disparaît jamais
```

---

## 3. Contenu Sections Bilingue

### Estate Management
```
FR:
Label   : 01 / Estate Management
Heading : Votre Résidence,
          Notre Vigilance
Body    : Ménage, jardinage, coordination des prestataires.
          Votre propriété entretenue à la perfection, chaque jour.

EN:
Label   : 01 / Estate Management
Heading : Your Residence,
          Our Vigilance
Body    : Housekeeping, gardening, contractor coordination.
          Your property maintained to perfection, every day.
```

### Lifestyle Services
```
FR:
Label   : 02 / Lifestyle Services
Heading : Chaque Détail,
          Pris en Charge
Body    : Soins aux animaux, transport de chevaux, services
          sur-mesure. Votre quotidien, simplifié.

EN:
Label   : 02 / Lifestyle Services
Heading : Every Detail,
          Taken Care Of
Body    : Animal care, horse transport, bespoke services.
          Your daily life, simplified.
```

### Formulaire Contact
```
FR:
Label   : 03 / Contact
Fields  : voir components/ContactForm.tsx et lib/translations.ts
Button  : Envoyer
Email   : contact@alpseren.com

EN:
Label   : 03 / Contact
Fields  : see components/ContactForm.tsx and lib/translations.ts
Button  : Send
Email   : contact@alpseren.com
```

---

## 4. VideoCanvas.tsx — Logique Scroll

Implémentation de référence : `components/VideoPhone.tsx` (utilisé par `app/page.tsx`).

---

## 5. Règles Spécifiques

| Générique | ALPSEREN |
|---|---|
| Couleurs libres | Tokens de la charte `CLAUDE.md` uniquement |
| Typo libre | Cinzel (logotype) · Cormorant Garamond · Inter |
| Hero heading 12rem+ | 5–7rem — luxe discret |
| Marquee visible | opacity 0.08 — subliminal |
| Overlay sombre | --night à 0.88, jamais #000000 |
| CTA bouton | Lien texte + underline #C29B6D |
| Stats | Retirées — pas de chiffres validés |
| One-page | Oui, plus les pages légales (`/mentions-legales`, `/confidentialite`) |

---

## 6. Checklist Finale

- [ ] 241 frames dans /public/frames/
- [ ] Lenis importé depuis 'lenis' (pas @studio-freight/lenis)
- [ ] GSAP ScrollTrigger connecté à Lenis
- [ ] Canvas fixed, z-index 0
- [ ] Sections en position absolute sur le canvas
- [ ] Overlay --night, jamais #000000
- [ ] Marquee opacity 0.08
- [ ] CTA final persist — ne disparaît jamais
- [ ] Formulaire : champs de `components/ContactForm.tsx`
- [ ] Bilingue FR/EN dans lib/translations.ts
- [ ] Mobile : texte avec fond rgba(45,41,38,0.82)
