---
title: Backend
---

# Backend

L’API s’exécute dans un seul processus Express et TypeScript. Son organisation par domaines rapproche les routes, les règles métier et leur contrat OpenAPI. Les contrôles partagés couvrent la validation des entrées, le traitement des erreurs, la configuration HTTP et les autorisations. Prisma fournit le client d’accès à PostgreSQL. [Point d’entrée Express](https://github.com/SabSab93/epolia-back/blob/main/src/app.ts) · [Réorganisation par domaines](https://github.com/SabSab93/epolia-back/pull/120)

Le frontend appelle l’API pour les opérations métier. Le serveur valide la session, vérifie le rôle ou le droit du propriétaire selon la ressource, puis décide des données visibles. La responsabilité de ces contrôles reste au backend pour tous les clients. [API et contrat OpenAPI](../api/index.md) · [Modèle de données](../database/index.md)

## Travailler dans le dépôt

- [Installer et démarrer](./installation.md)
- [Comprendre les dossiers et les conventions](./organisation.md)
- [Contrôler et livrer une version du Back](../ci-cd/livrer-back.md)
- [Consulter les parcours API](../api/index.md)
- [Créer un tag dans le bon dépôt](../ci-cd/index.md#créer-un-tag-et-suivre-une-livraison)
