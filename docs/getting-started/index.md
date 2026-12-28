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

Au quotidien, ouvrir Docker Desktop et démarrer le service `postgres` s’il est arrêté. Vérifier que la seule ligne active pour `VITE_API_URL` dans le fichier `.env` du Front est `VITE_API_URL=http://localhost:3000`. Le fichier d’exemple utilise la DEV partagée par défaut.

Lancer `npm run dev` dans le Back, puis la même commande dans le Front depuis un deuxième terminal. Vérifier [la santé de l’API](http://localhost:3000/api/health) et ouvrir [l’application](http://localhost:5173).

Pour démarrer [Epolia Admin](../architecture/admin.md), utiliser Node.js 24 et Docker Desktop. L’Admin se lance indépendamment du Front.

Pour lire Docusaurus en local, lancer `npm ci` puis `npm start -- --port 3002` dans le dépôt Doc. [Installation et architecture · Doc #2](https://github.com/SabSab93/epolia-doc/issues/2)
