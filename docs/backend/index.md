---
title: Le rôle du Back
---

# Le rôle du Back

Le Back détermine quelles données chaque personne peut consulter ou modifier. Le serveur applique les mêmes contrôles pour l’application web et mobile.

## Suivre une route de bout en bout

1. [`src/app.ts`](https://github.com/SabSab93/epolia-back/blob/main/src/app.ts) relie les routes d’authentification au chemin `/api`.
2. Dans le [module Auth](https://github.com/SabSab93/epolia-back/tree/main/src/modules/auth), `auth.routes.ts` déclare les routes et `openapi.ts` décrit les données attendues.
3. `src/config/swagger.ts` rassemble ces descriptions dans [Swagger](../api/index.md).

Le fichier [`auth.routes.spec.ts`](https://github.com/SabSab93/epolia-back/tree/main/tests/auth) vérifie les réponses des routes.

[Installer le Back](./installation.md)<br />
[Organisation du code](./organisation.md)<br />
[Livrer une version](../ci-cd/livrer-back.md)
