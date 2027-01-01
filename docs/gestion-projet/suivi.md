---
title: Suivre un sprint
---

# Suivre un sprint

Ouvrez le [tableau GitHub d’Epolia](https://github.com/users/SabSab93/projects/7/views/2) et filtrez les cartes par sprint. Vous y retrouvez les quatre dépôts.

## Lire une carte GitHub

**Le sprint** indique quand l’équipe s’est engagée sur le sujet. Si le travail se termine plus tard, la carte conserve son sprint d’origine.

**Le jalon** regroupe les tickets d’un dépôt par thème, comme la messagerie. GitHub l’appelle *milestone*.

**Le statut** indique où en est le travail. La colonne `Sprint` regroupe les fiches de suivi.

<ol className="delivery-flow" aria-label="Étapes d’une carte dans GitHub">
  <li><strong>Backlog</strong><span>À planifier</span></li>
  <li><strong>Todo</strong><span>À faire</span></li>
  <li><strong>In Progress</strong><span>En cours</span></li>
  <li><strong>Review</strong><span>À vérifier</span></li>
  <li><strong>Done</strong><span>Validé</span></li>
</ol>

## Revue et validation

Un correctif est fusionné, mais il reste à l’essayer sur le site. Gardez la carte ouverte et précisez le test attendu. Si un accès ou une décision manque, ajoutez le label `blocked`. Passez la carte dans `Done` après validation.

Les [conventions de contribution](../conventions/git.md) expliquent comment relier les changements au ticket. Le [cycle de livraison](../ci-cd/cycle.mdx) présente les contrôles avant la mise en ligne.

<details>
<summary>Évolution du suivi depuis les premiers jalons</summary>

Les entretiens et les essais de la maquette ont alimenté sept épics Jira. Au deuxième jalon, le suivi du développement est passé sur GitHub.

Le [tableau YouTrack](https://epolia.youtrack.cloud/dashboard?id=177-3) permet aussi de suivre les sujets communs à plusieurs métiers. La [cartographie initiale](../conception/index.md) et le [document de préparation du développement](https://drive.google.com/file/d/1We1fyXpIK_hZm79IBLTZdLTCgfZSMntr/view) retracent les premiers arbitrages.

</details>
