---
title: Installer le backend
sidebar_label: Installation
---

# Installer le backend

Utiliser **Node.js 22**, comme l’image Docker et le workflow du backend. Pour travailler aussi sur le frontend, choisir au moins **22.22.2** dans cette série. Installer npm et Docker Desktop avec Compose. [Dockerfile](https://github.com/SabSab93/epolia-back/blob/main/Dockerfile) · [Workflow Back](https://github.com/SabSab93/epolia-back/blob/main/.github/workflows/ci.yml)

## Première installation

1. Depuis le dossier qui contiendra les dépôts, cloner `epolia-back` si besoin.

   ```bash
   git clone https://github.com/SabSab93/epolia-back.git
   cd epolia-back
   ```

2. Dans le dépôt, installer les dépendances et préparer `.env` s’il n’existe pas.

   ```bash
   npm ci
   cp -n .env.example .env
   ```

   Pour la base Docker locale, les deux URL fournies pointent sur `127.0.0.1:5433`. `DATABASE_URL` sert à l’API et `DIRECT_URL` aux migrations. Garder un `JWT_SECRET` pour l’exécution locale. L’exemple inclut `http://localhost:5173` dans `CORS_ORIGIN`. Si Vite affiche une autre adresse, ajouter cette origine à la liste, avec une virgule entre chaque entrée. [Exemple de configuration Back](https://github.com/SabSab93/epolia-back/blob/main/.env.example)

3. Ouvrir Docker Desktop et attendre que le moteur soit prêt. Démarrer PostgreSQL, puis préparer le schéma sur la base locale.

   ```bash
   docker compose up -d postgres
   npm run prisma:generate
   npm run prisma:migrate
   ```

   `prisma:generate` prépare le client TypeScript. `prisma:migrate` applique les migrations en développement et peut en créer une lorsqu’on change le schéma. L’installation initiale vise une base neuve. Pour une base historique, vérifier d’abord quelle transition préserve les données. Pour travailler avec le catalogue initial, suivre [les commandes d’initialisation documentées dans le dépôt](https://github.com/SabSab93/epolia-back/tree/main/prisma/catalog).

## Démarrage quotidien

Dans le backend, lancer `docker compose up -d postgres` si PostgreSQL est arrêté, puis `npm run dev`. L’API tourne sur le Mac et PostgreSQL dans Docker. Relancer la génération du client Prisma après une mise à jour du schéma ou si les types générés sont périmés.

- [localhost:3000/api/health](http://localhost:3000/api/health) permet de vérifier que le serveur répond.
- [localhost:3000/api/docs](http://localhost:3000/api/docs) ouvre Swagger en développement pour consulter la documentation des routes.

## Vérifier les changements

Lancer `npm run lint`, `npm test` et `npm run build`. Les suites d’intégration PostgreSQL utilisent une base de test dédiée configurée par `CATALOG_TEST_DATABASE_URL`. Elles suivent la préparation documentée dans le workflow GitHub. [Commandes du dépôt](https://github.com/SabSab93/epolia-back#commandes) · [Contrôles CI](../ci-cd/cycle.mdx#contrôles-mis-en-place)
