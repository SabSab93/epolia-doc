---
title: Recette des sprints 5 et 6
description: Modération des prestations, partage de l’API de test, séparation de la production et preuves de livraison.
---

# Recette des sprints 5 et 6

**Relevé du 28 décembre 2026** · [Propositions de prestations #142](https://github.com/SabSab93/epolia-back/issues/142) · [Environnements #65](https://github.com/SabSab93/epolia-back/issues/65)

## Résultat à présenter au jury

Un étudiant peut proposer une prestation manquante. Une personne habilitée doit pouvoir la traiter sans posséder de compte public. En parallèle, deux versions du site doivent pouvoir partager les mêmes données fictives sans donner accès à la production. La démonstration sépare trois questions. Le code est-il testé ? Quelle version répond réellement ? L’utilisateur a-t-il obtenu le résultat attendu ?

| Question | Preuve obtenue | Étape qui manque |
| --- | --- | --- |
| Peut-on traiter les deux décisions ? | Oui en local, avec deux serveurs HTTP, des identités indépendantes et PostgreSQL. Une relance conserve la décision. | Activer le raccordement DEV après validation et contrôler la réception en boîte. |
| Le site DEV utilise-t-il l’API de test ? | L’application distribuée référence Render DEV. Les lectures avec cette origine et le prévol passent. | Identifier le commit réellement servi et refaire un parcours authentifié. |
| Le site PP peut-il utiliser cette API ? | Les deux builds ciblent la même API. Le contrôle PP échoue en conditions réelles. | Autoriser l’origine PP dans Render puis vérifier la version protégée et les mêmes données fictives. |
| Quelle version Admin est publiée ? | Les deux alias actifs correspondent au commit `9ecbf556121d`, version 1.0.2. | La correction de modération est plus récente que ces déploiements. |
| La production est-elle isolée ? | Admin PROD possède son espace propre. Le serveur refuse le raccordement métier DEV en mode PROD. | Le Front et le Back métier PROD demeurent des cibles simulées. Aucune ouverture publique validée. |

**Lecture des preuves.** Une observation hébergée vaut pour l’instant du relevé. Un test local démontre un comportement sur données fictives. Un scénario simulé remplace un fournisseur, une horloge ou une publication. Une propriété déclarée par un fichier reste à confirmer sur le service qui l’exécute. Les preuves publiques excluent les données personnelles, références de projets privés, identifiants de connexion, valeurs de configuration sensibles et captures de boîtes mail.

## Sprint 5 · Relier la modération au serveur Admin

### Origine de la rupture

Le formulaire, l’enregistrement, les modèles d’e-mail et les deux files existaient déjà. Voir [le besoin #71](https://github.com/SabSab93/epolia-back/issues/71), [le Back #141](https://github.com/SabSab93/epolia-back/pull/141), [le Front #104](https://github.com/SabSab93/epolia-front/pull/104) et [l’interface Admin #15](https://github.com/SabSab93/epolia/pull/15). L’ancien Back associait le responsable à un utilisateur public. Après séparation des comptes, le nouveau serveur Admin contrôlait l’habilitation puis répondait `503 BUSINESS_API_PENDING`. Un UUID interne ne pouvait pas servir de référence vers les utilisateurs publics.

Le choix a été de conserver le formulaire et le métier existants. Le serveur Admin relaie les opérations autorisées en réutilisant le mécanisme de signature des dossiers avec une portée propre aux prestations. Le Back reste propriétaire du catalogue, de la décision et du courrier. Chaque application conserve sa livraison indépendante.

### Trajet des données

1. **Étudiant.** Depuis sa carte de domaine, l’étudiant transmet son libellé et sa description à `POST /api/student-specialty-suggestions`. Le Back identifie l’étudiant connecté, vérifie le domaine et normalise le nom. L’unicité porte sur l’étudiant, le domaine et la clé normalisée.
2. **Équipe.** Le navigateur appelle `/api/admin/student-specialty-suggestions` sur l’origine Admin. La double authentification ouvre une session de huit heures. Le serveur recontrôle le compte et les habilitations cumulables à chaque opération. `SERVICES` ou `FULL` donne accès à la modération. Le seul droit aux dossiers étudiants ne suffit pas.
3. **Serveurs.** Le serveur Admin signe une autorisation de portée `SERVICES` valable au plus 30 secondes. Elle lie l’acteur, la requête, la cible, la méthode, l’URL et le corps. Le Back vérifie la signature. La file privée exclut les champs d’identité et d’adresse de l’étudiant. Les réponses privées ne doivent pas être mises en cache. Les champs libres restent confidentiels.
4. **Décision.** L’approbation requiert une prestation du même domaine avec un nom normalisé correspondant. Le refus requiert un motif. La transaction conserve la décision et sa trace. Une seconde décision incompatible ne peut pas écraser la première.
5. **Courrier.** L’envoi intervient après validation de la transaction. L’état `AWAITING_VERIFIED_EMAIL` impose la vérification de l’adresse. `PENDING` signale un courrier encore à traiter. `SENT` atteste une acceptation par le fournisseur. Seule la boîte destinataire permet de vérifier la réception et le contenu. Une reprise conserve date, décision et auteur initial, et trace séparément l’opérateur qui relance.

### Décisions de conception et difficultés

| Piste examinée | Décision et justification |
| --- | --- |
| Redonner le rôle public Admin ou recopier des comptes | Écarté pour préserver l’authentification indépendante, la révocation des droits et la séparation des bases. |
| Remplacer les références historiques | Conserver `reviewed_by_id` et préparer un journal séparé des opérations internes. La clé de requête unique protège du rejeu des écritures signées. Avec le rôle prévu, les droits sont limités à l’ajout et à la consultation de cette clé. La trace liée disparaît si la proposition est supprimée en cascade. |
| Ajouter la prestation pendant la décision | La gestion du catalogue relève de [#82](https://github.com/SabSab93/epolia-back/issues/82). Pour accepter une nouveauté, l’équipe doit d’abord créer la correspondance par une opération distincte. Aucune prestation n’est automatiquement sélectionnée sur le profil. |
| Rejouer la décision pour renvoyer le mail | La reprise utilise le résultat conservé. Vérifier l’historique avant toute nouvelle tentative en cas de réponse ambiguë. La durée d’idempotence du fournisseur est de 24 h. [Documentation Resend](https://resend.com/docs/dashboard/emails/idempotency-keys) |
| Publier le SQL en même temps que le code | Le [SQL de préparation](https://github.com/SabSab93/epolia-back/blob/c83610c7fa92eb080bbb9cbc17663a1d5ca6012c/prisma/staged/student_suggestion_actions/migration.sql) reste hors des migrations automatiques. Le fonctionnement hébergé est fermé par défaut, le temps de valider les versions, les clés et les droits. |

**Interface et accessibilité.** La navigation conduit à une rubrique autorisée si les droits changent. Le libellé du catalogue facilite la vérification de la correspondance. Les brouillons et les données de la file sont purgés en cas de session expirée ou de droit retiré, y compris si une réponse arrive en retard. Le retour du focus, les états d’erreur et la reconnexion ont été contrôlés dans les tests de composants. Le contrôle sur appareil et au lecteur d’écran reste à faire.

[Livraison Back #273](https://github.com/SabSab93/epolia-back/pull/273) · [Livraison Admin #76](https://github.com/SabSab93/epolia/pull/76) · [Mode opératoire de modération](https://github.com/SabSab93/epolia-back/blob/main/CATALOG_SUGGESTIONS.md)

## Sprint 6 · Cartographie et séparation des environnements

Le périmètre de [#65](https://github.com/SabSab93/epolia-back/issues/65) est décrit pour le sprint 6. Le champ Sprint du Project conserve sa valeur historique, sprint 3. Les cinq lots relus sont [inventaire Back #218](https://github.com/SabSab93/epolia-back/issues/218), [PostgreSQL #219](https://github.com/SabSab93/epolia-back/issues/219), [API commune #220](https://github.com/SabSab93/epolia-back/issues/220), [build Front #220](https://github.com/SabSab93/epolia-front/issues/220) et [Admin #22](https://github.com/SabSab93/epolia/issues/22). La mention d’un Admin PP dans les anciennes simulations est historique. Les seuls environnements Admin hébergés sont DEV et PROD.

| Point d’entrée | Destination prévue | Observation du 28 décembre |
| --- | --- | --- |
| Front local avec Vite | Par défaut, proxy vers Render DEV. Pour travailler hors ligne, définir explicitement `VITE_API_URL` sur `http://localhost:3000` et utiliser le Back local. | Le proxy retire les cookies à l’aller et au retour. Un formulaire ouvert sur localhost peut écrire en DEV. |
| [Front DEV](https://epolia-dev.vercel.app) | [API Render DEV](https://epolia-api-dev.onrender.com/api/health) puis PostgreSQL métier DEV | Accueil et connexion HTTP 200. Le JavaScript distribué contient l’hôte DEV. Aucune destination locale ni mesure de campagne identifiée dans le fichier inspecté. |
| [Front PP](https://epolia-pp.vercel.app) | Même API et mêmes données fictives que DEV | Alias prêt sur `2c0d47c22045`. La protection Vercel redirige en 302. Impossible de déduire le contenu actif depuis cette seule réponse. CORS bloque cette origine sur l’API. |
| Front et Back métier PROD | Cibles isolées à préparer ultérieurement | Construction de démonstration avec destination inopérante. Aucun serveur métier PROD validé. |
| Admin local | Serveur local sur le port 3001, API locale sur le port 3000 en mode local | Le mode local impose la base de test sur la boucle locale. Un serveur lancé sur le poste en mode DEV peut joindre une base distante. Vérifier la cible effective avant le démarrage. La répétition utilise une base jetable distincte. |
| [Admin DEV](https://epolia-admin-dev-sabristis-projects.vercel.app/administration/connexion) | Navigateur → serveur de même origine → base Admin DEV et appels signés vers Render DEV | Alias prêt, redirection de protection sur connexion et santé. Présence de paramètres de signature côté serveur. Compatibilité avec Render à confirmer. |
| [Admin PROD](https://epolia-admin.vercel.app/administration/connexion) | Navigateur → serveur de même origine → base Admin PROD | Connexion et santé HTTP 200. Le code distribué utilise `/api/admin`. La configuration PROD refuse l’URL métier et la clé privée DEV. Aucune session authentifiée créée. |

### Vérifier le partage sans confondre réseau et métier

Une lecture directe de l’API peut réussir tandis que le navigateur empêche l’application de lire la réponse. Avant un envoi JSON authentifié, le navigateur demande également si la méthode et les en-têtes sont permis. Les [contrôles Back #274](https://github.com/SabSab93/epolia-back/pull/274) et [Front #262](https://github.com/SabSab93/epolia-front/pull/262) vérifient ce prévol par `OPTIONS`, sans jeton, corps ni `POST`. Le Front vérifie à nouveau la compatibilité avant publication. Le Back contrôle aussi le refus d’une origine tierce et la correspondance des catalogues.

| Origine transmise à Render | GET santé, domaines et première page de l’annuaire | OPTIONS sur les propositions |
| --- | --- | --- |
| Front DEV | 200, formats attendus et origine autorisée. 24 domaines lors du contrôle. | 204, origine exacte, POST et en-têtes Authorization et Content-Type autorisés. |
| Front PP | 200, origine PP absente de l’autorisation. Le contrôle automatisé s’arrête dès la santé. | Mesure indépendante en 204, origine PP non autorisée. |
| Origine non répertoriée | Santé HTTP 200 sans autorisation pour cette origine. | Absence d’autorisation pour cette origine. |

Dans le dépôt Back, après installation des dépendances, ces commandes ne font que lire l’API de test. L’échec de la seconde est attendu tant que la PP reste bloquée.

```bash
node_modules/.bin/ts-node tests/smoke/shared-api.ts dev
node_modules/.bin/ts-node tests/smoke/shared-api.ts pp https://epolia-pp.vercel.app
```

Le prévol est pris en charge en amont du routeur. Il ne garantit ni l’existence de la route ni l’écriture en base. Deux catalogues identiques ne prouvent pas non plus que deux applications lisent la même base. Relever l’image Render et la référence de la base par un canal privé, puis retrouver un objet fictif unique depuis les deux sites après autorisation. Toute modification de l’image pendant le test impose de recommencer. Une publication PP ne doit lancer ni migration, ni déploiement Back, ni réinitialisation de données.

### Base de données, habilitations et configuration

Les contrôles Supabase ont porté sur les métadonnées et les empreintes des migrations. Aucune lecture des comptes privés ni téléchargement de justificatif. Les trois projets observés sont distincts et signalés sains.

| Base | Constat vérifié | Incertitude résiduelle |
| --- | --- | --- |
| Métier DEV | 32 migrations sur 32 correspondent à Git, dont `20261129140000_student_specialty_suggestions`. Tables des utilisateurs, dossiers et propositions présentes. Table `admin.accounts` absente. | Confirmer que Render utilise cette cible et ce rôle. Les tables préparées pour les traces des dossiers et des propositions sont absentes. |
| Admin DEV | 4 migrations sur 4 concordent, table `admin.accounts` présente et tables métier contrôlées absentes. | Vérifier les droits effectifs d’une session connectée dans la version déployée. |
| Admin PROD | 4 migrations sur 4 concordent dans une autre base Admin. Aucun stockage de justificatifs. | Le contrôle public de santé ne prouve pas une connexion avec double authentification. |

La sécurité par ligne est active sur les propositions et les dossiers. Aucune politique de lecture n’a été observée sur ces deux tables. Une permission SQL de lecture ne suffit pas à démontrer l’accès effectif. Le rôle d’exécution Admin contrôlé ne peut pas créer d’objet dans les schémas Admin et public ni utiliser le schéma de stockage. Le contrôle de démarrage et le scénario de restauration sur base locale complètent la comparaison des migrations. Une restauration d’une sauvegarde hébergée reste à vérifier.

| Paramètres à contrôler, noms uniquement | Règle |
| --- | --- |
| `EPOLIA_WEB_TARGET`, `VITE_API_URL`, `VITE_REGISTRATION_TERMS_VERSION` | Le build fixe la destination. DEV et PP attendent l’API de test et la version publique `cgu-test-v1`. Comparer à `REGISTRATION_TERMS_VERSION` sur Render. Les variables exposées au navigateur restent publiques. |
| `DATABASE_URL`, `DIRECT_URL`, `DATABASE_SSL_CA`, `JWT_SECRET`, `CORS_ORIGIN` | Distinguer connexion applicative et migration. Vérifier la même base attendue, les rôles distincts et le certificat. Conserver les origines exactes autorisées et exclure le joker. `NODE_ENV` seul ne sélectionne aucune base. |
| `DEPLOY_ENV`, `DEV_DATABASE_TARGET`, `PROD_DATABASE_TARGET`, `PRISMA_MIGRATE_ON_START` | Sans cible PROD déclarée, le [contrôle croisé du Back](https://github.com/SabSab93/epolia-back/blob/main/src/config/production-targets.ts) est inactif en DEV. Avant toute ouverture, vérifier les deux références distinctes, les connexions et le stockage. La migration automatique au démarrage est refusée en PROD. |
| `RESEND_API_KEY`, `EMAIL_FROM` | Vérifier le domaine expéditeur et les destinataires autorisés en DEV. Isoler la configuration et les envois de la future production. |
| `ADMIN_ENV`, `ADMIN_DATABASE_URL`, `ADMIN_MIGRATION_URL`, `ADMIN_SUPABASE_REF`, `ADMIN_PROD_SUPABASE_REF`, `ADMIN_FACTOR_KEY` | Bases, références et facteurs séparés par cible. Le serveur en exécution doit rester dépourvu de connexion de migration. Contrôler TLS, rôle, port et schéma. |
| `BUSINESS_API_URL`, `ADMIN_RECORDS_PRIVATE_KEY`, `ADMIN_RECORDS_PUBLIC_KEY`, `ADMIN_SUGGESTIONS_ENABLED` | La clé privée reste dans le serveur Admin. Vérifier la correspondance avec la clé publique du Back et la cible DEV avant activation. Distinguer les droits sur les dossiers et les prestations. |

### Justificatifs et antivirus

Un espace privé a été observé en DEV métier, avec une limite de 10 Mio et trois types MIME. La limite appliquée par le Back est plus stricte, à 10 000 000 octets. Aucun espace public ni politique de lecture des objets observé. La capacité du Back hébergé à déposer, lire et nettoyer reste à démontrer. La compression d’une image côté client réduit le transfert. Le serveur conserve ses propres limites, valide le format et doit bloquer le dépôt en cas d’analyse indisponible.

La CI exécute un vrai ClamAV en conteneur et un relais avec certificats temporaires. Le cycle de vie Azure et les appels au stockage restent simulés dans les essais locaux. En DEV, contrôler les IP sortantes Render, la restriction réseau, l’authentification TLS mutuelle et les droits minimaux avant tout essai. Le créneau prévu pour les justificatifs en DEV et PP va de 8 h à 21 h, heure de Paris. Après accord, partir d’une VM désallouée, vérifier un seul démarrage pour deux formulaires, chronométrer le premier dépôt fictif puis le suivant, vérifier le refus en cas de panne et le nettoyage du fichier. Après dix minutes d’inactivité, contrôler la désallocation effective dans Azure. Une demande acceptée ne garantit pas l’arrêt de la consommation. [Procédure et critères de repli](https://github.com/SabSab93/epolia-back/blob/main/STUDENT_VERIFICATION_DEPLOYMENT.md)

## Livraisons indépendantes et retour arrière

L’audit reprend les changements [Back #260](https://github.com/SabSab93/epolia-back/pull/260), [Back #272](https://github.com/SabSab93/epolia-back/pull/272), [Front #242](https://github.com/SabSab93/epolia-front/pull/242), [Front #261](https://github.com/SabSab93/epolia-front/pull/261) et [Admin #75](https://github.com/SabSab93/epolia/pull/75). Un tag peut identifier un commit de branche ou de `main`. Les contrôles portent sur le format, la révision testée, les références et la compatibilité des artefacts. Un changement Front n’exige aucun tag Admin ou Back.

| Application | Preuve et portée |
| --- | --- |
| Back | Node 22 dans la CI applicative et les deux étages Docker. Prisma est généré avant compilation. Le chemin par tag prévoit une image GHCR identifiée par son empreinte et un Apply simulé. Aucun tag Back relevé. Le mode Git ou image, la révision Render active et le redéploiement automatique actuel restent à confirmer. |
| Front | [DEV dev-244-rc2](https://github.com/SabSab93/epolia-front/actions/runs/51331557634) a exécuté Plan et Apply en simulation. [PP pp-v0.1.0-rc0](https://github.com/SabSab93/epolia-front/actions/runs/51346465908) a échoué au Plan, Apply a été ignoré. L’alias PP actif pointe sur une autre révision. La cause historique ne se déduit pas de la mesure CORS actuelle. |
| Admin | [DEV dev-v1.0.2-rc0](https://github.com/SabSab93/epolia/actions/runs/51768148370) et [PROD v1.0.2](https://github.com/SabSab93/epolia/actions/runs/51768814595) ont réussi le 25 décembre. Les révisions des alias Vercel correspondent à ces deux exécutions. Les nouvelles fusions ne publient pas une nouvelle version Admin. |

**Permissions observées.** Les trois dépôts applicatifs publics utilisent par défaut un jeton Actions en lecture sans approbation automatique des PR. Les workflows accordent les droits nécessaires par tâche, dont OIDC pour Vercel et la publication d’image pour le Back. Les environnements Front PP et Admin DEV/PROD déclarent `VERCEL_ORG_ID` et `VERCEL_PROJECT_ID`. Aucune liaison Git directe observée sur ces trois projets Vercel. Les variables de projet ne suffisent pas à reconstituer les paramètres passés au build.

**Confirmation de production.** Examiner le plan et le commit avant d’approuver dans GitHub. Admin PROD désigne un réviseur. Front et Back désignent chacun deux personnes habilitées sur `prod-simulation`. Cela ne démontre ni deux signatures obligatoires ni l’interdiction d’approuver sa propre exécution. Le réglage de prévention de l’auto-approbation est désactivé sur les cibles observées. Aucun droit modifié. La déclaration des capacités requises par le serveur Admin couvre actuellement les dossiers. La compatibilité de la modération facultative demande un contrôle supplémentaire avant activation.

**Retour arrière.** Les workflows préparent de vraies bascules pour Admin DEV, Admin PROD et Front PP. Le [Plan Admin du 28 décembre](https://github.com/SabSab93/epolia/actions/runs/52261350436) a contrôlé les migrations et exécuté le plan. Les tâches de rafraîchissement et d’application ont été ignorées. Deux versions prêtes ont été identifiées par cible Admin. Une seule était établie dans l’historique PP consulté. Le rollback Front réutilise un workflow Back à révision épinglée. Les nouveaux contrôles de livraison ne modifient pas cette révision.

1. Relever l’alias, le déploiement courant et une version de repli distincte, compatible et encore accessible. Vérifier la cible, les migrations et les sauvegardes. Suspendre si une preuve manque.
2. Examiner un plan récent. Tout changement depuis le plan impose un nouveau contrôle. Une confirmation de bascule requiert un accord distinct. Les autres cibles restent simulées.
3. Après une éventuelle bascule, vérifier alias, version, santé, accès, données fictives et compatibilité des clients. Ne jamais restaurer implicitement une base avec une interface. Une restauration locale sur données fictives a été répétée par `bash tests/integration/rehearse-restore.sh` dans le Back.

## Supervision et budget de 0 €

Le [workflow de supervision](https://github.com/SabSab93/epolia-back/blob/main/.github/workflows/monitoring.yml) programme le trafic toutes les cinq minutes et l’état des pipelines toutes les six heures. Un [traitement du trafic](https://github.com/SabSab93/epolia-back/actions/runs/52252116077) et une [collecte des pipelines](https://github.com/SabSab93/epolia-back/actions/runs/52240368899) ont réussi séparément. Les horaires constatés présentent des écarts. Une série absente ne vaut pas zéro requête. Le secret d’écriture Grafana est référencé côté Back. Les 22 tests hors ligne vérifient entre autres les seuils et les données manquantes.

Pour prouver la supervision, rapprocher une exécution de son point horodaté dans Grafana, vérifier application, environnement et fraîcheur, puis consulter l’historique de la règle et du flux Teams. Une alerte fictive et son retour à la normale exigent un accord préalable. Vérifier leur réception dans le canal privé. Aucun message envoyé pendant l’audit. [Guide de supervision](https://github.com/SabSab93/epolia-back/blob/main/monitoring/README.md)

Les limites ci-dessous proviennent des offres publiques. Elles ne renseignent pas sur le solde réel d’un compte. Recontrôler le plan, son titulaire, la consommation, les dates de renouvellement et l’absence de facturation avant toute opération. Stopper si une carte ou une option payante devient nécessaire.

| Service | Repère utile et conséquence |
| --- | --- |
| [Render Free](https://render.com/docs/free) | 750 heures par espace et par mois. Mise en veille après 15 minutes sans trafic entrant. Prévoir un démarrage à froid et ne pas multiplier les serveurs. |
| [Vercel Hobby](https://vercel.com/docs/plans/hobby) | Usage personnel non commercial. Surveiller les transferts, dont 100 Go de Fast Data Transfer et 10 Go de Fast Origin Transfer. Contrôler séparément les comptes hébergeant DEV et PP. |
| [Supabase Free](https://supabase.com/docs/guides/platform/billing-on-supabase) | 500 Mo de base par projet, 1 Go de stockage et 5 Go de trafic sortant selon le périmètre de l’offre. Vérifier la limite de deux projets gratuits actifs et la répartition des propriétaires. Trois projets visibles ne prouvent pas trois places sur un seul compte. |
| [GitHub Actions](https://docs.github.com/en/billing/concepts/product-billing/github-actions) et [GHCR](https://docs.github.com/en/billing/concepts/product-billing/github-packages) | Runners standard des dépôts publics gratuits. Stockage et transfert des images de conteneur actuellement gratuits. Revérifier avant un changement de visibilité ou de rétention. |
| [Grafana Cloud Free](https://grafana.com/pricing/) | 10 000 séries actives par mois et 14 jours de rétention des métriques. Conserver des preuves datées et anonymisées pour la soutenance. |
| [Resend](https://resend.com/docs/knowledge-base/account-quotas-and-limits) | 100 envois par jour et 3 000 par mois en gratuit. Réserver les essais aux adresses contrôlées et vérifier les limites du domaine. |
| [Azure for Students](https://azure.microsoft.com/en-us/free/students/) | Crédit de 100 dollars sous conditions d’éligibilité, sans carte. Vérifier solde et échéance avant tout réveil. Contrôler aussi les ressources qui restent allouées. |

Le suivi du projet prévoit une analyse à 70 % du quota puis une alerte renforcée à 90 %. Pour un crédit restant, surveiller 30 % puis 10 %. Aucune nouvelle ressource, aucune dépense et aucun changement de formule pendant ces travaux.

## Cahier de recette et preuves

### Résultats reproductibles

| Révision examinée | Vérifications réussies | Limite |
| --- | --- | --- |
| [Back #273](https://github.com/SabSab93/epolia-back/actions/runs/52266538489) · [après fusion](https://github.com/SabSab93/epolia-back/actions/runs/52267482410) | 816 tests Jest en première passe, 207 en intégration sur PostgreSQL temporaire. Signature, droits, concurrence, conflit, absence de correspondance, refus, reprises et réponses du fournisseur simulées. | Aucun courrier réel. Un premier essai sur base réutilisée a produit un conflit de données. Le scénario a été rejoué sur une base neuve. |
| [Admin #76](https://github.com/SabSab93/epolia/actions/runs/52266911850) · [après fusion](https://github.com/SabSab93/epolia/actions/runs/52267561405) | 111 tests de l’interface, deux séries serveur de 27 et 10 tests, 7 tests de livraison. Types, lint, compilation, Storybook et répétition à deux serveurs. | Tests d’interface sous DOM simulé. Avertissement de taille à la construction de Storybook. |
| [Back #274](https://github.com/SabSab93/epolia-back/actions/runs/52269572359) · [après fusion](https://github.com/SabSab93/epolia-back/actions/runs/52270157282) | Génération Prisma, types, lint, build, 823 tests Jest en première passe, 207 en intégration, 84 contrôles Node. CI qualité, PostgreSQL et ClamAV Docker. | Les séries peuvent se recouper. La CI n’exerce aucun droit Render. |
| [Front #262](https://github.com/SabSab93/epolia-front/actions/runs/52269644256) · [après fusion](https://github.com/SabSab93/epolia-front/actions/runs/52270330079) | 874 tests avant le lot, 878 après. Types, lint, constructions DEV et PP, simulation du tag DEV, Storybook en CI. Perte du droit CORS entre Plan et Apply couverte. | Le contrôle public PP échoue effectivement. Aucune publication déclenchée pour le contourner. |

### Répéter localement sans envoyer de courrier

Utiliser des copies propres des versions fusionnées du Back et d’Admin, côte à côte, avec Node 24.21 pour la répétition et PostgreSQL 14. Garder les fichiers de configuration hébergée hors de ces copies. Préparer les dépendances comme indiqué dans le [guide des deux serveurs](https://github.com/SabSab93/epolia/blob/main/docs/bascule-comptes-admin.md). Depuis la racine Admin, exécuter le scénario isolé.

```bash
(cd ../epolia-back && npm run build) && bash server/tests/cutover/run.sh
```

Le scénario a été rejoué après fusion sur les arbres Back `906d02f` et Admin `03901a1`. Le test démarre deux bases temporaires, crée des comptes fictifs, utilise la double authentification, dépose deux propositions par HTTP et vérifie l’accès autorisé et interdit. L’une est approuvée après ajout de la correspondance, l’autre refusée. Le fournisseur désactivé maintient les courriers en attente. Le test vérifie l’auteur, la reprise et la conservation des décisions après redémarrage. Les tests isolés simulent aussi une acceptation, une erreur du fournisseur et les tentatives concurrentes. Aucune entrée réelle du catalogue n’a changé.

Pour reproduire les contrôles complémentaires, utiliser des répertoires propres avec les dépendances prévues par chaque dépôt. Les deux commandes de simulation PP illustrent la compatibilité des clients, y compris le scénario Admin historique.

```bash
# Depuis le Back
node scripts/simulate-pp-check.mjs Front 0.2.0
node scripts/simulate-pp-check.mjs Admin 0.2.0
node --test monitoring/*.test.mjs
bash tests/integration/rehearse-restore.sh
```

### Conditions avant une recette hébergée

1. **Responsable Render et Front DEV.** Relever les versions, le mode de publication, la cible de chaque connexion Prisma, les certificats, les rôles et les CGU. Confirmer les raccordements GitHub Actions et les IP sortantes pour Azure. Vérifier les accès au stockage. Soumettre séparément l’ajout de l’origine exacte PP à la liste CORS existante.
2. **Responsable de recette.** Vérifier les sauvegardes et la possibilité de restauration. Valider séparément chaque migration, changement de paramètre, déploiement, écriture et envoi. Aucun partage de clés via GitHub. Vérifier le fournisseur et désigner une boîte de test déjà vérifiée.
3. **Équipe technique.** Contrôler la compatibilité des révisions Back et Admin, la cible `DEPLOY_ENV` et la paire de clés. La clé publique sert également aux dossiers. Traiter la [bascule des dossiers](https://github.com/SabSab93/epolia-back/blob/main/STUDENT_VERIFICATION_DEPLOYMENT.md#avant-toute-bascule-dev) et la désactivation de la liste historique avant d’activer l’accès signé. Ne pas interrompre les dossiers pour activer les prestations.
4. **Après les accords correspondants.** Préparer une migration versionnée à partir du SQL testé, vérifier ses droits sur une copie factice et contrôler l’état après application autorisée. Lors de la promotion, retirer en même temps l’application manuelle du même SQL dans `tests/integration/check-migration-startup.cjs` côté Back et `server/tests/cutover/run.sh` côté Admin pour éviter une double création. Garder la modération désactivée tant que ces prérequis manquent. Activer ensuite le seul indicateur des propositions en DEV après accord. Une réponse 503 pendant cette attente protège les données. En cas d’incident, suspendre la modération sans rétablir les accès publics ni effacer les traces.

### Parcours à réaliser avec les autorisations nécessaires

| Essai | Action et résultat attendu | Preuve à retenir en privé |
| --- | --- | --- |
| Compte et CGU | Vérifier une inscription fictive, la réception du code sur la boîte contrôlée et la connexion. Distinguer ce courrier de ceux de décision. | Version des conditions, heure de réception et résultat sans code. |
| Dépôt et doublon | Depuis un domaine, proposer deux noms fictifs absents du catalogue. Retenter le premier avec une variation de casse ou d’espaces. Une seule demande équivalente doit exister. | Domaine, statut HTTP, nombre de lignes attendues. |
| Confidentialité | Vérifier l’absence de la file sans droit, puis l’accès avec le droit Prestations. Retirer le droit uniquement dans un environnement autorisé et vérifier la purge. | Résultat par profil, sans nom ni adresse. |
| Acceptation | Vérifier qu’un mauvais domaine et une mauvaise correspondance sont refusés. Faire ajouter la bonne entrée au catalogue de test avec autorisation. Approuver, vérifier le rattachement et ouvrir le premier e-mail. | Version du catalogue, statut, heures de remise et de réception. |
| Refus | Contrôler le rejet du motif vide. Saisir un motif fictif, refuser la deuxième demande et comparer exactement le motif dans le second e-mail. | Résultat et heure, capture anonymisée si nécessaire. |
| Reprise et concurrence | Simuler d’abord une panne localement. Vérifier qu’une relance conserve l’auteur et la date. Deux opérateurs prenant des décisions opposées ne doivent obtenir qu’un résultat durable. | Décision finale, nombre de traces et de courriers, absence de doublon. Toute relance réelle peut envoyer un courrier. |
| Reconnexion et accessibilité | Actualiser, se déconnecter, se reconnecter. Vérifier les files, le message d’erreur, la navigation clavier, le focus et le rendu sur écran étroit. | État attendu après chaque étape et éventuelles anomalies. |
| DEV puis PP | Accéder aux deux versions autorisées. Vérifier les requêtes réelles dans le navigateur, retrouver le même objet fictif avec un compte habilité et comparer l’image Back avant et après. | Révisions des trois applications, résultat CORS, repère fictif, stabilité de l’image et de la base. |

**Conclusion pour la soutenance.** Montrer d’abord le trajet d’une proposition et la séparation des comptes. Présenter ensuite le cas observable où un HTTP 200 ne suffit pas à autoriser la PP. Terminer par le registre des preuves et des décisions en attente. Conserver les tickets ouverts jusqu’à la validation fonctionnelle. Les essais hébergés restent rattachés à leurs tickets d’origine, y compris si leur calendrier chevauche le sprint 7.
