---
title: Stack technique
---

# Stack technique

![Schéma Epolia actualisé, des clients navigateur et mobile jusqu’à PostgreSQL. Au centre, Vue, Capacitor, Vite, Express et Prisma. Sur les côtés, les services, la CI et l’hébergement DEV.](/img/schemas/stack-epolia-2026-11.png)

*Adaptation du schéma du jalon 1, mise à jour le 28 novembre 2026. Vercel et Render correspondent à la recette DEV. Docusaurus produit ce site statique et Swagger décrit le contrat de l’API en local.*

## Technologies et versions

- **Frontend et mobile** · [Vue](https://vuejs.org/) 3.5.43, [Capacitor](https://capacitorjs.com/docs/v7) 7.6.9, [Vite](https://vite.dev/) 7.3.6, [TypeScript](https://www.typescriptlang.org/) 5.9.3 et [Tailwind CSS](https://tailwindcss.com/) 4.3.3. [Dépendances Front](https://github.com/SabSab93/epolia-front/blob/main/package-lock.json)
- **API et données** · [Node.js](https://nodejs.org/) 22 côté exécution, [Express](https://expressjs.com/) 5.3.0, TypeScript 5.9.3, [Prisma](https://www.prisma.io/docs) 7.10.1 et [PostgreSQL](https://www.postgresql.org/docs/) 16 en local. [Dépendances Back](https://github.com/SabSab93/epolia-back/blob/main/package-lock.json) · [Configuration Compose](https://github.com/SabSab93/epolia-back/blob/main/docker-compose.yml)
- **Documentation et recette** · [Docusaurus](https://docusaurus.io/) 3.10.2, [Swagger UI](https://swagger.io/open-source/swagger-ui/) pour OpenAPI, [Docker](https://docs.docker.com/), [Vercel](https://vercel.com/docs), [Render](https://render.com/docs), [Supabase](https://supabase.com/docs) et [Resend](https://resend.com/docs). [Dépendances Doc](https://github.com/SabSab93/epolia-doc/blob/main/package-lock.json)

## Comment ces choix ont évolué

- **Jalon 1, printemps et juin 2026.** React et Vite ont permis de tester la maquette depuis une URL. React Native et Expo ont ensuite été envisagés pour la proximité, les notifications et les usages sur téléphone. Le visuel initial conserve ces choix de conception. [Schéma d’origine](/img/schemas/stack-jalon-1.png) · [Annexe Drive](https://drive.google.com/file/d/10gcuD7ErZ6S07wd77QWOtvOjNqgSXKkQ/view)
- **Août 2026.** L’équipe a remplacé NestJS par Express et TypeScript pour rendre les échanges HTTP, les contrôles et les erreurs plus explicites. Elle a conservé Prisma et PostgreSQL. [Décision d’architecture](https://github.com/SabSab93/epolia-back/blob/14266ba/docs/adr/ADR-001-express-api-gateway.md)
- **Octobre 2026.** Le dossier d’architecture décrit Vue et Capacitor pour réutiliser le build web sur mobile. Docusaurus est mis en place pour regrouper les décisions, les procédures et les références d’équipe. Le code documente l’organisation des [composants frontend](../frontend/index.md) et de l’[API](../api/index.md). [Initialisation Docusaurus](https://github.com/SabSab93/epolia-doc/pull/3)
