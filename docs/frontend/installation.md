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

3. Pour utiliser l’API locale, garder `VITE_API_URL=http://localhost:3000` et suivre [l’installation du backend](../backend/installation.md). L’API doit autoriser l’adresse affichée par Vite dans son réglage `CORS_ORIGIN`.
4. Lancer `npm run dev`, puis ouvrir [localhost:5173](http://localhost:5173) ou l’adresse indiquée dans le terminal.

Au quotidien, relancer `npm run dev` dans le dépôt Front. Si Vite choisit un autre port, reporter l’origine exacte dans `CORS_ORIGIN` et redémarrer l’API. Les paramètres `VITE_*` sont accessibles dans le navigateur. Réserver les secrets au backend. [Exemple de configuration Front](https://github.com/SabSab93/epolia-front/blob/main/.env.example)

## Build, tests et Storybook

| Commande | Usage |
| --- | --- |
| `npm run typecheck` | Vérifier les types TypeScript et Vue |
| `npm run lint` | Vérifier les conventions et les règles ESLint |
| `npm test` | Lancer les tests Vitest |
| `npm run storybook` | Ouvrir les exemples de composants sur [localhost:6006](http://localhost:6006) |
| `npm run build` | Vérifier les types et produire le build web dans `dist/` |

Le build exige une `VITE_API_URL` en HTTPS. La configuration autorise également HTTP pour `localhost` et `127.0.0.1`. [Configuration Vite](https://github.com/SabSab93/epolia-front/blob/main/vite.config.ts)

## Tester sur mobile

Pour afficher la version web sur un téléphone connecté au même réseau privé, lancer `npm run dev:lan`. Le téléphone doit pouvoir atteindre aussi l’API. Si elle tourne sur le Mac, `localhost` sur le téléphone désigne le téléphone lui-même. Une API DEV accessible en HTTPS permet également de tester depuis l’appareil.

Pour un essai natif, `npm run cap:sync` construit le frontend et synchronise `dist/` avec Capacitor. Le projet Android est déjà présent dans `android/`. Ouvrir Android Studio avec `npm run cap:open:android`. Sur Mac, la première génération du projet iOS demande Xcode, CocoaPods et la commande `npx cap add ios`. Après synchronisation, l’ouvrir avec `npm run cap:open:ios`. [Procédure Capacitor du dépôt](https://github.com/SabSab93/epolia-front#capacitor)
