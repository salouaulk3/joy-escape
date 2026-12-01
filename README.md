<div align="center">

# 🌊 Joy Escape — Travel Agency & Luxury Escapes

**Joy Escape** est une expérience web interactive de voyage et d'évasion côtière (Mirleft, Taghazout & côte Atlantique marocaine), combinant animations **3D au scroll (Canvas + GSAP ScrollTrigger)**, galeries immersives et formulaire de réservation sur mesure.

[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-joy--escape.vercel.app-2563eb?style=for-the-badge&logo=vercel&logoColor=white)](https://joy-escape.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?logo=greensock&logoColor=white)

</div>

---

## 🎬 Aperçu du site (Enregistrement / Screen Recording)

<div align="center">

<a href="https://joy-escape.vercel.app/"><img src="assets/joy-escape-demo.gif" alt="Joy Escape — Enregistrement du site complet (preloader, scroll 3D, cartes d'expériences, galeries, section réservation)" width="100%" /></a>

<sub>Enregistrement en direct du site : preloader animé, séquences 3D pilotées par le scroll, cartes interactives, galeries et modal de réservation. <a href="https://joy-escape.vercel.app/">Visiter le site (Vercel)</a> · <a href="assets/joy-escape-demo.webm">Télécharger la vidéo HD (.webm)</a></sub>

</div>

---

## 📸 Captures d'écran

<table>
  <tr>
    <td width="50%"><img src="screenshots/desktop/01-hero.jpg" alt="Hero Joy Escape"><br><sub><b>Accueil (Hero)</b> — Joy Escape Travel Agency</sub></td>
    <td width="50%"><img src="screenshots/desktop/02-hero-scroll.jpg" alt="Scroll 3D Hero"><br><sub><b>Séquence 3D au scroll</b> — Navigation océanique</sub></td>
  </tr>
  <tr>
    <td><img src="screenshots/desktop/03-experiences.jpg" alt="Curated Escapes"><br><sub><b>Curated Escapes</b> — Cartes interactives au survol</sub></td>
    <td><img src="screenshots/desktop/04-pool-gallery.jpg" alt="Pool & Craftsmanship"><br><sub><b>Coastal Living & Craftsmanship</b> — Galerie & scroll</sub></td>
  </tr>
  <tr>
    <td><img src="screenshots/desktop/05-dining.jpg" alt="Fine Dining"><br><sub><b>Gastronomy & Flavours</b> — Carrousel continu</sub></td>
    <td><img src="screenshots/desktop/06-activities.jpg" alt="Surf, Sound & Sanctuaries"><br><sub><b>Surf, Sound & Sanctuaries</b> — Grille Bento</sub></td>
  </tr>
  <tr>
    <td><img src="screenshots/desktop/07-about.jpg" alt="About & Stats"><br><sub><b>À propos & Expérience</b> — Statistiques & vue Mirleft</sub></td>
    <td><img src="screenshots/desktop/08-plan.jpg" alt="Plan Your Visit"><br><sub><b>Plan Your Visit</b> — Informations & appel à l'action</sub></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="screenshots/desktop/09-booking-modal.jpg" alt="Booking Modal" width="75%"><br><sub><b>Book Your Voyage</b> — Formulaire de réservation interactif</sub></td>
  </tr>
</table>

---

## ✨ Fonctionnalités principales

- **Séquences Canvas 3D au scroll** : transitions fluides pilotées par `GSAP ScrollTrigger` et `Lenis`.
- **Preloader & Navbar intelligents** : animation d'entrée avec le logo Joy Escape et barre de navigation adaptative.
- **Cartes d'expériences & Galeries** : cartes expansives au survol, galerie piscine/cocktails, bandeau culinaire infini et grille Bento Surf & Nightlife.
- **Modal de réservation (`BookingModal`)** : formulaire complet pour réserver une escapade (destination, date, nombre de voyageurs, demandes spéciales).

---

## 🚀 Lancer le projet en local

```bash
# 1. Installer les dépendances
npm install

# 2. Démarrer le serveur de développement
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000) dans votre navigateur.

### Build de production

```bash
npm run build
npm run start
```
