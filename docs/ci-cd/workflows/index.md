---
title: Workflows GitHub
hide_table_of_contents: true
---

# Workflows GitHub

Un workflow regroupe des tâches que GitHub exécute ensemble, comme les tests et la compilation.

Ouvrez **Actions** dans le [Front](https://github.com/SabSab93/epolia-front/actions), le [Back](https://github.com/SabSab93/epolia-back/actions) ou l’[Admin](https://github.com/SabSab93/epolia/actions). Chaque ligne correspond à une exécution. Le menu de gauche permet de filtrer la liste par workflow.

[![Onglet Actions du Back. La liste à gauche permet de retrouver Quality Check, Deployment, Release PR Automation, Rollback et Monitoring.](/img/github/actions.jpg)Agrandir le menu Actions](/img/github/actions.jpg)

## Cinq workflows à connaître

| Dans Actions | À quoi sert ce workflow |
| --- | --- |
| [Quality Check](./quality-check.mdx) | Repérer une erreur dans le code avant la fusion. |
| [Deployment](./deployment.md) | Suivre la version choisie et vérifier si elle a été publiée ou simulée. |
| [Release PR Automation](./release-pr.md) | Tenir à jour le lien de retour arrière sur une demande de livraison. |
| [Rollback](./rollback.md) | Préparer puis confirmer le retour à la version précédente. |
| [Monitoring](./monitoring.md) | Suivre le trafic et les livraisons depuis le Back. |

## Lire un résultat

Ouvrez la ligne qui correspond à votre branche ou à votre tag. À gauche, choisissez une tâche pour lire le détail des étapes.

**Success** indique que les tâches exécutées ont réussi. **Skipped** indique qu’une tâche a été ignorée. En cas de **Failure**, ouvrez la première étape en erreur.

La [documentation](../../conventions/index.md#publication-sur-vercel) a son propre circuit de publication sur Vercel.
