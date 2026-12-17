# Audit du site TESSY GLOBAL

Site audité : `tessy-global-site-vitrine-complet.zip` (Next.js 14, React, Tailwind, mini-CMS `/admin`).
Date : 1er décembre 2026. Les points marqués ✅ sont corrigés dans la version livrée.

> Remarque : la capture jointe montre le site **SIRFP Ouest**, qui n'est pas celui du zip. J'ai audité le zip (Tessy Global) et pris la capture comme référence d'élégance : titre en serif, grands espaces, une seule couleur d'accent.

## Verdict

Base technique saine et bien structurée, mais **trois problèmes graves** (données clients exposées, identifiants par défaut, demandes perdues sans erreur) rendaient la mise en ligne risquée. Le design était fonctionnel mais générique (« kit SaaS » : pastilles en majuscules, cartes arrondies identiques, ombres partout, bouton WhatsApp qui pulse en permanence).

| Domaine | Avant | Après |
|---|---|---|
| Sécurité | 2/10 | 8/10 |
| Fiabilité du formulaire | 3/10 | 8/10 |
| SEO | 5/10 | 7/10 |
| Accessibilité | 5/10 | 8/10 |
| Design / élégance | 5/10 | 8/10 |
| Performance | 6/10 | 8/10 |

*(Notes données à titre indicatif, sur mon jugement.)*

## 1. Critique (corrigé ✅)

**1.1 Les données personnelles de vos clients étaient publiques.**
`GET /api/site` renvoyait tout le fichier de données **sans authentification**, y compris le tableau `messages` (nom, téléphone, email et texte de chaque demande). De plus, `page.tsx` transmettait ces messages au navigateur de **chaque visiteur**. Quiconque ouvrait `/api/site` ou le code source de la page pouvait lire vos prospects.
✅ Les messages ne sont plus renvoyés qu'à l'administrateur connecté ; la page publique n'en reçoit plus aucun (testé).

**1.2 Identifiants par défaut codés en dur et publiés.**
Le code acceptait `admin` / `TessyGlobal2026!` si les variables d'environnement manquaient, et ce mot de passe était écrit dans le README. Le zip contenait aussi un fichier `.env.local`.
✅ Plus aucune valeur par défaut : sans variables, `/admin` est fermé. Le README ne contient plus de mot de passe, `.env.local` est retiré du zip.
⚠️ **À faire par vous** : si le site a déjà été en ligne, changez immédiatement le mot de passe et le token.

**1.3 Le formulaire affichait « Message envoyé » même quand rien n'était enregistré.**
Sur Vercel le disque est en lecture seule : sans Vercel KV, la sauvegarde échoue, mais le code ignorait le résultat et répondait « succès ». Des clients ont pu croire avoir contacté Tessy Global alors que leur demande était perdue.
✅ Le serveur vérifie la sauvegarde ; en cas d'échec, le visiteur voit une erreur et peut écrire sur WhatsApp.
⚠️ **Connectez Vercel KV** pour que les demandes soient réellement conservées.

## 2. Important

| # | Problème | Statut |
|---|---|---|
| 2.1 | Le cookie de session contenait directement le secret du serveur, valable 7 jours, sans expiration vérifiable. | ✅ Jeton signé (HMAC) qui expire en 8 h, cookie `Secure` + `SameSite=Strict` |
| 2.2 | Aucune limite sur la connexion : mot de passe devinable par force brute. | ✅ 5 essais / 15 min (testé) |
| 2.3 | Comparaison des mots de passe non protégée contre les attaques par temps de réponse. | ✅ Comparaison à temps constant |
| 2.4 | Formulaire sans limite de taille, sans anti-spam, sans validation du téléphone/email. | ✅ Limites, validation, champ piège, 5 envois / 10 min |
| 2.5 | `PUT /api/site` acceptait n'importe quel contenu (un seul envoi pouvait effacer le site). | ✅ Structure et couleurs validées |
| 2.6 | Aperçu admin stocké dans `localStorage` : il masquait les vraies données et laissait des messages clients dans le navigateur. | ✅ Supprimé |
| 2.7 | Lien « Espace Admin » affiché à tous les visiteurs, en haut et en bas de page. | ✅ Retiré du site public (l'accès reste `/admin`) |
| 2.8 | Écriture concurrente : deux demandes simultanées peuvent s'écraser (lecture puis écriture du même fichier). | ⚠️ Limite connue. À régler avec une vraie base de données (Upstash, Supabase) |

Le limiteur de tentatives fonctionne en mémoire : il protège bien en local et de façon partielle sur Vercel (une instance par région). Suffisant contre les abus simples ; pour du strict, utilisez Upstash Ratelimit.

## 3. SEO

✅ Sitemap : il listait `/#services`, `/#contact`… qui ne sont pas des pages pour Google. Il ne garde que la page réelle.
✅ Titre raccourci (il dépassait la longueur affichée par Google), balise `keywords` obsolète retirée, lien canonique ajouté, image du logo en URL absolue dans les données structurées.
✅ Page mise en cache 60 s au lieu d'être recalculée à chaque visite (le contenu modifié dans `/admin` apparaît donc en moins d'une minute).
⚠️ **À faire** : l'image de partage (`affiche.jpeg`, 1280×480) n'a pas le format 1,91:1 attendu (1200×630) : l'aperçu WhatsApp/Facebook sera rogné. Créez une version 1200×630.
⚠️ Une seule page = une seule chance de se positionner. Des pages dédiées (« Formation de closers à Yaoundé », « Création de boutique en ligne »…) rapporteraient nettement plus.
⚠️ Inscrivez le site dans Google Search Console et créez la fiche Google Business Profile (essentiel pour une recherche locale à Yaoundé).

