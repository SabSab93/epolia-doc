---
title: Architecture et infrastructure
---

# Architecture d’Epolia

Les [schémas de l’application et des outils](./stack.md) présentent les composants. La [carte des environnements](../ci-cd/index.md) situe les services hébergés.

## Répartition du code et de la documentation

| Dépôt | Rôle |
| --- | --- |
| [epolia-front](https://github.com/SabSab93/epolia-front) | Application Vue, design system et intégration Capacitor |
| [epolia-back](https://github.com/SabSab93/epolia-back) | API Express, modèle Prisma et migrations PostgreSQL |
| [epolia](https://github.com/SabSab93/epolia) | Tableau de bord Vue, serveur Express et comptes internes du schéma PostgreSQL `admin` |
| [epolia-doc](https://github.com/SabSab93/epolia-doc) | Dossier technique et procédures d’équipe dans Docusaurus |

## Échanges entre les applications

### Consultation d’un profil

Le [Front](../frontend/index.md) transmet l’identifiant du profil au [Back](../backend/index.md). Le serveur interroge la base avec Prisma et renvoie uniquement les informations accessibles au particulier.

### Accès aux dossiers depuis l’Admin

Le [serveur Admin](./admin.md) vérifie la session et les droits dans la [base interne](../database/index.md#deux-schémas-prisma). Il transmet ensuite les demandes autorisées au Back via le [relais métier](https://github.com/SabSab93/epolia/blob/main/server/src/modules/business/forward.ts).

### Accès à la documentation

Docusaurus génère des pages statiques. La documentation reste accessible même lorsque le Back et la base de données sont arrêtés.

## Première architecture logique

![Schéma logique du dossier d’architecture technique reliant Vue et Capacitor à Express, puis à PostgreSQL et aux services externes](/img/schemas/dat-architecture-2026-10-15.png)

*Ce schéma du 15 octobre 2026 présente les choix envisagés à cette date. Depuis, l’équipe a intégré Resend pour les courriels et prévu une machine virtuelle Azure pour l’analyse des fichiers.*
