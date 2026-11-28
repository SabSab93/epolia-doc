---
title: Dossier technique
---

# Dossier technique Epolia

Epolia est un projet d’application mobile de mise en relation entre particuliers et étudiants pour des services de proximité. Ce dossier reprend le déroulé des deux premiers jalons, depuis la définition du périmètre jusqu’à l’organisation du développement et à la préparation de la livraison.

1. [Conception](../conception/index.md) · spécifications et MoSCoW, arborescence, cas d’usage, user flows et diagrammes de séquence.
2. [Architecture technique](../architecture/index.md) · choix du mobile, stack, séparation des dépôts, modèle de données et API.
3. [Gestion de projet](../gestion-projet/index.md) · gouvernance, planification, backlog, suivi et validation.
4. [Livraison](../ci-cd/index.md) · environnements, cycle GitHub, préproduction, production et recette.

Les visuels des jalons sont datés dans leurs rubriques. Le [dossier des sources](../architecture/sources.md) rassemble leurs originaux et les annexes.

## Démarrer en local

Pour une première installation, commencer par [le backend et sa base](../backend/installation.md), puis [le frontend](../frontend/installation.md). Les guides partagent Node.js 22 à partir de 22.22.2 et npm. Docker Desktop avec Compose fournit PostgreSQL.

Au quotidien, ouvrir Docker Desktop et démarrer le service `postgres` s’il est arrêté. Lancer ensuite `npm run dev` dans le backend et dans le frontend, dans deux terminaux. Vérifier [la santé de l’API](http://localhost:3000/api/health) et ouvrir [l’application](http://localhost:5173).

Pour lire Docusaurus en local, lancer `npm ci` puis `npm start -- --port 3001` dans le dépôt Doc. [Installation et architecture · Doc #2](https://github.com/SabSab93/epolia-doc/issues/2)
