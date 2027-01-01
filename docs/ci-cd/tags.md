---
title: Versionnement et tags Git
sidebar_label: Versionnement et tags
hide_table_of_contents: true
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Versionnement et tags Git

Un tag donne un nom à une version du code. Chaque dépôt a ses propres tags. Leur format détermine [l’environnement visé](./index.md).

## Lire un tag

Dans `pp-v0.1.0-rc1`, `pp` désigne la préproduction, `v0.1.0` la version du Front et `rc1` le deuxième essai. Les essais commencent à `rc0`. Une version stable comme `v0.1.0` ne porte aucun suffixe.

## Vérifier le dépôt et le commit

Dans l’onglet **Code** du dépôt GitHub, sélectionnez la branche à livrer. **Branches** liste les branches et **Commits** affiche leur historique. Repérez l’identifiant du commit testé, ici `8f4a9d1` dans le Back.

[![Onglet Code du Back. Le sélecteur main, les liens Branches et Tags et le lien Commits apparaissent au-dessus des fichiers.](/img/github/depot.jpg)Agrandir la vue du dépôt](/img/github/depot.jpg)

Ouvrez **Tags** pour voir les noms déjà utilisés. Sur l’[Admin](https://github.com/SabSab93/epolia/tags), `v1.0.2` correspond au commit `9ecbf55`.

[![Liste des tags de l’Admin. Le commit 9ecbf55 figure sous le tag v1.0.2.](/img/github/tags.jpg)Agrandir la liste des tags](/img/github/tags.jpg)

Sur votre poste, ouvrez le même dépôt et vérifiez dans l’historique de votre éditeur que vous êtes sur le commit testé. Le tag inclut uniquement les changements enregistrés dans ce commit et les précédents.

## Choisir une seule cible

| Commande | Utilité |
| --- | --- |
| `git tag <nom>` | Crée le tag sur le commit courant, sur votre poste. |
| `git push origin <nom>` | Envoie ce tag sur GitHub et lance la livraison. |

**Choisissez un nom libre et adaptez les deux lignes avant de les lancer.** Gardez le même nom dans les deux commandes. Pour un nouvel essai, augmentez le numéro `rc`. Ne déplacez jamais un tag publié.

<Tabs queryString="depot">
<TabItem value="front" label="Front" default>

### Simuler une livraison en DEV

Le format est `dev-<numéro>-rc<essai>`. Remplacez `123` par le numéro de l’issue Front.

```bash
git tag dev-123-rc0
git push origin dev-123-rc0
```

### Publier en préproduction sur Vercel

Utilisez `pp-vX.Y.Z-rcN` pour la PP et `vX.Y.Z` pour la PROD. Reprenez la version du `package.json` du Front. Les deux tags doivent être protégés. **La PP met à jour le site protégé de Vercel.**

```bash
git tag pp-v0.1.0-rc1
git push origin pp-v0.1.0-rc1
```

### Simuler la production après accord

```bash
git tag v0.1.0
git push origin v0.1.0
```

[Préparer le Front](./livrer-front.md)

[Suivre la livraison du Front](https://github.com/SabSab93/epolia-front/actions/workflows/web-release.yml)

</TabItem>
<TabItem value="back" label="Back">

**GitHub peut réellement publier l’image Docker.** Le déploiement sur Render reste simulé pour les trois exemples. Le Back ne possède pas de préproduction distincte.

### Tester une fonctionnalité en DEV

Après `test-`, choisissez un nom court en minuscules. Le numéro de l’issue est facultatif. Le tag doit tenir dans 128 caractères.

```bash
git tag test-annuaire
git push origin test-annuaire
```

### Préparer une version candidate en DEV

Utilisez `vX.Y.Z-rcN`. Sans `-rcN`, la cible devient la production.

```bash
git tag v1.0.0-rc0
git push origin v1.0.0-rc0
```

### Simuler la production après accord

Utilisez un tag stable protégé.

```bash
git tag v1.0.0
git push origin v1.0.0
```

[Préparer le Back](./livrer-back.md)

[Suivre la livraison du Back](https://github.com/SabSab93/epolia-back/actions/workflows/release-tag.yml)

</TabItem>
<TabItem value="admin" label="Admin">

**Les deux cibles publient le tableau de bord et son serveur sur Vercel.** Le tag `v1.0.2` est déjà pris.

Dans le dépôt `epolia`, vérifiez que la version est identique dans `dashboard/package.json` et `dashboard/package-lock.json`. Les deux formats de tags doivent être protégés.

Remplacez `X.Y.Z` par la version du tableau de bord. Pour la DEV, ajoutez le préfixe `dev-` et le numéro d’essai, par exemple `-rc0`.

### Publier automatiquement en DEV

```bash
git tag dev-vX.Y.Z-rc0
git push origin dev-vX.Y.Z-rc0
```

### Publier en production après accord

```bash
git tag vX.Y.Z
git push origin vX.Y.Z
```

[Préparer l’Admin](https://github.com/SabSab93/epolia/blob/main/DEPLOIEMENTS.md#livrer-une-version-admin)

[Suivre la livraison de l’Admin](https://github.com/SabSab93/epolia/actions/workflows/admin-release.yml)

</TabItem>
</Tabs>

## Suivre la livraison

Ouvrez [Deployment](./workflows/deployment.md) dans l’onglet **Actions** du dépôt. Repérez le tag envoyé et vérifiez le résultat de la livraison.

La [publication de la documentation](../conventions/index.md#publication-sur-vercel) se fait sans tag.