## 4. Accessibilité (corrigé ✅)

- Les libellés du formulaire n'étaient pas reliés aux champs (lecteurs d'écran muets) → liés.
- Texte blanc sur le vert WhatsApp `#25D366` (contraste d'environ 2:1, peu lisible) → vert plus foncé.
- Menu mobile sans `aria-expanded` → ajouté ; lien « Aller au contenu » ajouté ; focus clavier visible partout.
- Pulsation permanente du bouton WhatsApp → supprimée ; l'unique animation respecte `prefers-reduced-motion`.
- Textes de 11 px en majuscules espacées → supprimés.

## 5. Contenu : à vérifier de votre côté

- **« +500 closers formés », « +120 entreprises », « +45 % de conversion moyenne »** : ce sont des chiffres préremplis. Si vous ne pouvez pas les justifier, ne les publiez pas : une statistique commerciale inexacte engage votre responsabilité. Modifiables dans `/admin`.
- Aucune preuve sociale : ni témoignage, ni logo de client, ni photo de l'équipe réelle. Ajouter 2 ou 3 témoignages réels est probablement ce qui améliorerait le plus la conversion.
- Aucune mention légale ni politique de confidentialité, alors que vous collectez des noms et des téléphones.
- Les actualités sont datées de novembre 2026 : pensez à les renouveler.

## 6. Design : ce qui a changé

- **Identité** : rouge, noir et blanc du logo conservés ; le rouge est réservé à l'action principale et aux chiffres. La flèche du logo devient l'élément visuel central de l'ouverture et se trace une fois au chargement : c'est le seul mouvement du site.
- **Typographie** : Newsreader (serif éditorial) pour les titres, Manrope (sans-serif net) pour le texte, à la place d'Inter partout.
- **Structure** : fin du « kit SaaS ». Les six spécialités passent de cartes identiques à une liste éditoriale avec filets fins et détail dépliable ; formulaire à champs soulignés ; angles droits ; plus d'ombres décoratives.
- **Le titre** n'est plus cassé par du code qui cherchait le texte « en croissance » : il s'affiche tel que vous l'écrivez dans `/admin`.
- Les dates s'affichent en français (« 25 novembre 2026 »). La numérotation n'est gardée que là où il y a une vraie séquence (les 2 étapes de l'approche).

## 7. Non traité (à planifier)

1. **L'espace `/admin`** garde son ancien aspect : il fonctionne et est sécurisé, mais n'a pas été redessiné.
2. Notification par email ou WhatsApp à chaque nouvelle demande (aujourd'hui, il faut ouvrir `/admin`).
3. `next/image` : l'optimisation est désactivée dans `next.config.mjs` ; l'affiche pourrait être compressée.
4. **Aucune capture d'écran n'a pu être faite** dans mon environnement. J'ai vérifié que le projet compile (typage et build) et que l'API réagit correctement, mais regardez le rendu sur téléphone avant de publier.

## Pour lancer

```bash
cp .env.example .env.local   # puis remplissez vos identifiants
npm install
npm run dev
```
