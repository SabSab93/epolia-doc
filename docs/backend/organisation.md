---
title: Organisation du dépôt backend
sidebar_label: Organisation des dossiers
---

# Organisation du dépôt backend

Le backend regroupe ses routes et ses règles par domaine dans `src/modules/`. Les modules actuels incluent notamment `auth`, `profiles`, `students`, `catalog` et `admin-users`.

| Emplacement | Ce qu’on y range |
| --- | --- |
| `src/server.ts`, `src/app.ts` | Démarrage du serveur et assemblage de l’application Express, de ses contrôles et de ses routeurs |
| `src/modules/<domaine>/` | Routes `*.routes.ts`, règles et validations propres au domaine, et chemins OpenAPI dans `openapi.ts` |
| `src/middlewares/`, `src/validation/`, `src/errors/` | Traitements HTTP, validations et erreurs partagés |
| `src/config/` | Configuration d’exécution et assemblage de la spécification Swagger |
| `src/prisma/client.ts` | Connexion PostgreSQL utilisée par l’API via Prisma |
| `prisma/` | Schéma Prisma, migrations SQL et fichiers d’initialisation du catalogue |
| `tests/` | Suites Jest par domaine, scénarios PostgreSQL et données de départ dans `tests/integration/` |

[Arborescence Back](https://github.com/SabSab93/epolia-back/tree/main/src) · [Organisation par domaines](https://github.com/SabSab93/epolia-back/pull/120)

## Où ajouter un fichier

1. Repérer le module responsable. Déclarer l’URL et ses contrôles d’accès dans son routeur. Lorsqu’un routeur est créé, le monter dans `src/app.ts`.
2. Garder la validation métier et les types dans le module. Extraire une fonction quand une règle est réutilisée ou mérite d’être lue séparément. Les nouvelles requêtes applicatives passent par les API Prisma et réutilisent les types générés.
3. Mettre à jour `openapi.ts` du domaine si le contrat HTTP évolue. Ajouter les tests du domaine sous `tests/`. Utiliser `tests/integration/` si la vérification dépend réellement de PostgreSQL.

Les imports internes utilisent les alias `@/` pour `src/` et `@root/` pour la racine du dépôt, y compris dans les tests. Garder leur configuration cohérente entre TypeScript, Jest et les scripts. [Alias TypeScript du Back](https://github.com/SabSab93/epolia-back/blob/main/tsconfig.json)

## Suivre une route de bout en bout

Pour retrouver une route d’authentification, partir de `src/app.ts`, qui monte le routeur Auth sous `/api`. Le fichier `src/modules/auth/auth.routes.ts` déclare la route. Le `openapi.ts` du même module décrit son contrat, puis `src/config/swagger.ts` l’assemble dans la spécification. Les tests de routes correspondants sont dans `tests/auth/auth.routes.spec.ts`. [Montage Express](https://github.com/SabSab93/epolia-back/blob/main/src/app.ts) · [Module Auth](https://github.com/SabSab93/epolia-back/tree/main/src/modules/auth) · [Tests Auth](https://github.com/SabSab93/epolia-back/tree/main/tests/auth)
