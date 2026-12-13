# PROJECT STATUS

Dernière vérification : build TypeScript et Vite réussi.

## Réalisé

- Fondation React, TypeScript, Vite, Tailwind CSS et React Router.
- Navigation responsive, page 404, SEO de base et page d’accueil.
- Compte à rebours dynamique jusqu’au prochain Noël.
- Introduction courte mémorisée localement.
- Mascotte globale LYNX avec 10 animations, bulles, fréquence et masquage.
- Salle des cadeaux avec 30 surprises, historique local et sélection sans répétition immédiate.
- Calendrier de l’Avent basé sur la date réelle.
- Studio : cartes avec 20 modèles, annulation/rétablissement, réglages et export PNG/JPG.
- Générateur de messages local avec copie et partage.
- Maison virtuelle personnalisable avec sauvegarde locale.
- Cinq mini-jeux fonctionnels.
- Paramètres locaux appliqués à la page.
- Authentification Supabase optionnelle avec profil.
- Migration PostgreSQL, contraintes, index et politiques RLS.
- Configuration Vercel, robots et manifeste.

## À connecter avec des credentials

- Projet Supabase distant.
- Authentification e-mail réelle.
- Synchronisation des créations, maisons, préférences et progression.
- Publications communautaires et modération.
- Tableau d’administration avec autorisation réelle.
- Domaine public définitif, sitemap et analytics.

## Validation

- `npm run lint` : réussi.
- `npm run test` : 9 tests réussis.
- `npm run build` : réussi.

## Limitations explicites

- Aucun service distant n’est prétendu connecté sans variables Supabase.
- Les sauvegardes locales ne remplacent pas une synchronisation de compte.
- La vérification fiable des cases futures devra être effectuée côté serveur
  lorsque Supabase sera connecté.
- Le déploiement public n’est pas effectué sans autorisation GitHub/Vercel.
