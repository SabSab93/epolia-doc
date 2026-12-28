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

## Tests et modèles

Le test reprend le chemin du code sous `src/tests/`. Les stories communes vont dans `src/shared/components/stories/`. Leurs tests d’interaction vont dans `src/tests/storybook/components/` et les tests directs du composant dans `src/tests/shared/components/`.

Pour les échanges HTTP, réutiliser les interfaces `I…Dto` du domaine. Valider le JSON à la réception. Réserver les types propres à un composant à ses props. Les seules briques transversales vont dans `shared/`.

Utiliser les imports internes `@/...`, avec `@` qui désigne `src/`, y compris entre deux fichiers du même dossier et dans les tests. Utiliser les composants et tokens Epolia existants pour les éléments partagés. [Design system](https://github.com/SabSab93/epolia-front/blob/main/docs/design-system.md)

## Suivre un appel de bout en bout

Dans le domaine `auth`, la vue `LoginView.vue` appelle le composable `useLoginForm`. Le composable délègue la session à `authStore`. Le fichier `api/authApi.ts` appelle ensuite le client HTTP commun. Le test de la vue est dans `src/tests/domains/auth/views/LoginView.spec.ts`. [Domaine Auth](https://github.com/SabSab93/epolia-front/tree/main/src/domains/auth) · [Client HTTP](https://github.com/SabSab93/epolia-front/blob/main/src/shared/api/apiClient.ts)

## Appels API et session

`apiFetch(path, options)` construit l’URL, garde les options de `fetch` et propose `Accept: application/json`. Le domaine choisit le type du corps et traite la `Response`, même vide. Un échec HTTP produit une `ApiError`. Les vues délèguent les échanges au domaine.

Le store Pinia partage la session. Une route privée porte `meta.requiresAuth`. Au redémarrage, `/api/auth/me` confirme l’accès. Dans le navigateur, le jeton reste dans `sessionStorage` pour la durée de l’onglet. Sur appareil, le [stockage sécurisé Capacitor](https://github.com/aparajita/capacitor-secure-storage/blob/v7.1.3/README.md) utilise le Keystore Android et le trousseau iOS.

L’adresse e-mail est commune aux deux rôles. La confirmation reste accessible avant vérification. La correction par `PATCH /api/auth/email-verification` conserve le compte et ses brouillons. Une correction enregistrée invalide les codes précédents même si l’envoi échoue. Le délai partagé avec la demande de renvoi est disponible dans `GET /api/auth/me`.

## Études et vérification du statut étudiant

La date de début des études est obligatoire. La date de fin prévue est facultative. Epolia prévoit une vérification du statut étudiant chaque année, y compris lorsque la date de fin est inconnue.

### Intitulés de formation en saisie manuelle

Le champ recherche sur l’appareil, sans quota quotidien, parmi les intitulés et sigles de l’export [Idéo-Formations initiales en France](https://www.data.gouv.fr/datasets/ideo-formations-initiales-en-france), produit par l’Onisep sous [licence ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). L’index est chargé à la première recherche et contient les intitulés acceptés par le profil étudiant (150 caractères maximum). L’index dérivé est distribué sous cette même licence. Pour l’actualiser avant une version, exécuter `node scripts/update-onisep-titles.mjs`.
