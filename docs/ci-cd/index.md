---
title: Environnements
hide_table_of_contents: true
description: Environnements de test, séparation de la production et évolution des choix d’hébergement.
---

import Ecosysteme from '@site/src/components/Ecosysteme';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Environnements

Le Front a trois environnements. La **préproduction** permet d’essayer une version du site avec l’API de développement. Le Back et l’Admin ont chacun deux cibles, la DEV et la PROD.

<Tabs>
<TabItem value="actuel" label="Environnements et tags" default>

Les tags du schéma ouvrent les commandes du dépôt concerné. Une **simulation** laisse le site en ligne inchangé. Une **publication** le met à jour si les contrôles réussissent.

<Ecosysteme schema="environnements" titre="Cibles de livraison du Front, du Back, de l’Admin et de la documentation">

**DEV · Développement**

[Front](./tags.md?depot=front) · `dev-123-rc0`<br />
Simulation pour le site de test sur Vercel.

[Back](./tags.md?depot=back) · `test-annuaire` ou `v1.0.0-rc0`<br />
Simulation sur Render. L’image Docker peut être publiée.

[Admin](./tags.md?depot=admin) · `dev-v1.0.2-rc1`<br />
Publication automatique sur Vercel avec la base Admin DEV.

**PP · Préproduction**

[Front](./tags.md?depot=front) · `pp-v0.1.0-rc1`<br />
Publication automatique sur le site protégé de Vercel. Il utilise l’API DEV sur Render et sa base Supabase. L’Admin n’a pas de site PP.

**PROD · Production**

[Front](./tags.md?depot=front) · `v0.1.0`<br />
[Back](./tags.md?depot=back) · `v1.0.0`<br />
Les deux mises en ligne restent simulées après confirmation.

[Admin](./tags.md?depot=admin) · `v1.0.2`<br />
Publication après accord sur Vercel avec une base distincte.

[Documentation](../conventions/index.md#publication-sur-vercel) · `main`<br />
Publication prévue sur Vercel en production uniquement, sans tag.

</Ecosysteme>

[Comprendre les noms de tags et les commandes Git](./tags.md)

## API partagée entre DEV et PP

Le Front de préproduction peut rester sur une version pendant que le Back évolue. Si l’API change pendant un essai, recommencez la comparaison avec la nouvelle version.

Au 28 décembre 2026, le navigateur bloquait encore l’accès depuis la préproduction. L’API de test doit autoriser l’adresse du site avant la [vérification des deux environnements](./livrer-back.md#vérifier-lapi-commune-à-dev-et-pp).

Pour un essai sur votre ordinateur, [choisissez l’API locale](../frontend/installation.md) afin de garder les données de l’équipe intactes.

</TabItem>

<TabItem value="initial" label="Projet d’octobre 2026">

## Hypothèse de départ

Le 15 octobre, l’équipe envisageait de regrouper les conteneurs et PostgreSQL dans un réseau privé chez Scaleway, à Paris.

![Projet initial d’hébergement chez Scaleway avec une infrastructure de test séparée](/img/schemas/dat-hebergement-2026-10-15.png)

[Agrandir le schéma](/img/schemas/dat-hebergement-2026-10-15.png)

## Premiers essais hébergés

Le 17 novembre, l’équipe a ouvert la DEV avec Vercel, Render et Supabase. Le Front était publié manuellement et Render suivait la branche `main`. Le [cycle de livraison](./cycle.mdx) retrace l’évolution de cette organisation.

[Annexe sur les environnements et les versions](https://drive.google.com/file/d/1QPbPnfTGKGHaRJtGV29KuhN7IXLWJ2h-/view)

</TabItem>
</Tabs>
