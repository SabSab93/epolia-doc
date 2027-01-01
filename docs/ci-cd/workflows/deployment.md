---
title: Deployment
hide_table_of_contents: true
---

# Deployment

L’envoi d’un [tag Git](../tags.md) sur GitHub lance la livraison dans le dépôt concerné. Le nom du tag détermine l’[environnement](../index.md) et l’effet attendu sur le site.

## Retrouver la version

Dans **Actions**, ouvrez **Deployment** pour le [Front](https://github.com/SabSab93/epolia-front/actions/workflows/web-release.yml), le [Back](https://github.com/SabSab93/epolia-back/actions/workflows/release-tag.yml) ou l’[Admin](https://github.com/SabSab93/epolia/actions/workflows/admin-release.yml). Choisissez la ligne qui porte votre tag.

[![Historique du Front. La livraison pp-v0.1.0-rc0 a échoué et la simulation dev-244-rc2 a réussi.](/img/github/livraisons-front.jpg)Agrandir l’historique des livraisons](/img/github/livraisons-front.jpg)

Sur le Front, `dev-244-rc2` a réussi en simulation. La croix rouge sur `pp-v0.1.0-rc0` signale l’échec d’une tentative de publication en préproduction.

## Vérifier la mise en ligne

<ol className="delivery-flow" aria-label="Étapes de la livraison d’une version">
  <li><strong>Verify tag</strong><span>Identifier le commit</span></li>
  <li><strong>Tests</strong><span>Contrôler le code</span></li>
  <li><strong>Build Docker</strong><span>Créer l’image</span></li>
  <li><strong>Execute Plan</strong><span>Vérifier la cible</span></li>
  <li><strong>Execute Apply</strong><span>Simuler ou publier</span></li>
</ol>

Dans cet exemple, l’Admin a livré la version `v1.0.2`. Le commit `9ecbf55` correspond à celui de la [liste des tags](../tags.md#vérifier-le-dépôt-et-le-commit).

[![Livraison de l’Admin pour v1.0.2, du contrôle du tag à l’exécution du plan sur la production.](/img/github/deployment.jpg)Agrandir le détail de la livraison](/img/github/deployment.jpg)

**Avant de confirmer**, comparez le domaine, la version et la cible dans **Execute Plan**. En production, la suite attend un accord dans **Review deployments**.

**Après confirmation**, ouvrez **Execute Apply**. Pour une publication réelle, vérifiez aussi la version accessible sur le site. En production, seul l’Admin met le site à jour.

## En cas d’échec

Ouvrez la première étape en erreur. Après une panne temporaire, relancez toutes les étapes du même tag. Si le code change, testez le nouveau commit et créez un autre tag.

Si la nouvelle version provoque un [incident](../incidents.md), vérifiez les conditions d’un [retour arrière](./rollback.md).
