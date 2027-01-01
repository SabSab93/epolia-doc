---
title: Le rôle du Back
---

# Le rôle du Back

Le Back détermine quelles données chaque personne peut consulter ou modifier. Le serveur applique les mêmes contrôles pour l’application web et mobile.

## Suivre une route de bout en bout

Commencez par [`src/app.ts`](https://github.com/SabSab93/epolia-back/blob/main/src/app.ts). Ce fichier relie le routeur d’authentification au chemin `/api`. Dans le [module Auth](https://github.com/SabSab93/epolia-back/tree/main/src/modules/auth), `auth.routes.ts` déclare chaque route et `openapi.ts` décrit les données attendues. Le fichier `src/config/swagger.ts` rassemble ces descriptions dans la documentation de l’API.

Vous trouverez les [tests d’authentification](https://github.com/SabSab93/epolia-back/tree/main/tests/auth) dans `tests/auth/`. Le fichier `auth.routes.spec.ts` vérifie les réponses des routes.

[Consulter l’API dans Swagger](../api/index.md) · [Installer le Back](./installation.md) · [Organisation du code](./organisation.md) · [Livrer une version](../ci-cd/livrer-back.md)
