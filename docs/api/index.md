---
title: API et Swagger
hide_table_of_contents: true
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# API et Swagger

[Lancez le Back en local](../backend/installation.md) puis ouvrez **[Swagger](http://localhost:3000/api/docs)**. Vous y trouverez les paramètres et les réponses de chaque route en développement et pendant les tests.

## Du brouillon à l’annuaire

**Exemple fictif.** Zoé prépare une fiche à Lyon. Elle interrompt son inscription, la reprend puis propose un conseil en décoration intérieure à 32 € au forfait.

[Voir le diagramme de séquence](../conception/diagrammes-de-sequence.mdx)<br />
[Consulter le modèle de données](../database/index.md)

<Tabs>
<TabItem value="brouillon" label="Brouillon" default>

Zoé crée son compte avec `POST /api/auth/register` puis confirme son adresse avec `POST /api/auth/email-verification/verify`.

Le Front crée le profil privé avec `POST /api/student-profiles`. À la connexion suivante, `GET /api/student-profiles/me` retrouve le brouillon. Le champ `missing` indique les éléments à compléter.

Lors d’une sauvegarde automatique, le Front joint l’en-tête `If-Student-Draft: true` à `PATCH /api/student-profiles/me`. Si Zoé a publié sa fiche entre-temps, le Back refuse cette écriture tardive.

Extrait de la réponse lorsque seul le justificatif manque pour publier.

```json
{
  "status": "DRAFT",
  "missing": ["verification"]
}
```

Le profil reste absent de l’annuaire. Une demande de publication prématurée renvoie `409 PROFILE_NOT_PUBLISHABLE`.

</TabItem>
<TabItem value="publication" label="Publication">

Zoé dépose sa pièce avec `POST /api/student-verifications`. Le serveur Admin transmet la décision au Back avec `PATCH /api/admin/student-verifications/{id}/review`.

Une fois les conditions de publication remplies, `GET /api/student-profiles/me` fournit un aperçu dans `publicationPreview`.

Zoé le confirme. Le Front le renvoie à l’identique dans `publicIdentity` avec `POST /api/student-profiles/me/publish`.

```json
{
  "publicIdentity": {
    "firstName": "Zoé",
    "lastNameInitial": "S",
    "city": "Lyon",
    "travelRadiusKm": 5
  }
}
```

Le profil passe à `VISIBLE`. Si l’identité a changé entre l’aperçu et la confirmation, le Back répond `409 PUBLIC_IDENTITY_CHANGED`. Le Front doit présenter le nouvel aperçu.

</TabItem>
<TabItem value="recherche" label="Recherche publique">

Un visiteur recherche « décoration » sans se connecter. La requête `GET /api/student-profiles?q=decoration` ignore les accents. Elle limite les prestations affichées à celles qui correspondent à la recherche.

```json
{
  "items": [
    {
      "userId": "00000000-0000-4000-8000-000000000001",
      "publicIdentity": {
        "firstName": "Zoé",
        "lastNameInitial": "S",
        "city": "Lyon",
        "travelRadiusKm": 5
      },
      "cityCenter": { "longitude": 4.8351, "latitude": 45.758 },
      "education": "Formation de test",
      "services": [
        {
          "id": "hors-cesu-101",
          "label": "Conseil en décoration intérieure",
          "pricingType": "FIXED",
          "priceCents": 3200
        }
      ]
    }
  ],
  "nextCursor": null
}
```

Le prix est en centimes. La carte utilise le centre de la commune. La formation apparaît si elle provient du catalogue vérifié.

Une page contient au plus 20 profils. Pour continuer, renvoyez `nextCursor` dans le paramètre `cursor` en conservant les mêmes filtres, même si la page est vide. La recherche se termine quand `nextCursor` vaut `null`.

</TabItem>
</Tabs>

**Données privées.** La liste publique exclut le nom complet, l’e-mail, la date de naissance, l’adresse précise, les justificatifs, les créneaux et les prestations privées. Le [format de la réponse](https://github.com/SabSab93/epolia-back/blob/main/src/modules/students/models/dtos/studentDirectory.dto.ts) précise les champs autorisés.

## Vérifier l’API en lecture seule

**[État du serveur](http://localhost:3000/api/health)**<br />
Une réponse contenant `ok` confirme que l’API répond.

**[Annuaire public](http://localhost:3000/api/student-profiles)**<br />
La réponse contient une première page de profils. Sur une base neuve, la liste peut être vide.

Les routes privées nécessitent une session et les droits correspondants. Une action exécutée depuis Swagger peut modifier la base utilisée par le Back.

[Description OpenAPI](https://github.com/SabSab93/epolia-back/blob/main/src/config/swagger.ts)<br />
[Routes du profil et de l’annuaire](https://github.com/SabSab93/epolia-back/blob/main/src/modules/students/openapi.ts)<br />
[Codes d’erreur](../conventions/erreurs.md)
