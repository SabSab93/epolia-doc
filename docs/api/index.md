---
title: API et contrat HTTP
---

# API et contrat HTTP

Le frontend et le backend échangent en HTTP avec des données JSON. Les routeurs Express sont regroupés sous `/api`. Le client frontend centralise les appels à l’origine configurée, et l’API centralise les erreurs lisibles par l’interface.

L’authentification fournit un jeton de session. Lors d’un appel protégé, le backend vérifie le jeton, relit le compte et applique les droits de la route. Les diagrammes du jalon 1 montrent comment ces échanges ont été pensés avant l’implémentation. [Diagrammes de séquence](../conception/diagrammes-de-sequence.mdx)

Le contrat est documenté dans OpenAPI 3 et consultable dans [Swagger UI en local](http://localhost:3000/api/docs). [Spécification assemblée](https://github.com/SabSab93/epolia-back/blob/main/src/config/swagger.ts) · [Routeurs montés](https://github.com/SabSab93/epolia-back/blob/main/src/app.ts)
