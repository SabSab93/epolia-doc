---
title: Tests, bêta fermée et recette
---

# Tests, bêta fermée et recette

Le jalon 2 prévoit une validation par étapes. L’alpha interne doit rendre le parcours stable. La bêta fermée à Grenoble doit recueillir les retours d’un groupe ciblé. La recette avant ouverture réunit les vérifications fonctionnelles, techniques et mobiles. [Annexe Tests, bêta fermée et recettage](https://drive.google.com/file/d/1scGUjO7FoySC9PRWCrUBia8X_F_Yt8CW/view)

## Contrôles automatisés et essais sur appareil

Vitest et Vue Test Utils couvrent le frontend, avec des scénarios de composants dans Storybook. Jest et Supertest couvrent l’API. PostgreSQL est utilisé pour les tests d’intégration des migrations et de leur compatibilité avec des données historiques. [Contrôles configurés](./cycle.mdx#contrôles-mis-en-place)

La première recette web DEV sur téléphone a eu lieu le 17 novembre 2026. Pour consigner les essais suivants, relever l’appareil, le système, le canal web ou natif, la version testée et les constats. Les essais sur navigateur et sur application Capacitor couvrent des comportements distincts, comme les permissions ou le stockage natif. [Relevé de recette Front #86](https://github.com/SabSab93/epolia-front/issues/86#issuecomment-6951182231)

## Validation de la documentation

Dans `epolia-doc`, lancer `npm run typecheck` et `npm run build`. Vérifier la navigation, les liens, les images et les annexes dans le build statique avant publication.
