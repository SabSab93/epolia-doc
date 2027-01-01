---
title: Modèle de données
---

# Modèle de données

Un compte peut avoir plusieurs rôles. Depuis octobre 2026, les profils particulier et étudiant partagent les mêmes informations d’identité. Les comptes de l’équipe restent dans une base séparée.

## Deux schémas Prisma

| Dépôt | Données | Sources |
| --- | --- | --- |
| `epolia-back` | Le schéma `public` de la base métier contient notamment les utilisateurs, leurs rôles et profils, le catalogue et les formations. | [Modèles métier](https://github.com/SabSab93/epolia-back/blob/main/prisma/schema.prisma) · [Migrations métier](https://github.com/SabSab93/epolia-back/tree/main/prisma/migrations) |
| `epolia/server` | Le schéma `admin` regroupe les comptes internes (`Account`), les habilitations (`Grant`), les sessions (`Session`) et les invitations (`Invitation`). | [Modèles Admin](https://github.com/SabSab93/epolia/blob/main/server/prisma/schema.prisma) · [Migrations Admin](https://github.com/SabSab93/epolia/tree/main/server/prisma/migrations) |

Chaque serveur utilise son propre client Prisma. L’[installation du Back](../backend/installation.md) prépare uniquement la base métier. Les migrations versionnées conservent l’historique de sa structure.

## Modèle du printemps 2026

Le modèle conceptuel inclut déjà les conversations, les missions et les avis. Leur présence dans le schéma ne garantit pas que le [parcours correspondant](../fonctionnalites/annuaire.md#mise-en-relation) soit disponible.

![Modèle de données du jalon 1 montrant les relations entre utilisateurs, profils, conversations, missions et avis](/img/schemas/mcd-jalon-1.png)

Vous pouvez [ouvrir le PDF](/img/schemas/mcd-jalon-1.pdf) ou retrouver [l’annexe sur Drive](https://drive.google.com/file/d/1MUr-xnkzgTNksIMJqHNhCflcxz2_iF81/view).
