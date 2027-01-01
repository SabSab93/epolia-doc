---
title: Les écrans du Front
---

# Les écrans d’Epolia

Le Front partage les écrans Vue entre le navigateur et le mobile. Vue Router choisit l’écran à afficher. Pinia conserve les données communes, comme la session.

Le [design system](../conventions/design.md) rassemble les maquettes, les composants partagés et les règles d’affichage.

## Suivre un appel de bout en bout

Dans le [domaine `auth`](https://github.com/SabSab93/epolia-front/tree/main/src/domains/auth), la vue `LoginView.vue` appelle la fonction `useLoginForm`. Celle-ci confie la gestion de la session à `authStore`. Le fichier `api/authApi.ts` envoie la requête avec le [client HTTP commun](https://github.com/SabSab93/epolia-front/blob/main/src/shared/api/apiClient.ts).

Vous trouverez le test de la vue dans `src/tests/domains/auth/views/LoginView.spec.ts`.

[Installer le Front](./installation.md) · [Organisation du code](./organisation.md) · [Livrer une version](../ci-cd/livrer-front.md)
