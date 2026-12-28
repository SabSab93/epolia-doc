---
title: Environnements et versioning
---

# Environnements et versioning

Au jalon 2, l’équipe a distingué le travail local, le développement partagé, la préproduction et la production. L’objectif était de protéger la version livrée en donnant à l’équipe un espace pour expérimenter, puis en validant un ensemble de changements avant sa diffusion. [Annexe Versioning, environnement technique et cycle de livraison](https://drive.google.com/file/d/1QPbPnfTGKGHaRJtGV29KuhN7IXLWJ2h-/view)

La [recette des sprints 5 et 6](./recette-sprints-5-6.md) distingue les versions observées, les contrôles locaux, les simulations et les raccordements à valider au 28 décembre 2026.

## Mise en place des environnements

| Environnement | Rôle et mise en place |
| --- | --- |
| Local | Vue et Express démarrent sur le poste. Docker Compose fournit PostgreSQL |
| DEV | Premier environnement déployé le 17 novembre 2026. Frontend Vercel, API Docker sur Render, base PostgreSQL dédiée sur Supabase et e-mails de vérification via Resend |
| Préproduction | Site Front protégé sur Vercel. Il cible la même API et les mêmes données fictives que DEV. La vérification CORS reste bloquée |
| PROD | Admin dispose de sa propre production et de sa propre base. Les livraisons du Front et du Back métier en production restent simulées |
| Documentation | Site statique généré par Docusaurus, avec GitHub Pages configuré comme destination de publication |

[Installation locale](../getting-started/index.md#démarrer-en-local) · [Relevé du lancement DEV](https://github.com/SabSab93/epolia-front/issues/86#issuecomment-6951182231) · [Environnements Back #65](https://github.com/SabSab93/epolia-back/issues/65)

## Pourquoi séparer DEV et PROD

La recette utilise des données fictives et des accès indépendants. Pour la production, le dossier d’architecture du 15 octobre 2026 a étudié Scaleway à Paris pour associer conteneurs, PostgreSQL managé et réseau privé. Le premier DEV a retenu Vercel, Render et Supabase pour rendre la recette web accessible à l’équipe rapidement.

![Figure 2 du DAT montrant la cible Scaleway et les flux entre clients, conteneurs, PostgreSQL, stockage et environnement DEV séparé](/img/schemas/dat-hebergement-2026-10-15.png)

*Architecture d’hébergement étudiée le 15 octobre 2026. La figure présente une cible de production.*

## Configuration et versions

Chaque environnement fournit au build web l’origine de l’API. Le backend reçoit ses paramètres de base de données, d’origines autorisées et de services externes. Les secrets sont fournis hors Git. [Configuration Front](https://github.com/SabSab93/epolia-front/blob/main/.env.example) · [Configuration Back](https://github.com/SabSab93/epolia-back/blob/main/.env.example)

Chaque application possède son propre cycle de tags. Les workflows de livraison distinguent le plan, son application et la confirmation de production. Le premier DEV reposait sur une publication manuelle du frontend, le redéploiement de `main` par Render et l’application manuelle des migrations. La configuration active des deux services DEV reste à confirmer. [Back #66](https://github.com/SabSab93/epolia-back/issues/66) · [Doc #4](https://github.com/SabSab93/epolia-doc/issues/4)
