---
title: Backlog, suivi et validation
---

# Backlog, suivi et validation

## Découpage en épics et tickets

Au jalon 1, sept épics Jira regroupaient les grandes parties du dossier et la préparation du jalon 2. Les entretiens, les retours de maquette et les arbitrages ont ensuite été traduits en tickets rattachés à ces épics. Au jalon 2, les user stories et la cartographie ont relié le périmètre de la V1, les phases suivantes et les travaux à produire. [Priorisation et cartographie](../conception/index.md) · [Annexe Organisation du développement](https://drive.google.com/file/d/1We1fyXpIK_hZm79IBLTZdLTCgfZSMntr/view)

## Suivi opérationnel

Le Kanban Jira des jalons rendait l’état du travail visible avec cinq étapes, du backlog jusqu’à la validation. Au jalon 2, GitHub complétait ce suivi pour les tâches liées au code, aux corrections et aux ajustements UX/UI. Les liens reliaient le besoin, le ticket, le changement et sa validation.

Aujourd’hui, le développement est suivi dans GitHub Issues et GitHub Projects. YouTrack sert aussi au suivi transversal du projet. Une issue conserve son sprint d’engagement si elle est achevée plus tard. Les ajouts en cours de sprint restent identifiables pour lire l’écart avec le plan initial. [Kanban GitHub](https://github.com/users/SabSab93/projects/7/views/2) · [Tableau de bord YouTrack](https://epolia.youtrack.cloud/dashboard?id=177-3)

## Revue et validation

Aux premiers jalons, un livrable était d’abord relu par le pôle concerné, puis avec un regard transversal pour vérifier la cohérence du dossier. La validation autorisait le passage en « Done ». La relecture après le pivot a notamment aidé à réaligner les livrables sur le cadrage commun.

Pour le code, l’issue décrit le résultat attendu. Une branche dédiée porte les changements, puis une pull request les relie à l’issue et rend les vérifications visibles. La revue et les contrôles CI précèdent la fusion. [Cycle de livraison](../ci-cd/cycle.mdx) · [Conventions de contribution](../conventions/index.md)
