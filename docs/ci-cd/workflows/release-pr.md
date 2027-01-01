---
title: Release PR Automation
hide_table_of_contents: true
---

# Release PR Automation

Sur une pull request de livraison, l’équipe peut trouver un lien pour revenir à la version précédente. À chaque modification de la demande, ce workflow signale à [Rollback](./rollback.md) qu’il faut vérifier le lien.

## Déclenchement

GitHub surveille les demandes vers `main` à l’ouverture, à la réouverture, à la modification et à la fermeture. Un nouveau commit ou un changement de statut du brouillon déclenche aussi la vérification.

La tâche **notify** s’exécute uniquement si la branche vient du même dépôt et commence par `release/v`. Sur une branche de correction comme `fix/123-login`, **Skipped** est donc normal.

## Lire le résultat

Dans **Actions**, ouvrez **Release PR Automation**. Ici, GitHub a signalé la fermeture de la demande `release/v1.0.1` de l’Admin.

[![Exécution Release PR Automation après la fermeture de la demande release/v1.0.1. La tâche notify a réussi.](/img/github/release-pr.jpg)Agrandir le résultat de la tâche notify](/img/github/release-pr.jpg)

La réussite de **notify** confirme l’envoi du signal. Pour vérifier le résultat, ouvrez **Update rollback link** dans **Actions**. La version en ligne reste inchangée.

[Voir les exécutions du Front](https://github.com/SabSab93/epolia-front/actions/workflows/release-pr.yml), [du Back](https://github.com/SabSab93/epolia-back/actions/workflows/release-pr.yml) et [de l’Admin](https://github.com/SabSab93/epolia/actions/workflows/release-pr.yml).
