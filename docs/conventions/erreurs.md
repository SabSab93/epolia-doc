---
title: Gestion des erreurs
---

# Gestion des erreurs

L’API renvoie un statut HTTP, un code métier et un message technique. Le Front choisit le texte français adapté à l’action en cours. Un même statut peut correspondre à plusieurs situations.

## Messages affichés dans l’application

| HTTP | Code | Message du Front |
| --- | --- | --- |
| 401 | `INVALID_CREDENTIALS` | Adresse e-mail ou mot de passe incorrect. |
| 409 | `EMAIL_ALREADY_USED` | Cet e-mail est déjà utilisé. |
| 400 | `CURRENT_PASSWORD_INCORRECT` | Mot de passe actuel incorrect. |
| 409 | `SPECIALTY_SUGGESTION_ALREADY_EXISTS` | Vous avez déjà envoyé une demande pour cette spécialité. |

À la connexion, le Front traite le statut 401. À l’inscription, il lit le code `EMAIL_ALREADY_USED` et rattache le message au champ de l’adresse.

## Codes du Back par domaine

Les tableaux décrivent le sens des codes relevés dans `epolia-back` au 28 décembre 2026. Pour connaître les réponses d’une route précise, consultez [Swagger](../api/index.md).

<details>
<summary>Inscription, connexion et mot de passe</summary>

| HTTP | Code | Signification |
| --- | --- | --- |
| 403 | `ADULT_REQUIRED` | Majorité requise |
| 403 | `BIRTH_DATE_REQUIRED` | Date de naissance manquante |
| 409 | `EMAIL_ALREADY_USED` | Adresse déjà utilisée |
| 409 | `PHONE_ALREADY_USED` | Numéro de téléphone déjà utilisé |
| 400 | `TERMS_ACCEPTANCE_REQUIRED` | Conditions à accepter |
| 400 | `TERMS_VERSION_INVALID` | Version des conditions incorrecte |
| 503 | `REGISTRATION_TERMS_UNAVAILABLE` | Conditions indisponibles |
| 401 | `INVALID_CREDENTIALS` | Adresse ou mot de passe incorrect |
| 400 | `CURRENT_PASSWORD_INCORRECT` | Mot de passe actuel incorrect |
| 400 | `PASSWORD_UNCHANGED` | Nouveau mot de passe identique à l’ancien |
| 400 | `INVALID_RESET_LINK` | Lien de récupération invalide |

</details>

<details>
<summary>Vérification de l’adresse e-mail</summary>

| HTTP | Code | Signification |
| --- | --- | --- |
| 400 | `EMAIL_REQUIRED` | Adresse manquante |
| 403 | `EMAIL_NOT_VERIFIED` | Adresse à vérifier |
| 409 | `EMAIL_ALREADY_VERIFIED` | Adresse déjà vérifiée |
| 409 | `EMAIL_CHANGED` | Adresse modifiée pendant la vérification |
| 400 | `EMAIL_VERIFICATION_CODE_INVALID` | Code incorrect |
| 410 | `EMAIL_VERIFICATION_CODE_EXPIRED` | Code expiré |
| 410 | `EMAIL_VERIFICATION_TOO_MANY_ATTEMPTS` | Nombre d’essais dépassé pour ce code |
| 403 | `EMAIL_VERIFICATION_LOCKED` | Vérification bloquée |
| 429 | `EMAIL_VERIFICATION_RATE_LIMITED` | Trop de demandes de code |
| 503 | `EMAIL_SERVICE_UNAVAILABLE` | Service d’envoi indisponible |
| 502 | `EMAIL_SEND_FAILED` | Échec de l’envoi |

</details>

<details>
<summary>Comptes, rôles et autorisations</summary>

| HTTP | Code | Signification |
| --- | --- | --- |
| 409 | `ACCOUNT_ANONYMIZED` | Compte anonymisé |
| 403 | `ACCOUNT_NOT_ACTIVE` | Compte inactif |
| 404 | `USER_NOT_FOUND` | Utilisateur introuvable |
| 409 | `DELETION_ALREADY_REQUESTED` | Suppression déjà demandée |
| 409 | `ROLE_ACTIVATION_CONFLICT` | Conflit lors de l’activation du rôle |
| 400 ou 409 | `ADMIN_ROLE_EXCLUSIVE` | Rôle Admin incompatible avec un autre rôle |
| 409 | `LAST_ADMIN` | Dernier administrateur à préserver |
| 503 | `BUSINESS_API_PENDING` | Accès à l’API métier en attente |
| 409 | `RECORDS_AUTHORIZATION_USED` | Autorisation déjà utilisée pour un dossier |
| 409 | `SUGGESTION_AUTHORIZATION_USED` | Autorisation déjà utilisée pour une proposition |

