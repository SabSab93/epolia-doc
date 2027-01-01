---
title: Conventions du Back
---

# Conventions du Back

Les dossiers de `src/modules/` regroupent les routes par domaine, notamment les comptes, les profils et le catalogue.

| Emplacement | Contenu |
| --- | --- |
| `src/server.ts`, `src/app.ts` | Démarrage du serveur et assemblage de l’application Express, de ses contrôles et de ses routeurs |
| `src/modules/<domaine>/` | Routes `*.routes.ts`, règles et validations propres au domaine, et chemins OpenAPI dans `openapi.ts` |
| `src/middlewares/`, `src/validation/`, `src/errors/` | Traitements HTTP, validations et erreurs partagés |
| `src/config/` | Configuration d’exécution et assemblage de la spécification Swagger |
| `src/prisma/client.ts` | Connexion PostgreSQL utilisée par l’API via Prisma |
| `prisma/` | Schéma Prisma, migrations SQL et fichiers d’initialisation du catalogue |
| `tests/` | Suites Jest par domaine, scénarios PostgreSQL et données de départ dans `tests/integration/` |

[Consulter les dossiers du Back](https://github.com/SabSab93/epolia-back/tree/main/src).

## Modèles et services

Gardez les règles métier près du domaine qui les applique. Le routeur contrôle les accès et traite la requête. Une fonction dédiée peut ensuite préparer la réponse, comme [la lecture de l’annuaire](https://github.com/SabSab93/epolia-back/blob/main/src/modules/students/directory/student-directory.ts).

Dans `students/models/dtos/`, [studentDirectory.dto.ts](https://github.com/SabSab93/epolia-back/blob/main/src/modules/students/models/dtos/studentDirectory.dto.ts) décrit la liste paginée. Chaque résultat contient une [identité publique](https://github.com/SabSab93/epolia-back/blob/main/src/modules/students/models/dtos/publicIdentity.dto.ts). Le DTO précise les champs transmis au Front.

Les autres modules ne suivent pas tous cette arborescence. Réutilisez les types du module et ceux générés par Prisma pour la base. Vérifiez le [contrat côté Front](../frontend/organisation.md#tests-et-modèles) avant de modifier une réponse.

## Ajout d’une route

1. Repérer le module responsable. Déclarer l’URL et ses contrôles d’accès dans son routeur. Lorsqu’un routeur est créé, le monter dans `src/app.ts`.
2. Garder la validation métier et les types dans le module. Extraire une fonction quand une règle est réutilisée ou mérite d’être lue séparément. Les nouvelles requêtes applicatives passent par les API Prisma et réutilisent les types générés.
3. Vérifier les [codes d’erreur](../conventions/erreurs.md) et mettre à jour `openapi.ts` du domaine si le contrat HTTP évolue. Ajouter les tests du domaine sous `tests/`. Utiliser `tests/integration/` si la vérification dépend réellement de PostgreSQL.

Les imports internes utilisent les alias `@/` pour `src/` et `@root/` pour la racine du dépôt, y compris dans les tests. Garder leur configuration cohérente entre TypeScript, Jest et les scripts. [Alias TypeScript du Back](https://github.com/SabSab93/epolia-back/blob/main/tsconfig.json)
