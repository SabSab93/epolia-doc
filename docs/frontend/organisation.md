---
title: Conventions du Front
---

# Conventions du Front

Les écrans sont regroupés par domaine dans `src/domains/`. Par exemple, `auth` regroupe la connexion et `studies` le parcours d’études.

| Emplacement | Contenu |
| --- | --- |
| `src/main.ts`, `src/App.vue` | Démarrage de Vue, de Pinia et du routeur, puis structure générale de l’application |
| `src/router/` | Routes et règles de navigation Vue Router |
| `src/domains/<domaine>/` | Écrans, composants, modèles, logique et appels HTTP liés à un domaine |
| `src/shared/` | Composants `Base*`, client HTTP, modèles et utilitaires réutilisés entre domaines |
| `src/composables/` | Logique des éléments à la racine de l’application, comme le header et l’accueil |
| `src/assets/`, `public/` | Styles, polices et images côté source, puis fichiers statiques servis directement pour `public/` |
| `src/tests/`, `.storybook/`, `android/` | Suites Vitest, configuration Storybook et projet Android natif |

Avant de créer un dossier, vérifiez [l’arborescence du Front](https://github.com/SabSab93/epolia-front/tree/main/src) et les [conventions du dépôt](https://github.com/SabSab93/epolia-front/blob/main/AGENTS.md).

## Fichiers d’un domaine

Placez les pages dans `views/` et leurs composants dans `components/`. Le fichier Vue commence par le template, suivi du script puis des styles. La logique de l’écran va dans `composables/use<NomDuComposant>`. Réservez `stores/` à l’état partagé.

Les appels HTTP partent de `api/` et passent par `@/shared/api/apiClient`. Les imports internes utilisent `@/` pour désigner `src/`, y compris dans les tests.

## Tests et modèles

Un DTO décrit les données échangées avec l’API. Un modèle d’affichage peut ne retenir qu’une partie de ces données. Dans l’annuaire, `IStudentResultDto` décrit le résultat reçu et `IStudentCard` les données utilisées par la carte d’un étudiant.

| Usage | Dossier du domaine | Exemple |
| --- | --- | --- |
| Échange avec l’API | `models/dtos/` | [IStudentResultDto](https://github.com/SabSab93/epolia-front/blob/main/src/domains/profile/models/dtos/studentDirectory.dto.ts) |
| Interface interne | `models/types/` | [IStudentCard](https://github.com/SabSab93/epolia-front/blob/main/src/domains/profile/models/types/studentCard.types.ts) |
| Alias de type | `models/types/` | [MapPanelTypes](https://github.com/SabSab93/epolia-front/blob/main/src/domains/profile/models/types/directoryMap.types.ts) |
| Énumération | `models/enums/` | [AccountRoleEnum](https://github.com/SabSab93/epolia-front/blob/main/src/domains/auth/models/enums/accountRole.enum.ts) |

Pour les nouveaux modèles, préfixez les interfaces par `I`. Les contrats d’API se terminent par `Dto`, les alias par `Types` et les énumérations par `Enum`. Certains anciens noms comme `LoginInputDto` restent en usage.

Contrôlez les données reçues à l’exécution. Une interface TypeScript ne valide pas le JSON.

Pour un test, reprenez le chemin du fichier sous `src/tests/`. Les exemples des composants partagés vont dans `src/shared/components/stories/` et leurs tests d’interaction dans `src/tests/storybook/components/`.

Les [conventions du tableau de bord Admin](https://github.com/SabSab93/epolia/blob/main/dashboard/AGENTS.md) reprennent ces règles de nommage dans `dashboard/`.

## Données de formation

### Intitulés de formation en saisie manuelle

Le champ recherche sur l’appareil, sans quota quotidien, parmi les intitulés et sigles de l’export [Idéo-Formations initiales en France](https://www.data.gouv.fr/datasets/ideo-formations-initiales-en-france), produit par l’Onisep sous [licence ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). L’index est chargé à la première recherche et contient les intitulés acceptés par le profil étudiant (150 caractères maximum). L’index dérivé est distribué sous cette même licence. Pour l’actualiser avant une version, exécuter `node scripts/update-onisep-titles.mjs`.