</details>

<details>
<summary>Profil et annuaire</summary>

| HTTP | Code | Signification |
| --- | --- | --- |
| 409 | `PROFILE_ALREADY_EXISTS` | Profil commun déjà créé |
| 404 | `PROFILE_NOT_FOUND` | Profil commun introuvable |
| 409 | `STUDENT_PROFILE_ALREADY_EXISTS` | Profil étudiant déjà créé |
| 404 | `STUDENT_PROFILE_NOT_FOUND` | Profil étudiant absent ou inaccessible |
| 409 | `STUDENT_PROFILE_NOT_DRAFT` | Profil sorti du mode brouillon |
| 409 | `PROFILE_NOT_PUBLISHABLE` | Conditions de publication non remplies |
| 403 | `PROFILE_PUBLICATION_NOT_AVAILABLE` | Publication à effectuer par la route dédiée |
| 403 | `PROFILE_STATUS_NOT_ALLOWED` | Changement de statut réservé à la modération |
| 403 | `PROFILE_SUSPENDED` | Profil suspendu |
| 409 | `PUBLIC_IDENTITY_CHANGED` | Informations publiques à confirmer à nouveau |
| 503 | `MAP_UNAVAILABLE` | Carte indisponible |

</details>

<details>
<summary>Études et établissements</summary>

| HTTP | Code | Signification |
| --- | --- | --- |
| 404 | `CATALOG_CAMPUS_NOT_FOUND` | Établissement absent du catalogue |
| 404 | `CATALOG_OFFER_NOT_FOUND` | Formation absente du catalogue |
| 503 | `EDUCATION_CATALOG_UNAVAILABLE` | Annuaire des formations indisponible |
| 409 | `EDUCATION_LIMIT_REACHED` | Nombre maximal de formations atteint |
| 404 | `STUDY_FIELD_NOT_FOUND` | Filière introuvable |
| 409 | `STUDENT_EDUCATION_CHANGED` | Formation modifiée depuis la dernière lecture |
| 409 | `STUDENT_EDUCATION_LOCKED` | Modification de la formation bloquée |
| 404 | `STUDENT_EDUCATION_NOT_FOUND` | Formation de l’étudiant introuvable |
| 409 | `STUDENT_EDUCATION_UNCHANGED` | Même cursus, renouvellement à utiliser |

</details>

<details>
<summary>Dépôt et analyse du justificatif</summary>

| HTTP | Code | Signification |
| --- | --- | --- |
| 400 | `STUDENT_DOCUMENT_REQUIRED` | Justificatif manquant |
| 400 | `STUDENT_DOCUMENT_ALREADY_EXPIRED` | Document déjà expiré |
| 415 | `STUDENT_DOCUMENT_TYPE_UNSUPPORTED` | Format non accepté |
| 503 | `STUDENT_DOCUMENT_BUSY` | Tous les créneaux de dépôt sont occupés |
| 503 | `STUDENT_DOCUMENT_CLOSED` | Dépôt fermé à cette heure |
| 422 | `STUDENT_DOCUMENT_DETECTED` | Menace détectée par l’antivirus |
| 404 | `STUDENT_DOCUMENT_NOT_FOUND` | Fichier introuvable |
| 409 | `STUDENT_DOCUMENT_SCAN_NOT_CLEAN` | Validation impossible sans analyse favorable |
| 503 | `STUDENT_DOCUMENT_SCAN_STARTING` | Antivirus en cours de démarrage |
| 503 | `STUDENT_DOCUMENT_SCAN_UNAVAILABLE` | Analyse indisponible |
| 502 ou 503 | `STUDENT_DOCUMENT_STORAGE_UNAVAILABLE` | Stockage du fichier indisponible |

</details>

<details>
<summary>Examen et renouvellement du dossier</summary>

| HTTP | Code | Signification |
| --- | --- | --- |
| 409 | `STUDENT_VERIFICATION_ALREADY_PENDING` | Dossier déjà en cours d’examen |
| 409 | `STUDENT_VERIFICATION_ALREADY_REVIEWED` | Décision déjà enregistrée |
| 409 | `STUDENT_VERIFICATION_DATES_REQUIRED` | Période de validité manquante |
| 409 | `STUDENT_VERIFICATION_NOT_EXTENDED` | Validité du document non prolongée |
| 404 | `STUDENT_VERIFICATION_NOT_FOUND` | Dossier introuvable |
| 409 | `STUDENT_VERIFICATION_RENEWAL_TOO_EARLY` | Période de renouvellement non ouverte |
| 409 | `STUDENT_VERIFICATION_REVIEW_EXPIRED` | Délai d’examen dépassé |
| 403 | `STUDENT_VERIFICATION_REVIEW_FORBIDDEN` | Droit de vérification manquant |

