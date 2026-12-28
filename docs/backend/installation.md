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
   docker compose up -d --wait postgres
   npm run prisma:generate
   npx prisma migrate deploy
   ```

   `prisma:generate` prépare le client TypeScript. `npx prisma migrate deploy` applique les migrations versionnées à la base locale indiquée par `DIRECT_URL`. Vérifier la cible avant toute exécution. Le dossier `prisma/staged/` est exclu. Réserver `npm run prisma:migrate` à la création de migrations en développement sur une base isolée. L’installation initiale vise une base neuve. Pour une base historique, vérifier d’abord quelle transition préserve les données. Pour travailler avec le catalogue initial, suivre [les commandes d’initialisation documentées dans le dépôt](https://github.com/SabSab93/epolia-back/tree/main/prisma/catalog).

## Démarrage quotidien

Dans le backend, lancer `docker compose up -d postgres` si PostgreSQL est arrêté, puis `npm run dev`. L’API tourne sur le Mac et PostgreSQL dans Docker. Relancer la génération du client Prisma après une mise à jour du schéma ou si les types générés sont périmés.

- [localhost:3000/api/health](http://localhost:3000/api/health) permet de vérifier que le serveur répond.
- [localhost:3000/api/docs](http://localhost:3000/api/docs) ouvre Swagger en développement pour consulter la documentation des routes.

## Vérifier les changements

Lancer `npm run lint`, `npm test` et `npm run build`. Les suites d’intégration PostgreSQL utilisent une base de test dédiée configurée par `CATALOG_TEST_DATABASE_URL`. Elles suivent la préparation documentée dans le workflow GitHub. [Contrôles CI](../ci-cd/cycle.mdx#contrôles-mis-en-place)

## Configuration du serveur

Pour chaque environnement, fournir les valeurs hors de Git. La version d’inscription de test est `cgu-test-v1`. La reporter dans `REGISTRATION_TERMS_VERSION` pour tester l’inscription avec le Front. Laisser les services d’envoi désactivés pendant les essais isolés.

| Paramètres | Utilisation |
| --- | --- |
| `NODE_ENV`, `PORT` | Modes `development`, `test` et `production`. L’API écoute par défaut sur le port 3000. |
| `DATABASE_URL`, `DIRECT_URL`, `DATABASE_SSL_CA` | Séparer exécution et migrations. Sur Supabase, vérifier la connexion applicative avec le certificat de l’autorité. Garder les sessions en UTC et éviter de remplacer la configuration TLS avec `sslmode` dans l’URL. |
| `CORS_ORIGIN` | Séparer les origines web autorisées par des virgules. En production, la liste est obligatoire et le joker est refusé. |
| `JWT_SECRET` | Générer une valeur aléatoire dédiée par environnement et la conserver hors du dépôt. En production, au moins 32 caractères hors espaces de début et de fin sont requis. |
| `STUDENT_VERIFICATION_REVIEWER_IDS` | Accès historique aux dossiers. La liste doit rester vide avec la clé de vérification des appels signés. Consulter le [guide de bascule](https://github.com/SabSab93/epolia-back/blob/main/STUDENT_VERIFICATION_DEPLOYMENT.md). |

Voir aussi les [contrôles du déploiement](../ci-cd/livrer-back.md) et les [paramètres par application](../ci-cd/recette-sprints-5-6.md).

## Commandes

Le build et la vérification des types utilisent le compilateur natif TypeScript 7. Jest, ESLint et `ts-node` utilisent l’API JavaScript de TypeScript 6. Les scripts du projet sélectionnent le compilateur natif par son chemin pour éviter de dépendre du binaire `tsc` résolu par npm.

| Commande                  | Usage                                                 |
| ------------------------- | ----------------------------------------------------- |
| `npm run dev`             | Démarrer en développement                             |
| `npm run build`           | Compiler dans `dist/`                                 |
| `npm run start`           | Démarrer la version compilée                          |
| `npm run typecheck`       | Vérifier les types du code et des tests              |
| `npm run lint`            | Vérifier le code hors fichiers de tests               |
| `npm run test`            | Exécuter les tests Jest                               |
| `npm run format`          | Formater les fichiers TypeScript                      |
| `npm run prisma:generate` | Générer le client Prisma                              |
| `npm run prisma:migrate`  | Appliquer les migrations et en créer en développement |
| `npm run prisma:studio`   | Ouvrir Prisma Studio                                  |

Avant une PR, lancer ces contrôles depuis la racine du dépôt.

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```
