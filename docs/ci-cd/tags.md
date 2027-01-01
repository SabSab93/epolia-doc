---
title: Versionnement et tags Git
sidebar_label: Versionnement et tags
hide_table_of_contents: true
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Versionnement et tags Git

Chaque dépôt a ses propres versions. Un tag identifie le commit testé. `git tag` le crée sur votre poste. `git push origin` suivi de son nom déclenche la livraison sur GitHub.

## Lire un tag

Dans `pp-v0.1.0-rc1`, `pp` désigne la préproduction, `v0.1.0` la version du Front et `rc1` le deuxième essai. Les versions candidates commencent à `rc0`. Une version stable comme `v0.1.0` ne porte aucun suffixe.

[Comparer les environnements](./index.md)

## Vérifier le dépôt et le commit

Dans le dépôt à livrer, vérifiez l’adresse d’`origin` et le dernier commit. Les modifications non commitées ne seront pas incluses.

```bash
git remote get-url origin
git status
git log -1 --oneline
git ls-remote --tags origin
```

## Choisir une seule cible

Ces exemples peuvent correspondre à des versions déjà publiées. Adaptez les deux lignes avant de les lancer. Choisissez un nom libre. Pour un nouvel essai, passez de `rc0` à `rc1` puis `rc2`. Ne déplacez jamais un tag publié.

<Tabs queryString="depot">
<TabItem value="front" label="Front" default>

### DEV · simulation

Le format est `dev-<numéro>-rc<essai>`. Remplacez `123` par le numéro de l’issue Front.

```bash
git tag dev-123-rc0
git push origin dev-123-rc0
```

### Préproduction · publication sur Vercel

Utilisez `pp-vX.Y.Z-rcN` pour la PP et `vX.Y.Z` pour la PROD. Reprenez la version du `package.json` du Front. Les deux tags doivent être protégés. **La PP met à jour le site protégé de Vercel.**

```bash
git tag pp-v0.1.0-rc1
git push origin pp-v0.1.0-rc1
```

### Production · simulation après confirmation

```bash
git tag v0.1.0
git push origin v0.1.0
```

[Préparer le Front](./livrer-front.md) · [Suivre la livraison du Front](https://github.com/SabSab93/epolia-front/actions/workflows/web-release.yml)

</TabItem>
<TabItem value="back" label="Back">

**GitHub peut réellement publier l’image Docker.** Le déploiement sur Render reste simulé pour les trois exemples. Le Back ne possède pas de préproduction distincte.

### DEV · essai d’une fonctionnalité

Après `test-`, choisissez un nom court en minuscules. Le numéro de l’issue est facultatif. Le tag doit tenir dans 128 caractères.

```bash
git tag test-annuaire
git push origin test-annuaire
```

### DEV · version candidate

Utilisez `vX.Y.Z-rcN`. Sans `-rcN`, la cible devient la production.

```bash
git tag v1.0.0-rc0
git push origin v1.0.0-rc0
```

### Production · simulation après confirmation

Utilisez un tag stable protégé.

```bash
git tag v1.0.0
git push origin v1.0.0
```

[Préparer le Back](./livrer-back.md) · [Suivre la livraison du Back](https://github.com/SabSab93/epolia-back/actions/workflows/release-tag.yml)

</TabItem>
<TabItem value="admin" label="Admin">

**Les deux cibles publient réellement le tableau de bord et son serveur sur Vercel.** Dans le dépôt `epolia`, vérifiez que la version est identique dans `dashboard/package.json` et `dashboard/package-lock.json`. Les deux formats de tags doivent être protégés.

Le préfixe `dev-` et le suffixe `-rcN` vont ensemble pour la DEV. Retirez les deux pour obtenir le tag stable `vX.Y.Z` de production.

### DEV · publication automatique

```bash
git tag dev-v1.0.2-rc1
git push origin dev-v1.0.2-rc1
```

### Production · publication après confirmation

```bash
git tag v1.0.2
git push origin v1.0.2
```

[Préparer l’Admin](https://github.com/SabSab93/epolia/blob/main/DEPLOIEMENTS.md#livrer-une-version-admin) · [Suivre la livraison de l’Admin](https://github.com/SabSab93/epolia/actions/workflows/admin-release.yml)

</TabItem>
</Tabs>

## Suivre la livraison

Dans **Actions**, ouvrez **Deployment** puis le tag envoyé. Vérifiez le commit, la version et la cible dans **Execute Plan**. En production, la suite attend votre accord dans **Review deployments**. Après validation, vérifiez **Execute Apply** et, pour une publication réelle, la version accessible sur le site.

En cas d’échec, ouvrez la première étape en erreur. Après un incident temporaire, relancez toutes les étapes du même tag. Pour une correction du code, testez le nouveau commit puis créez un autre tag.

[Revenir à la version précédente](./cycle.mdx#retour-à-la-version-précédente) · [Publication de la documentation sans tag](../conventions/index.md#publication-sur-vercel) · [Guide Git](https://git-scm.com/book/fr/v2/Les-bases-de-Git-%C3%89tiquetage)