</details>

<details>
<summary>Prestations et tarifs</summary>

| HTTP | Code | Signification |
| --- | --- | --- |
| 404 | `DOMAIN_NOT_FOUND` | Domaine introuvable |
| 409 | `DOMAIN_REQUIRED` | Domaine à choisir |
| 404 | `SERVICE_NOT_FOUND` | Prestation introuvable |
| 404 | `SERVICE_NOT_SELECTED` | Prestation non sélectionnée |
| 404 | `SPECIALTY_NOT_FOUND` | Spécialité introuvable |
| 400 | `SPECIALTY_NOT_OFFERED` | Spécialité non proposée par cet étudiant |
| 403 | `SPECIALTY_NOT_ELIGIBLE` | Spécialité non autorisée pour ce profil |
| 400 | `SPECIALTY_DOMAIN_MISMATCH` | Spécialité extérieure au domaine choisi |
| 409 | `STUDENT_SPECIALTY_ALREADY_EXISTS` | Spécialité déjà ajoutée |
| 404 | `STUDENT_SPECIALTY_NOT_FOUND` | Spécialité absente du profil |
| 409 | `SELECTION_CHANGED` | Sélection modifiée depuis la dernière lecture |
| 409 | `PRICE_GUIDE_MISSING` | Référence tarifaire manquante |
| 400 | `PRICE_OUT_OF_RANGE` | Prix hors des limites autorisées |

</details>

<details>
<summary>Propositions de prestation</summary>

| HTTP | Code | Signification |
| --- | --- | --- |
| 409 | `SPECIALTY_ALREADY_IN_CATALOG` | Spécialité déjà au catalogue |
| 409 | `SPECIALTY_SUGGESTION_ALREADY_EXISTS` | Proposition déjà déposée |
| 409 | `SPECIALTY_SUGGESTION_ALREADY_REVIEWED` | Proposition déjà traitée |
| 404 | `SPECIALTY_SUGGESTION_NOT_FOUND` | Proposition introuvable |
| 409 | `SPECIALTY_SUGGESTION_NOT_IN_CATALOG` | Aucune correspondance dans le catalogue |

</details>

<details>
<summary>Disponibilités et portfolio</summary>

| HTTP | Code | Signification |
| --- | --- | --- |
| 409 | `AVAILABILITY_LIMIT_REACHED` | Limite de créneaux atteinte |
| 404 | `AVAILABILITY_NOT_FOUND` | Créneau introuvable |
| 409 | `AVAILABILITY_OVERLAP` | Chevauchement de créneaux |
| 404 | `PORTFOLIO_ITEM_NOT_FOUND` | Réalisation introuvable |
| 409 | `PORTFOLIO_LIMIT_REACHED` | Limite de réalisations atteinte |

</details>

<details>
<summary>Requêtes et serveur</summary>

| HTTP | Code | Signification |
| --- | --- | --- |
| 4xx | `INVALID_REQUEST_BODY` | Corps de la requête invalide |
| 400 | `VALIDATION_ERROR` | Données non valides |
| 401 | `UNAUTHORIZED` | Authentification nécessaire ou invalide |
| 403 | `FORBIDDEN` | Action non autorisée |
| 404 | `NOT_FOUND` | Ressource ou route introuvable |
| 413 | `PAYLOAD_TOO_LARGE` | Données envoyées trop volumineuses |
| 429 | `RATE_LIMITED` | Trop de requêtes |
| 500 | `INTERNAL_SERVER_ERROR` | Erreur inattendue du serveur |

</details>

## Ajouter une erreur

Dans le Back, utilisez [AppError](https://github.com/SabSab93/epolia-back/blob/main/src/errors/app-error.ts). Le [traitement commun](https://github.com/SabSab93/epolia-back/blob/main/src/middlewares/error.middleware.ts) renvoie `status`, `code` et `message`. Conservez les détails internes côté serveur et excluez les données sensibles des journaux.

Dans le Front, le [client HTTP](https://github.com/SabSab93/epolia-front/blob/main/src/shared/api/apiClient.ts) transforme l’échec en `ApiError`. Affichez un message qui explique la suite possible, même si le code est inconnu.

Vérifiez les tests des deux applications, puis mettez à jour la description OpenAPI et le tableau du domaine.
