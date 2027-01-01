---
title: Règles Git de l’équipe
hide_table_of_contents: true
---

# Règles Git de l’équipe

1. **Mettez `main` à jour.** Sur votre poste, placez-vous sur `main` et lancez cette commande avant de créer votre branche.

   ```bash
   git pull
   ```

2. **Créez une branche par sujet.** Chaque branche part de `main` et y revient par une demande de fusion (pull request). Ne créez pas de deuxième branche principale.
3. **Gardez des commits simples.** Chaque commit décrit un seul changement, en anglais. Suivez les [conventions de nommage](../conventions/git.md).
4. **Suivez votre travail jusqu’à la fusion.** Ouvrez la pull request, demandez une relecture et répondez aux remarques.
5. **Avant chaque fusion, actualisez `main`** comme à la première étape. Revenez sur votre branche et faites un rebase sur `main`. Git rejoue vos commits à la suite des derniers changements.
6. **Résolvez les conflits de votre rebase.** Vérifiez les deux modifications. Avant de retirer le travail de quelqu’un, parlez-en avec cette personne.
7. **Testez le résultat** et vérifiez les [contrôles du dernier commit](../ci-cd/workflows/quality-check.mdx). Après la fusion, supprimez la branche du sujet.

## Un conflit sur le même formulaire

Deux développeurs modifient le même bouton d’inscription. Dev 1 empêche le double envoi. Dev 2 ajoute un message pendant l’envoi.

<ol className="delivery-flow" aria-label="Résolution du conflit sur le bouton d’inscription">
  <li><strong>Dev 1</strong><span>Fusionne sa correction</span></li>
  <li><strong>Dev 2</strong><span>Rebase sa branche sur <code>main</code></span></li>
  <li><strong>Conflit</strong><span>Le même bouton a changé</span></li>
  <li><strong>Dev 2</strong><span>Garde les deux changements</span></li>
  <li><strong>Essai</strong><span>Un message et un seul envoi</span></li>
</ol>

Sur sa branche, Dev 2 vérifie qu’un double clic crée un seul compte et que le message reste visible pendant l’envoi.

## De l’issue à la pull request

Sur GitHub, ouvrez l’issue du bon dépôt. Dans **Development**, choisissez **Create a branch** si l’option est disponible. Vérifiez que la branche part de `main`.

[![Dans la rubrique Development de l’issue, le lien Create a branch permet de créer la branche.](/img/github/branche.jpg)Agrandir la rubrique Development](/img/github/branche.jpg)

Dans **Pull requests**, ouvrez votre demande de fusion. **Commits** affiche l’historique, **Files changed** les modifications et **Checks** les résultats des contrôles.

[![Pull request du Back avec les onglets Commits, Checks et Files changed. Le statut Merged indique la fusion dans main.](/img/github/pull-request.jpg)Agrandir la pull request](/img/github/pull-request.jpg)

Le statut **Merged** confirme que le code a rejoint `main`. Si un essai reste à faire, indiquez-le sur la [carte du sprint](./suivi.md#revue-et-validation).
