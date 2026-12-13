# CHRISTMAS WORLD

Une expérience web immersive de Noël créée avec React, TypeScript et Vite.

## Démarrage

```bash
npm install
npm run dev
```

## Commandes

- `npm run dev` : serveur de développement.
- `npm run build` : vérification TypeScript et build de production.
- `npm run test` : tests unitaires.
- `npm run lint` : analyse statique.
- `npm run preview` : prévisualisation du build.

## Backend Supabase

Le projet contient une migration PostgreSQL et une configuration optionnelle.

1. Crée un projet Supabase.
2. Copie `.env.example` vers `.env.local`.
3. Renseigne `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`.
4. Applique `supabase/migrations/001_initial.sql`.

Les clés publiques peuvent être exposées dans le frontend. Les clés secrètes
service-role ne doivent jamais être ajoutées au projet frontend.

## Structure

- `src/components` : navigation, neige, compte à rebours et mascotte LYNX.
- `src/pages` : pages et outils fonctionnels.
- `src/data` : modèles, surprises et contenu local.
- `src/lib` : logique métier et configuration Supabase.
- `src/services` : authentification.
- `supabase/migrations` : schéma PostgreSQL et règles RLS.

## Maintenance

- Exécute `npm run lint`, `npm run test` et `npm run build` avant chaque mise en
  production.
- Ajoute les nouvelles routes dans `src/App.tsx`.
- Conserve les textes, couleurs et proportions de LYNX cohérents.
- Ne stocke aucun secret dans les variables `VITE_*`.
- Utilise les migrations Supabase pour toute modification de base de données.

## Déploiement

Le projet est configuré pour Vercel via `vercel.json`. La SPA utilise une
réécriture vers `index.html`.
