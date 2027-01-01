---
title: API et Swagger
---

# API et Swagger

Après avoir [lancé le Back en local](../backend/installation.md), ouvrez **[Swagger](http://localhost:3000/api/docs)**. Sélectionnez une route pour consulter ses paramètres, les données attendues et les réponses possibles.

L’adresse pointe vers votre ordinateur. Swagger est disponible en développement et pendant les tests. La version de production de l’API ne l’expose pas.

## Vérifier l’API en lecture seule

**[État du serveur](http://localhost:3000/api/health)**<br />
Une réponse contenant `ok` confirme que l’API répond.

**[Annuaire public](http://localhost:3000/api/student-profiles)**<br />
La réponse contient une première page de profils. Sur une base neuve, la liste peut être vide.

Les routes privées nécessitent une session et les droits correspondants. Une action exécutée depuis Swagger peut modifier la base utilisée par le Back.

La [description OpenAPI](https://github.com/SabSab93/epolia-back/blob/main/src/config/swagger.ts) regroupe les routes par domaine. Les [codes d’erreur](../conventions/erreurs.md) sont classés par domaine.
