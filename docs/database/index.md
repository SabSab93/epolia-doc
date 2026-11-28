---
title: Modèle de données
---

# Modèle de données

Le modèle conceptuel de données (MCD) du jalon 1 structure les entités et leurs relations avant l’implémentation. La mise en relation relie comptes, profils, conversations, missions et avis. Cette structure a motivé l’emploi d’une base relationnelle, avec des clés, des contraintes d’intégrité et des transactions.

![Modèle de données du jalon 1 montrant les relations entre utilisateurs, profils, conversations, missions et avis](/img/schemas/mcd-jalon-1.png)

*Schéma du printemps 2026.* [PDF original](/img/schemas/mcd-jalon-1.pdf) · [Annexe Drive](https://drive.google.com/file/d/1MUr-xnkzgTNksIMJqHNhCflcxz2_iF81/view)

## Du modèle logique à la base

Le modèle logique de données (MLD) précise les tables, les clés et les cardinalités. En octobre 2026, le backend a aligné le schéma Prisma sur le MLD final. Le modèle est passé d’un type de compte unique et de deux profils distincts à des rôles associés à un même compte et à un profil commun. Le schéma Prisma décrit la structure actuelle et les migrations définissent son déploiement dans PostgreSQL. [Back #60](https://github.com/SabSab93/epolia-back/issues/60) · [Schéma Prisma](https://github.com/SabSab93/epolia-back/blob/main/prisma/schema.prisma)

En local, Compose fournit PostgreSQL. La génération Prisma produit le client typé, tandis que les migrations font évoluer la base. Le développement utilise `prisma migrate dev` et le déploiement applique les migrations versionnées avec `prisma migrate deploy`. Les référentiels sont initialisés par les migrations ou les commandes d’import indiquées dans le dépôt. [Migrations](https://github.com/SabSab93/epolia-back/tree/main/prisma/migrations) · [Installation Back](https://github.com/SabSab93/epolia-back)
