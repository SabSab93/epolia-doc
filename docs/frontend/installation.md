---
title: Installer le frontend
sidebar_label: Installation
---

# Installer le frontend

Utiliser **Node.js 22 à partir de 22.22.2** pour travailler sur le frontend et le backend avec la même version. Le manifeste Front accepte aussi Node.js à partir de 24.15.0. Pour travailler dans le navigateur, npm et une API joignable suffisent. [Manifeste Front](https://github.com/SabSab93/epolia-front/blob/main/package.json)

## Première installation dans le navigateur

1. Depuis le dossier qui contiendra les dépôts, cloner `epolia-front` si besoin.

   ```bash
   git clone https://github.com/SabSab93/epolia-front.git
   cd epolia-front
   ```

2. Dans le dépôt, installer les dépendances depuis le fichier de verrouillage et préparer `.env` s’il n’existe pas.

   ```bash
   npm ci
   cp -n .env.example .env
   ```

3. Dans `.env`, commenter la ligne qui pointe vers Render et retirer le `#` devant celle de l’API locale. Garder une seule ligne `VITE_API_URL` active.

   ```dotenv
   VITE_API_URL=http://localhost:3000
   ```

4. [Démarrer le Back](../backend/installation.md) sur le port 3000 puis lancer le Front dans un deuxième terminal.

   ```bash
   npm run dev
   ```

Ouvrir [localhost:5173](http://localhost:5173) ou l’adresse affichée par Vite. Si le port de Vite change, reporter son origine dans `CORS_ORIGIN` et redémarrer l’API.

**Données partagées.** Le [fichier d’exemple](https://github.com/SabSab93/epolia-front/blob/main/.env.example) sélectionne par défaut l’API DEV sur Render. Avec ce réglage, Vite relaie les appels `/api/` vers la DEV même sur localhost. Toute modification est partagée. Redémarrer Vite et se reconnecter après un changement de cible. Les variables `VITE_*` sont publiques.

## Build, tests et Storybook

| Commande | Usage |
| --- | --- |
| `npm run typecheck` | Vérifier les types TypeScript et Vue |
| `npm run lint` | Vérifier les conventions et les règles ESLint |
| `npm test` | Lancer les tests Vitest |
| `npm run storybook` | Ouvrir les exemples de composants sur [localhost:6006](http://localhost:6006) |
| `VITE_API_URL=http://localhost:3000 npm run build` | Vérifier les types et produire le build web dans `dist/` |

Hors CI et Vercel, un build sans cible explicite exige une URL locale. Les [builds DEV et PP](../ci-cd/livrer-front.md) utilisent l’API de test. Vérifier les règles dans la [configuration Vite](https://github.com/SabSab93/epolia-front/blob/main/vite.config.ts).

`npm run build-storybook` compile les exemples statiques. `npm run format` réécrit les fichiers avec Prettier. Avant un commit, Husky lance lint-staged sur les fichiers préparés. Les tests et builds complets restent séparés.

## Tester sur mobile

Sur un réseau privé de confiance, `npm run dev:lan` rend le serveur web accessible depuis les autres appareils. L’arrêter après l’essai. Sur le téléphone, `localhost` désigne le téléphone. Pour un essai avec l’API de test en HTTPS, suivre la [procédure de synchronisation DEV](../ci-cd/livrer-front.md#sites-dev-et-pp).

Pour compiler et synchroniser le projet avec l’API locale, utiliser `VITE_API_URL=http://localhost:3000 npm run cap:sync`. Capacitor reprend le contenu de `dist/`. Le projet Android existe déjà. L’ouvrir avec `npm run cap:open:android`. Pour la première création de la cible iOS, installer Xcode et CocoaPods sur Mac puis exécuter `npx cap add ios`. Après synchronisation, utiliser `npm run cap:open:ios`.
