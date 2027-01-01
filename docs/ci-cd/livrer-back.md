---
title: Livrer le Back
---

# Livrer le Back

Une modification de l’API peut affecter les deux sites de test et l’Admin. Prévenez l’équipe avant de modifier la DEV. Depuis le [dépôt du Back](../backend/installation.md), installez les dépendances avec `npm ci`.

## Vérifier les migrations

La CI teste les migrations sur PostgreSQL 14 avec des données fictives. Au démarrage, le Back hébergé compare l’historique Prisma au schéma attendu avant d’accepter les requêtes. Par défaut, il n’applique aucune migration.

Si le démarrage échoue, vérifiez la base ciblée et l’historique avec `npx prisma migrate status`. **Ne réinitialisez jamais une base partagée.** En cas de divergence, interrompez la livraison.

<details>
<summary>Conditions avant d’automatiser les migrations en DEV</summary>

1. Vérifiez la sauvegarde, la restauration, les droits et le SQL. L’historique doit inclure `20261221160000_password_recovery`. Faites examiner toute base plus ancienne.
2. Confirmez `NODE_ENV=production` pour l’image et `DEPLOY_ENV=dev` pour la cible. Comparez `DEV_DATABASE_TARGET` à la référence Supabase vérifiée indépendamment. La production doit utiliser un autre projet.
3. Vérifiez que `DATABASE_URL` et `DIRECT_URL` désignent la même DEV. Pour les migrations, utilisez le port 5432 en direct ou via le pooler de session. Vérifiez le certificat et les [droits du compte applicatif](https://github.com/SabSab93/epolia-back/blob/main/tests/integration/check-migration-startup.cjs).
4. L’activation de `PRISMA_MIGRATE_ON_START=true` sur Render DEV nécessite un accord préalable. Chaque démarrage peut ensuite déclencher `prisma migrate deploy`, y compris après un déploiement automatique.

Les scripts de `prisma/staged/` demandent une validation distincte.

</details>

## Raccorder l’Admin en DEV

<details>
<summary>Préparer le raccordement des deux serveurs</summary>

Vérifiez la présence des tables de traçabilité dans la base métier DEV avant d’autoriser les décisions depuis l’Admin.

1. Confirmez les révisions servies, les bases, les rôles et les sauvegardes. Vérifiez la restauration sur une copie isolée.
2. Vérifiez la correspondance des clés des serveurs sans les partager. La signature est commune aux dossiers et aux propositions. Suivez le [guide de bascule des dossiers](https://github.com/SabSab93/epolia-back/blob/main/STUDENT_VERIFICATION_DEPLOYMENT.md#avant-toute-bascule-dev) pour maintenir leur accès.
3. Préparez une migration versionnée à partir du [SQL testé](https://github.com/SabSab93/epolia-back/blob/main/prisma/staged/student_suggestion_actions/migration.sql). Contrôlez les droits et retirez l’application manuelle du même SQL des deux tests d’intégration lors de cette migration.
4. Laissez `ADMIN_SUGGESTIONS_ENABLED` désactivé tant que ces contrôles manquent. Après accord, activez la modération en DEV uniquement. En cas d’incident, suspendez-la sans effacer les décisions.

</details>

[Tester la modération](./tests.md#modération-des-prestations)

## Vérifier l’API commune à DEV et PP

Le test consulte la santé de l’API, le catalogue et l’annuaire. Il vérifie aussi les autorisations du navigateur sans envoyer de proposition.

```sh
node_modules/.bin/ts-node tests/smoke/shared-api.ts dev
node_modules/.bin/ts-node tests/smoke/shared-api.ts pp https://epolia-pp.vercel.app
```

Relevez la version du Back avant et après l’essai sur les deux sites. Si elle change, recommencez la comparaison. Une réponse de santé ne suffit pas à identifier la version ni la base utilisées.

## Tags et image Docker du Back

Après les [contrôles de livraison](./cycle.mdx), le [workflow du Back](https://github.com/SabSab93/epolia-back/blob/main/.github/workflows/release-tag.yml) publie ou réutilise une image dans GitHub Container Registry. Conservez sa référence complète avec l’empreinte `sha256` indiquée par GitHub Actions.

Le déploiement par tag reste simulé. Avant toute activation, confirmez comment Render récupère la version et si une fusion sur `main` déclenche encore une mise en ligne. [Choisir le tag du Back](./tags.md).

<details>
<summary>Simuler une livraison sans publier d’image</summary>

Les [données de simulation](https://github.com/SabSab93/epolia-back/blob/main/tests/ci/fixtures/api-deployments.json) représentent les versions, les clients et les migrations. Le plan refuse les changements apportés à des migrations déjà appliquées. Examinez le SQL avant d’ajouter une migration à `reviewedMigrations`.

```sh
npm test -- --runInBand tests/ci
node scripts/simulate-client-release.mjs test DEV 0.2.0
node scripts/simulate-client-release.mjs test PP 0.2.0
node scripts/simulate-client-release.mjs test Admin 0.2.0
node scripts/simulate-client-release.mjs prod Front 0.2.0
```

Le dernier exemple doit échouer. La carte nécessite une fonction absente de l’API de production fictive.

Pour simuler le changement du Back pendant une recette, lancez les commandes suivantes. La préproduction Admin existe uniquement dans cet exercice.

```sh
node scripts/simulate-pp-check.mjs Front 0.2.0
node scripts/simulate-pp-check.mjs Admin 0.2.0
```

</details>

## Répéter un retour arrière ciblé

Vérifiez que les clients et le schéma restent compatibles avec l’ancienne image. Un [retour à la version précédente](./cycle.mdx#retour-à-la-version-précédente) n’annule aucune migration.

<details>
<summary>Exercice local avec des versions fictives</summary>

Lancez `node scripts/simulate-rollback.mjs start` puis remplacez la valeur de `session` par l’identifiant affiché.

```sh
session=remplacer-par-identifiant
node scripts/simulate-rollback.mjs plan "$session" api-test
node scripts/simulate-rollback.mjs plan "$session" front-dev
```

Le premier plan refuse le retour du Back car le Front utilise encore les filtres. Vérifiez le second plan avant d’exécuter sa commande de confirmation. Recalculez ensuite le plan du Back et vérifiez-le séparément.

Pour tester une restauration sur une base temporaire avec PostgreSQL 14 local, lancez `bash tests/integration/rehearse-restore.sh`. Cet essai ne valide pas les sauvegardes de Supabase.

</details>
