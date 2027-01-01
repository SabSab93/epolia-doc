---
title: Rollback
hide_table_of_contents: true
---

# Rollback

En cas d’incident, ce workflow permet de rétablir la version précédente. **La restauration est réelle pour l’Admin en DEV et en production, ainsi que pour le Front en préproduction.** Les autres cibles restent en simulation.

Après **Deployment** ou **Release PR Automation**, GitHub peut afficher **Update rollback link**. Cette exécution automatique vérifie le lien de retour arrière. Elle laisse le site en l’état.

## Préparer le retour

Il faut deux livraisons vérifiables sur la même cible. La restauration conserve les données et les migrations actuelles. Vérifiez que l’ancienne version reste compatible avec la base.

1. Dans **Actions**, ouvrez **Rollback** pour le [Front](https://github.com/SabSab93/epolia-front/actions/workflows/rollback.yml), le [Back](https://github.com/SabSab93/epolia-back/actions/workflows/rollback.yml) ou l’[Admin](https://github.com/SabSab93/epolia/actions/workflows/rollback.yml).
2. Cliquez sur **Run workflow** et choisissez `main` puis la cible. Laissez **Confirmation** vide. Renseignez **Delivery ID** uniquement si vous passez par le commentaire de la demande de livraison en production.
3. Dans **Execute Plan**, vérifiez le domaine, la version active et la version à restaurer.

[![Le bouton Run workflow apparaît à droite dans le workflow Rollback.](/img/github/preparer-rollback.jpg)Agrandir le bouton Run workflow](/img/github/preparer-rollback.jpg)

## Vérifier ce qui a changé

Ici, GitHub affiche **Success**. Seul le plan a abouti. **Execute Apply** est grisé, le site utilise donc toujours la même version.

[![Plan de retour de l’Admin. Le contrôle des migrations et Execute Plan ont réussi. Execute Apply a été ignoré.](/img/github/rollback.jpg)Agrandir le plan de retour arrière](/img/github/rollback.jpg)

## Confirmer la restauration

**Arrêtez-vous au plan pour une simple vérification.** Un changement des migrations de l’Admin, un tag déplacé ou un plan périmé bloque le retour.

**En DEV ou en préproduction**, relancez **Run workflow** avec le même compte et la même cible. Dans **Confirmation**, saisissez le code fourni par le plan.

**En production**, après accord, ouvrez **Review deployments** puis **Approve and deploy**.

Sur une cible réelle, vérifiez **Execute Apply**, la version en ligne, la connexion et le parcours à l’origine de l’[incident](../incidents.md).

[Consulter la procédure de retour arrière](https://github.com/SabSab93/epolia/blob/main/DEPLOIEMENTS.md#préparer-le-rollback)
