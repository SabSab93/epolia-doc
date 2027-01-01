---
title: Les technologies d’Epolia
sidebar_label: Schémas et technologies
hide_table_of_contents: true
description: Architecture web et mobile, traitement des justificatifs, outils de l’équipe et versions utilisées dans chaque dépôt.
---

import Ecosysteme from '@site/src/components/Ecosysteme';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Les technologies d’Epolia

Chaque logo ouvre la documentation de l’outil ou la source des données.

<Tabs>
<TabItem value="application" label="L’application" default>

<Ecosysteme schema="architecture" titre="Architecture en DEV, échanges entre les applications, contrôle des fichiers et sources de données" />

## Analyse et stockage des justificatifs

En DEV, l’équipe prévoit d’exécuter l’antivirus [ClamAV](https://docs.clamav.net/) dans un conteneur Docker sur une **machine virtuelle Azure**. Le démarrage à la demande limite les frais de calcul entre deux dépôts.

À l’ouverture du formulaire, le Back demande à Azure API Management de démarrer la machine si nécessaire. La passerelle reçoit uniquement la commande de démarrage. **Le justificatif reste sur l’appareil de l’étudiant jusqu’à la confirmation de l’envoi.**

Dans cette configuration, le Back transmet le fichier à ClamAV après confirmation, via une connexion TLS distincte avec authentification mutuelle. Il l’enregistre dans [Supabase Storage](https://supabase.com/docs/guides/storage) uniquement si l’antivirus le déclare sain. Si ClamAV ne répond pas, le dépôt s’interrompt.

<details>
<summary>État des tests en DEV</summary>

Les tests automatisés exécutent ClamAV dans Docker et simulent le démarrage et l’arrêt de la machine Azure.

En DEV, les dépôts sont prévus entre 8 h et 21 h, heure de Paris. Après dix minutes d’inactivité, le relais demande à Azure de libérer les ressources de calcul. Le délai du premier dépôt et la libération effective des ressources restent à vérifier selon le [protocole de test des justificatifs](https://github.com/SabSab93/epolia-back/blob/main/STUDENT_VERIFICATION_DEPLOYMENT.md).

</details>

## Profils, communes et carte

Le Front partage les écrans [Vue](https://vuejs.org/guide/introduction.html) avec le mobile grâce à [Capacitor](https://capacitorjs.com/docs/v7).

[OpenLayers](https://openlayers.org/doc/) affiche la carte de l’annuaire. Le Front demande les tuiles au Back, qui les récupère auprès d’[OpenFreeMap](https://openfreemap.org/quick_start/). La carte situe les profils au centre de leur commune.

<details>
<summary>Sources géographiques et formations</summary>

Le Front télécharge la liste des communes depuis l’[API Découpage administratif](https://geo.api.gouv.fr/decoupage-administratif/communes), puis filtre les résultats sur l’appareil. Le Back utilise un [référentiel des centres de communes](https://github.com/SabSab93/epolia-back/blob/main/scripts/refresh-french-cities.mjs) issu de la même API.

Pour les adresses des établissements, le Front interroge le [service de géocodage de la Géoplateforme](https://cartes.gouv.fr/aide/fr/guides-utilisateur/utiliser-les-services-de-la-geoplateforme/geocodage/) et limite les résultats à Grenoble-Alpes Métropole.

La [carte](https://github.com/SabSab93/epolia-front/blob/main/src/domains/profile/composables/useDirectoryMap.ts) charge les [tuiles via le Back](https://github.com/SabSab93/epolia-back/blob/main/src/modules/students/directory/map-tiles.routes.ts). Crédits cartographiques [OpenMapTiles](https://openmaptiles.org/) et [OpenStreetMap](https://www.openstreetmap.org/copyright).

L’Onisep fournit deux exports distincts. Le Front conserve un [index local des intitulés](../frontend/organisation.md#intitulés-de-formation-en-saisie-manuelle) pour la saisie manuelle. Le Back importe les établissements et les formations du territoire dans son [annuaire](https://github.com/SabSab93/epolia-back/blob/main/prisma/catalog/education-directory.md).

</details>

## Comptes et courriels

Le Back émet un jeton de session JWT. Le Front le conserve dans `sessionStorage` pour la durée de l’onglet ou dans le [stockage sécurisé de l’appareil](https://github.com/SabSab93/epolia-front/blob/main/src/domains/auth/stores/sessionStorage.ts) avec Capacitor.

[Resend](https://github.com/SabSab93/epolia-back/blob/main/src/modules/auth/email/email.ts) envoie les codes de vérification, les liens de récupération de compte et les notifications liées aux justificatifs et aux propositions de prestations.

## Administration et suivi du projet

Le tableau de bord suit les sprints et les fusions avec l’[API GraphQL de GitHub](https://github.com/SabSab93/epolia/blob/main/server/src/modules/project/project.ts). L’[API REST](https://github.com/SabSab93/epolia/blob/main/server/src/modules/project/production.ts) fournit l’historique des mises en production de l’Admin.

<details>
<summary>Statistiques de la campagne Instagram</summary>

Le serveur Admin peut lire le nombre de sessions attribuées à la campagne dans [Google Analytics 4](https://github.com/SabSab93/epolia/blob/main/server/src/modules/marketing/instagram.ts). Cette intégration reste facultative. Le lien de campagne seul ne déclenche aucune collecte. La [procédure de suivi](https://github.com/SabSab93/epolia/blob/main/docs/pilotage.md) prévoit de valider le consentement, la propriété GA4 et les accès en lecture.

</details>

</TabItem>
<TabItem value="equipe" label="Les outils de l’équipe">

<Ecosysteme schema="outils" titre="Outils de conception, de développement web et mobile, de documentation, de test et de déploiement" />

## Conception et développement

L’équipe prépare les parcours dans Miro et les maquettes dans Figma. Les [annexes de conception](./sources.md) sont sur Google Drive. L’équipe échange sur Teams, suit le développement dans GitHub Projects et utilise YouTrack pour les sujets communs à plusieurs métiers.

Les quatre dépôts utilisent Git et npm. Storybook présente les composants du Front et de l’Admin. [Swagger UI](../api/index.md) permet de consulter les routes de l’API.

## Qualité du code et tests

TypeScript vérifie les types, ESLint analyse le code et Prettier harmonise sa présentation. Les tests des deux interfaces Vue utilisent Vitest, Vue Test Utils et jsdom. Pour les API, Supertest accompagne Jest côté Back et `node:test` côté Admin.

<details>
<summary>Contrôles locaux et intégration continue</summary>

Sur le Front, Husky lance `lint-staged` avant un commit. Sur le Back, Husky lance Commitlint et le contrôle du nom de branche. Ces deux vérifications du Back émettent des avertissements.

GitHub Actions teste les migrations du [Back](https://github.com/SabSab93/epolia-back/blob/main/.github/workflows/ci.yml) et le [serveur Admin](https://github.com/SabSab93/epolia/blob/main/.github/workflows/ci.yml) sur PostgreSQL 14. La base du Back en local utilise PostgreSQL 16.

</details>

## Supervision et alertes

Le [workflow de supervision](https://github.com/SabSab93/epolia-back/blob/main/.github/workflows/monitoring.yml) relève le trafic du Front en préproduction et des deux sites Admin toutes les cinq minutes. Il relève aussi l’état des livraisons toutes les six heures.

Grafana Cloud affiche les mesures au format Prometheus. Les [relevés de consommation](https://github.com/SabSab93/epolia-back/blob/main/monitoring/README.md) des hébergeurs restent manuels. Les compteurs de l’API sont désactivés par défaut.

En cas d’incident, Grafana doit envoyer une alerte dans le canal privé de supervision sur Teams, puis signaler le retour à la normale. La [vérification de ces deux notifications](../ci-cd/tests.md#justificatifs-et-supervision) reste à faire.

</TabItem>
</Tabs>

## Prérequis et versions par dépôt

Les versions indiquées correspondent à celles des dépôts au 28 décembre 2026.

<Tabs>
<TabItem value="front" label="Front">

Pour travailler sur le [Front](../frontend/installation.md) et le Back avec la même version, utilisez **Node.js 22.22.2** et npm.

Le [dépôt du Front](https://github.com/SabSab93/epolia-front/blob/main/package-lock.json) utilise Vue 3.5.43, TypeScript 5.9.3 et Vite 7.3.6. [Vue Router](https://router.vuejs.org/guide/) 4.6.4 gère la navigation et Pinia 3.0.4 partage les données entre les écrans. Les composants utilisent Reka UI 2.11.0, Tailwind CSS 4.3.3 et les icônes Material Symbols.

OpenLayers 10.11.0 affiche les cartes. Capacitor 7.6.9 assure l’intégration mobile avec le module de stockage sécurisé 7.1.3.

<details>
<summary>Projets Android et iOS</summary>

Le [projet Android](https://github.com/SabSab93/epolia-front/tree/main/android) s’ouvre dans Android Studio. Il utilise [Gradle 8.11.1](https://github.com/SabSab93/epolia-front/blob/main/android/gradle/wrapper/gradle-wrapper.properties) et cible le [SDK Android 35](https://github.com/SabSab93/epolia-front/blob/main/android/variables.gradle).

Le paquet Capacitor pour iOS est installé avec les dépendances. Le [projet iOS](../frontend/installation.md#tester-sur-mobile) reste à créer sur Mac avec Xcode et CocoaPods.

</details>

</TabItem>
<TabItem value="back" label="Back">

Le [Back](../backend/installation.md) utilise **Node.js 22.22.2**. En local, [Docker Compose](https://github.com/SabSab93/epolia-back/blob/main/docker-compose.yml) démarre PostgreSQL 16. L’API se lance séparément avec `npm run dev`.

L’API utilise [Express 5.3.0 et Prisma 7.10.1](https://github.com/SabSab93/epolia-back/blob/main/package-lock.json). Le [serveur](https://github.com/SabSab93/epolia-back/blob/main/src/app.ts) s’appuie sur Helmet pour les en-têtes HTTP, CORS pour les origines autorisées et `express-rate-limit` pour limiter la fréquence des requêtes. Le profil Docker `antivirus` utilise ClamAV 1.4.7.

<details>
<summary>Versions de TypeScript en développement et à la compilation</summary>

En développement, `ts-node` utilise le paquet `@typescript/typescript6`, verrouillé en 6.0.2. Son compilateur affiche 6.0.3 avec `npx ts-node -vv`.

Pour vérifier les types et compiler l’API, les [scripts du Back](https://github.com/SabSab93/epolia-back/blob/main/package.json) appellent TypeScript 7.0.2 sous le nom `typescript-native`. Utilisez `npm run typecheck` et `npm run build` pour reproduire les contrôles du projet.

</details>

</TabItem>
<TabItem value="admin" label="Admin">

Pour [lancer l’Admin](./admin.md), utilisez Docker Desktop et **Node.js 24.15 ou une version plus récente de la série 24**. En local, [Docker Compose](https://github.com/SabSab93/epolia/blob/main/compose.yaml) lance le tableau de bord et le serveur dans deux conteneurs distincts, construits à partir du même [Dockerfile](https://github.com/SabSab93/epolia/blob/main/Dockerfile.dev).

Le [tableau de bord](https://github.com/SabSab93/epolia/blob/main/dashboard/package-lock.json) utilise Vue 3.5.43, Vue Router 4.6.4, Vite 7.3.6 et Tailwind CSS 4.3.3. Le [serveur](https://github.com/SabSab93/epolia/blob/main/server/package-lock.json) utilise Express 5.3.0, Prisma 7.10.1, Helmet et `express-rate-limit`. Les deux utilisent TypeScript 5.9.3.

À l’activation d’un compte, `qrcode.vue` affiche le code QR. Le [serveur Admin](./admin.md) vérifie ensuite les [codes temporaires TOTP](https://github.com/SabSab93/epolia/blob/main/server/src/modules/auth/factor.ts) avec OTPAuth.

</TabItem>
<TabItem value="doc" label="Doc">

La [documentation](../conventions/index.md#modifier-la-documentation) nécessite **Node.js 20 ou une version supérieure** et npm. [Docusaurus 3.10.2](https://github.com/SabSab93/epolia-doc/blob/main/package-lock.json) génère le site statique avec React 19.3.0 et TypeScript 6.0.3.

MDX permet d’intégrer les onglets et les schémas aux pages Markdown. Prism colore les exemples de code. [Publication prévue sur Vercel](../conventions/index.md#publication-sur-vercel).

</TabItem>
</Tabs>

[Voir les environnements](../ci-cd/index.md) · [Suivre la livraison d’une image Docker](../ci-cd/livrer-back.md#tags-et-image-docker-du-back)

<details>
<summary>Évolution de l’architecture depuis la première maquette</summary>

Au printemps 2026, nous avons testé les parcours avec une maquette React et Vite. Le [premier schéma technique](/img/schemas/stack-jalon-1.png) présente la piste React Native et Expo envisagée pour le mobile. [Consulter l’annexe d’origine](https://drive.google.com/file/d/10gcuD7ErZ6S07wd77QWOtvOjNqgSXKkQ/view).

En août, nous avons retenu Express et TypeScript pour rendre le traitement des requêtes plus facile à suivre. [La décision d’architecture](https://github.com/SabSab93/epolia-back/blob/14266ba/docs/adr/ADR-001-express-api-gateway.md) explique le passage de NestJS à Express.

En octobre, nous avons choisi de réutiliser les écrans Vue sur mobile avec Capacitor. À la même période, nous avons installé Docusaurus pour rassembler les guides de l’équipe. Le [schéma de novembre](/img/schemas/stack-epolia-2026-11.png) conserve une trace de cette étape.

</details>
