---
title: Architecture et infrastructure
---

# Architecture et infrastructure

Le projet est parti d’une maquette web navigable, conçue pour éprouver rapidement les parcours. Le jalon 1 a retenu une orientation **mobile-first** pour les usages de proximité, tout en gardant un accès par navigateur. L’application actuelle réutilise le même frontend Vue dans le navigateur et dans le conteneur mobile Capacitor. Le frontend appelle une API Express qui concentre les règles métier et accède à PostgreSQL via Prisma.

| Dépôt | Rôle |
| --- | --- |
| [epolia-front](https://github.com/SabSab93/epolia-front) | Application Vue, design system et intégration Capacitor |
| [epolia-back](https://github.com/SabSab93/epolia-back) | API Express, modèle Prisma et migrations PostgreSQL |
| [epolia](https://github.com/SabSab93/epolia) | Tableau de bord et serveur Admin, comptes internes et bases DEV et PROD distinctes |
| [epolia-doc](https://github.com/SabSab93/epolia-doc) | Dossier technique et procédures d’équipe dans Docusaurus |

Les pages [Frontend](../frontend/index.md), [Backend](../backend/index.md) et [Admin](./admin.md) donnent accès aux guides d’installation et de rangement du code.

## Architecture logique

![Schéma logique du dossier d’architecture technique reliant Vue et Capacitor à Express, puis à PostgreSQL et aux services externes](/img/schemas/dat-architecture-2026-10-15.png)

*Figure 1 du DAT du 15 octobre 2026. Le chemin Vue → Express → Prisma → PostgreSQL structure l’application. Le stockage de fichiers et certains services externes figurent dans la cible étudiée. Resend est utilisé pour les e-mails.*

Le [schéma de stack](./stack.md) présente les technologies retenues. Le [cycle de livraison](../ci-cd/index.md) décrit leur mise en place en local, en DEV et dans la cible de production.
