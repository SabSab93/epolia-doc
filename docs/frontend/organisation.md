---
title: Organisation du dépôt frontend
sidebar_label: Organisation des dossiers
---

# Organisation du dépôt frontend

Le code métier est regroupé par domaine. Les domaines présents comprennent `auth`, `onboarding`, `services` et `studies`. Créer un dossier lorsqu’une responsabilité réelle le justifie.

| Emplacement | Ce qu’on y range |
| --- | --- |
| `src/main.ts`, `src/App.vue` | Démarrage de Vue, de Pinia et du routeur, puis structure générale de l’application |
| `src/router/` | Routes et règles de navigation Vue Router |
| `src/domains/<domaine>/` | Écrans, composants, modèles, logique et appels HTTP liés à un domaine |
| `src/shared/` | Composants `Base*`, client HTTP, modèles et utilitaires réutilisés entre domaines |
| `src/composables/` | Logique des éléments à la racine de l’application, comme le header et l’accueil |
| `src/assets/`, `public/` | Styles, polices et images côté source, puis fichiers statiques servis directement pour `public/` |
| `src/tests/`, `.storybook/`, `android/` | Suites Vitest, configuration Storybook et projet Android natif |

[Arborescence Front](https://github.com/SabSab93/epolia-front/tree/main/src) · [Conventions du dépôt](https://github.com/SabSab93/epolia-front/blob/main/AGENTS.md)

## Où ajouter un fichier

- Une page complète va dans `views/` et un composant propre au domaine dans `components/`.
- La logique du parcours et l’état réactif associé vont dans `composables/`, avec un fichier et une fonction `use<NomDuComposant>`. Garder le template avant le script, puis les styles s’ils sont nécessaires. Réutiliser Pinia dans `stores/` pour l’état réellement partagé.
- Les appels HTTP vont dans `api/` et passent par `@/shared/api/apiClient`. Placer les interfaces échangées avec l’API dans `models/dtos/` et les modèles internes dans `models/types/` ou `models/enums/`. Réutiliser les modèles existants et contrôler les données reçues. Pour les nouveaux noms, les interfaces commencent par `I`, les interfaces API finissent par `Dto`, les alias par `Types` et les enums par `Enum`.
- Le test reprend le chemin du code sous `src/tests/`. Les stories communes vont dans `src/shared/components/stories/`. Leurs tests d’interaction vont dans `src/tests/storybook/components/` et les tests directs du composant dans `src/tests/shared/components/`.

Utiliser les imports internes `@/...`, avec `@` qui désigne `src/`, y compris entre deux fichiers du même dossier et dans les tests. Utiliser les composants et tokens Epolia existants pour les éléments partagés. [Architecture par domaine](https://github.com/SabSab93/epolia-front#architecture-par-domaine) · [Design system](https://github.com/SabSab93/epolia-front/blob/main/docs/design-system.md)

## Suivre un appel de bout en bout

Dans le domaine `auth`, la vue `LoginView.vue` appelle le composable `useLoginForm`. Le composable délègue la session à `authStore`. Le fichier `api/authApi.ts` appelle ensuite le client HTTP commun. Le test de la vue est dans `src/tests/domains/auth/views/LoginView.spec.ts`. [Domaine Auth](https://github.com/SabSab93/epolia-front/tree/main/src/domains/auth) · [Client HTTP](https://github.com/SabSab93/epolia-front/blob/main/src/shared/api/apiClient.ts)
