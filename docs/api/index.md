---
title: API et contrat HTTP
---

# API et contrat HTTP

Le frontend et le backend échangent en HTTP avec des données JSON. Les routeurs Express sont regroupés sous `/api`. Le client frontend centralise les appels à l’origine configurée, et l’API centralise les erreurs lisibles par l’interface.

L’authentification fournit un jeton de session. Lors d’un appel protégé, le backend vérifie le jeton, relit le compte et applique les droits de la route. Les diagrammes du jalon 1 montrent comment ces échanges ont été pensés avant l’implémentation. [Diagrammes de séquence](../conception/diagrammes-de-sequence.mdx)

Le contrat est documenté dans OpenAPI 3 et consultable dans [Swagger UI en local](http://localhost:3000/api/docs). [Spécification assemblée](https://github.com/SabSab93/epolia-back/blob/main/src/config/swagger.ts) · [Routeurs montés](https://github.com/SabSab93/epolia-back/blob/main/src/app.ts)

## Récupération du mot de passe

Configurer `PASSWORD_RESET_ORIGIN` avec l’origine publique du front, en HTTPS en production. En local, la valeur par défaut est `http://localhost:5173`. Prévoir le routage web de `/nouveau-mot-de-passe` vers l’application. Configurer `RESEND_API_KEY` et `EMAIL_FROM` et désactiver le suivi des clics sur les e-mails de récupération. Ne jamais journaliser le corps des requêtes ni les liens.

`POST /api/auth/password-reset/request` accepte une adresse e-mail et répond 202 avant le traitement de la demande. Ce statut ne confirme ni l’existence du compte ni la livraison. Le lien expire après 30 minutes. Le dernier envoi accepté remplace le précédent. Les limites d’un envoi par minute et de cinq sur 24 h sont distinctes des codes de vérification.

Le front retire le jeton du fragment de l’URL. Il l’envoie uniquement dans le corps JSON de `POST /api/auth/password-reset/inspect` pour récupérer l’adresse du compte, puis de `POST /api/auth/password-reset/confirm` avec le nouveau mot de passe. Seule la confirmation réussie consomme le lien. Elle ferme les sessions et déclenche un e-mail de sécurité. L’utilisateur doit se reconnecter et, si nécessaire, confirmer son adresse par code.

## Sauvegarde automatique du parcours étudiant

Envoyer `If-Student-Draft: true` uniquement pour les sauvegardes automatiques de ces routes.

- `PATCH /api/student-profiles/me` et `PATCH /api/user-profiles/me` pour la présentation, le rayon et la ville.
- `POST /api/student-educations` pour la création d’une formation avec sa clé d’idempotence.
- `PUT /api/student-service-selection/me` et `PUT /api/student-service-prices/me` pour les prestations et les tarifs.

Le serveur vérifie le statut sous le verrou utilisé par la publication. Il répond `409 STUDENT_PROFILE_NOT_DRAFT` si le profil est visible ou suspendu. Conserver alors la saisie et attendre une action volontaire. Une autre valeur de cet en-tête est invalide. Son absence conserve le comportement habituel et les contrôles d’accès de la route. Si le profil étudiant est absent, créer d’abord le brouillon avec `POST /api/student-profiles`.

## Identité publique de l’étudiant

Les routes propriétaires `GET /api/user-profiles/me` et `GET /api/users/:userId/profile` restent réservées au titulaire. Pour un brouillon complet, `GET /api/student-profiles/me` fournit `publicationPreview`. Présenter ces valeurs avant le clic puis renvoyer cet objet sous la clé `publicIdentity` à `POST /api/student-profiles/me/publish`. En cas de conflit, relire les informations et attendre une nouvelle confirmation.

Seul `GET /api/users/:userId/student-profile` peut exposer `publicIdentity` après les contrôles de visibilité. La réponse contient alors le prénom, une initiale, le nom de la commune et le rayon en kilomètres confirmés ensemble. Les routes du portfolio gardent leur projection propre. Une publication antérieure ou sans confirmation conserve le format sans identité. Les changements du compte ne remplacent jamais les valeurs publiées. Un retrait, même automatique, ou la suppression du profil commun efface la copie. Pour la modifier, retirer le profil puis le republier.

Appliquer la migration `20261218110000_confirm_student_public_identity` avant le démarrage de cette version. Elle ne recopie aucune donnée existante. Le contrôle des communes utilise une copie locale du [référentiel de l’API Découpage administratif](https://geo.api.gouv.fr/communes?fields=nom,code,codeDepartement,centre&format=json) récupérée le 21 décembre 2026. La carte utilise le centre officiel des seules communes dont le nom public est unique. Pour l’actualiser, exécuter `node scripts/refresh-french-cities.mjs`, vérifier les changements et mettre à jour la date. Aucune saisie personnelle ne part vers le référentiel.

## Études et justificatif

Pour la DEV hébergée, suivre le [guide du dépôt des justificatifs](https://github.com/SabSab93/epolia-back/blob/main/STUDENT_VERIFICATION_DEPLOYMENT.md) pour raccorder le stockage privé et ClamAV, tester la livraison et réagir en cas de panne.

Le [cadrage des changements de formation en V1](https://github.com/SabSab93/epolia-back/blob/main/STUDENT_EDUCATION_CHANGES.md) précise quand protéger les études et comment distinguer un changement de cursus d’un renouvellement.

Appliquer la migration `20261221100000_student_education_changes` avant de démarrer la nouvelle version du serveur. Elle conserve les formations existantes. Seul un dossier lié à la même formation, au même étudiant et à la même offre, sans modification des études depuis le dépôt, peut reprendre une validation. Vérifier les dossiers historiques ambigus avant la mise en service.

Le champ privé `editLock` de `GET /api/student-educations/me` distingue une formation modifiable (`null`), en examen (`PENDING`) ou validée (`VERIFIED`). Le bloc `education` de `GET /api/student-verifications/me` indique les actions autorisées. Pour préparer un remplacement, envoyer la nouvelle déclaration datée à `PUT /api/student-educations/{activeId}/replacement` et présenter les prestations renvoyées. Envoyer ensuite le justificatif avec le nouvel identifiant `id`. Après un refus, utiliser `education.activeId` pour préparer une correction et `education.id` pour déposer un nouveau fichier sans changer la formation.

## Suggestions étudiantes

Le [cadrage des suggestions de catalogue](https://github.com/SabSab93/epolia-back/blob/main/CATALOG_SUGGESTIONS.md) distingue les signalements privés des modifications du catalogue officiel.
