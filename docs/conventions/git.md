---
title: Branches, commits et pull requests
---

# Branches, commits et pull requests

## Branches et commits

Nommez la branche en anglais, au format `type/numéro-description`. Utilisez des minuscules, des chiffres et des tirets.

| Exemple | Nom |
| --- | --- |
| Branche | `fix/123-prevent-duplicate-requests` |
| Commit | `fix(services): prevent duplicate requests` |

Le numéro est fictif. Dans le commit, le domaine entre parenthèses est facultatif.

## Choisir le type

| Type | Usage |
| --- | --- |
| `feat` | Ajouter une fonctionnalité |
| `fix` ou `hotfix` | Corriger une erreur ou traiter une correction urgente |
| `refactor` | Réorganiser le code à comportement constant |
| `perf` | Améliorer les performances |
| `style` | Modifier la mise en forme du code |
| `docs` ou `test` | Modifier la documentation ou les tests |
| `build` ou `ci` | Modifier la compilation ou l’intégration continue |
| `chore` | Effectuer une autre tâche de maintenance |

Le Back utilise [Commitlint](https://github.com/SabSab93/epolia-back/blob/main/commitlint.config.cjs) et [vérifie le nom de branche](https://github.com/SabSab93/epolia-back/blob/main/scripts/validate-branch-name.sh). Ces contrôles locaux émettent des avertissements. Le Front lance `lint-staged` sur les fichiers préparés.

## Pull request

1. Vérifiez le dépôt et le numéro de chaque issue. Ouvrez la pull request vers `main` et expliquez le changement, les tests et les vérifications restantes.
2. Dès la création, inscrivez `Closes #<numéro>` pour une livraison complète ou `Refs #<numéro>` pour un travail partiel. Pour une issue d’un autre dépôt, précisez le propriétaire et le dépôt, par exemple `Refs propriétaire/dépôt#<numéro>`.
3. Depuis l’issue, vérifiez que la pull request et la branche sont accessibles. Si la branche existe déjà et que son lien manque, ajoutez-le au ticket.

[Modèle de pull request du Back](https://github.com/SabSab93/epolia-back/blob/main/.github/PULL_REQUEST_TEMPLATE.md)

Les [règles Git de l’équipe](../gestion-projet/git.md) précisent comment créer la branche, gérer un conflit et préparer la fusion.
