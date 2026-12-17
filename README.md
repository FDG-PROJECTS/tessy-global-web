# TESSY GLOBAL — Site Vitrine & CMS Natif (Next.js, React, Tailwind CSS)

Site web vitrine professionnel haute performance conçu pour **TESSY GLOBAL (Closing Academy)**, respectant fidèlement l'identité visuelle (Rouge `#D90429`, Noir `#0F172A`, Blanc `#FFFFFF`), intégrant un bouton WhatsApp direct, un formulaire de contact, une optimisation SEO Google complète et un **panneau d'administration natif** (`/admin`) inspiré de WordPress en version ultra-simple.

---

## 0. Bibliothèques utilisées

`tailwindcss` (mise en page), `lucide-react` (icônes des liens), `framer-motion` (en-tête, menu burger, compteurs, FAQ, apparition de la bannière) et `recharts` (graphiques animés). Le logo WhatsApp est un SVG intégré dans `src/components/site/ui.tsx`, car lucide ne fournit pas les logos de marques.

Les images des cartes sont dans `public/images/`. Pour changer l'image d'un service, modifiez son champ `image` dans `data/site-config.json` (ou remplacez le fichier du même nom).

---

## 1. Lancement en Local (sur votre ordinateur)

1. Ouvrez un terminal dans le dossier `tessy-global-web`.
2. Installez les dépendances :
   ```bash
   npm install
   ```
3. Démarrez le serveur de développement local :
   ```bash
   npm run dev
   ```
4. Ouvrez votre navigateur :
   - **Site vitrine** : http://localhost:3000
   - **Espace Administrateur** : http://localhost:3000/admin
     - Copiez d'abord `.env.example` en `.env.local` et choisissez vos propres identifiants.
       Sans ces variables, l'administration reste fermée (volontairement).

---

## 2. Mise en ligne sur GitHub

```bash
git init
git add .
git commit -m "Initial commit - Site vitrine TESSY GLOBAL"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/tessy-global-site.git
git push -u origin main
```

---

## 3. Déploiement Gratuit en Ligne sur Vercel

1. Connectez-vous sur https://vercel.com avec GitHub et importez votre dépôt.
2. Ajoutez les variables d'environnement :
   - `ADMIN_USERNAME`, `ADMIN_PASSWORD` : vos identifiants (mot de passe long et unique)
   - `ADMIN_SECRET_TOKEN` : 24 caractères aléatoires minimum (`openssl rand -hex 32`)
   - `NEXT_PUBLIC_SITE_URL` : l'adresse publique du site
3. Cliquez sur **Deploy**.
4. **(Fortement recommandé)** Pour que les demandes clients et les modifications de `/admin` soient conservées, connectez Vercel KV ; sans cela, le formulaire affichera une erreur et invitera à passer par WhatsApp. Pour sauvegarder les modifications de `/admin` dans le cloud en production, connectez gratuitement **Vercel KV (Upstash Redis)** depuis l'onglet *Storage* de votre projet Vercel.
