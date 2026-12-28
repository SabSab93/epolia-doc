---
title: Vérifier et livrer le Back
---

# Vérifier et livrer le Back

Les [commandes de création et de publication des tags](https://github.com/SabSab93/epolia/blob/main/DEPLOIEMENTS.md) sont regroupées par application. Vérifier la révision et la cible avant tout envoi. Les commandes ci-dessous partent de la racine du Back. Une première installation locale utilise le [guide de démarrage](../backend/installation.md).

## Vérifier les migrations avant de servir l’API

Dans le contrôle PostgreSQL de **Quality Check**, GitHub rejoue les migrations sur PostgreSQL 14 isolé. Le test part aussi d’une ancienne base avec des données fictives. Il vérifie que le serveur refuse de démarrer avant la mise à niveau, que la migration conserve les données et qu’un deuxième démarrage laisse la base intacte.

Sur Render et dans l’image de production, le Back vérifie l’historique Prisma avant d’ouvrir le port HTTP. Par défaut, il lit la base avec `DATABASE_URL` sans lancer de migration. La connexion applicative doit pouvoir lire les colonnes `migration_name`, `checksum`, `finished_at` et `rolled_back_at` de `public._prisma_migrations`, ainsi que les colonnes applicatives vérifiées au démarrage. Le [test des droits](https://github.com/SabSab93/epolia-back/blob/main/tests/integration/dev-migrations.sh) montre les droits minimaux du contrôle.

**Activation ultérieure sur Render DEV uniquement**

1. Vérifier la sauvegarde, le SQL et les droits des nouvelles tables, notamment les accès Supabase. L’historique doit déjà inclure `20261221160000_password_recovery`. Une base plus ancienne demande une intervention manuelle.
2. Confirmer `NODE_ENV=production` pour l’image et `DEPLOY_ENV=dev` pour la cible. Renseigner `DEV_DATABASE_TARGET=<référence-projet>/postgres` à partir du projet Supabase vérifié indépendamment. Quand la PROD existera, renseigner aussi `PROD_DATABASE_TARGET` avec un projet distinct.
3. Vérifier que `DATABASE_URL` et `DIRECT_URL` correspondent à cette DEV. Utiliser le port 5432 en direct ou via le pooler de session pour `DIRECT_URL`. Seul le paramètre facultatif `?schema=public` est accepté. Vérifier le certificat `DATABASE_SSL_CA`.
4. Après validation, définir `PRISMA_MIGRATE_ON_START=true` sur ce service. Au prochain démarrage, le Back exécute `prisma migrate deploy` si nécessaire puis relit l’historique via la connexion applicative. Chaque redémarrage du service, y compris après une fusion automatique sur `main`, utilise ce réglage. Les simulations GitHub restent indépendantes.

En cas de blocage, consulter le message de démarrage et vérifier la cible avant tout diagnostic avec `prisma migrate status`. Une migration inachevée, modifiée ou inconnue exige une revue de l’historique. Ne jamais réinitialiser une base partagée. Pour revenir à une image précédente, vérifier d’abord que son historique correspond toujours à la base. Aucun retour arrière SQL automatique.

## Vérifier l’API commune à DEV et PP

Depuis le Back après `npm ci`, lancer le contrôle DEV. Pour la préproduction, utiliser l’origine HTTPS exacte du site approuvé dans `PP_ORIGIN`, sans chemin ni barre oblique finale.

```sh
node_modules/.bin/ts-node tests/smoke/shared-api.ts dev
node_modules/.bin/ts-node tests/smoke/shared-api.ts pp "$PP_ORIGIN"
```

Le contrôle interroge uniquement l’API DEV de [Front #86](https://github.com/SabSab93/epolia-front/issues/86), sans cookie, clé ni redirection. Il vérifie la santé, les réponses CORS, le catalogue et la liste publique des étudiants, même vide. Il envoie aussi un prévol `OPTIONS` sans jeton ni corps sur la route de proposition pour vérifier la méthode `POST` et les en-têtes `Authorization` et `Content-Type`. Aucun formulaire n’est envoyé. Le mode DEV laisse la PP non vérifiée. Le mode PP exige une origine distincte et compare les identifiants des domaines pour les deux origines. L’adresse PP sert uniquement d’en-tête `Origin`.

La [recette partagée](https://github.com/SabSab93/epolia-back/issues/220) reste soumise à trois vérifications complémentaires.

- Depuis chaque site, confirmer dans le navigateur la destination réelle des requêtes. Autoriser les origines exactes du Front. Le navigateur Admin doit passer par le [serveur Admin](https://github.com/SabSab93/epolia/issues/24), qui relaie les appels autorisés vers [l’API métier](https://github.com/SabSab93/epolia-back/issues/229). Aucun accès PostgreSQL depuis un navigateur.
- Vérifier séparément la [cible PostgreSQL DEV](https://github.com/SabSab93/epolia-back/issues/219) côté serveur. Deux catalogues identiques ne prouvent pas l’identité de la base. Pour les essais manuels simultanés, réserver des comptes de test distincts sur cette base persistante. Garder les tests automatisés qui écrivent sur une base isolée.
- Relever côté hébergeur l’[identifiant de l’image](https://github.com/SabSab93/epolia-back/issues/222) avant et après la recette. Une livraison PP ne crée ni serveur ni base, ne redéploie pas l’API et ne lance aucune migration ou remise à zéro. Si l’image change en DEV, recommencer la recette PP. Si une preuve manque, laisser ce point en attente.

## Contrôles sur GitHub

Les pull requests vers `main` et les pushes sur `main` déclenchent les [contrôles de Quality Check](https://github.com/SabSab93/epolia-back/blob/main/.github/workflows/ci.yml) des dépendances, du code, de la compilation et des intégrations PostgreSQL et ClamAV.

## Tags et image Docker du Back

Le [workflow de livraison par tag](https://github.com/SabSab93/epolia-back/blob/main/.github/workflows/release-tag.yml) prépare une image de l’API sans déployer. Le commit marqué doit contenir les workflows de livraison et de contrôle. Les scripts de contrôle et de publication doivent être présents sur `main`.

Le tag peut viser un commit de `main`, de `release/...` ou de toute autre branche. Pousser le tag seul suffit. La CI teste le commit désigné, même si la branche avance.

| Tag du Back | Cible |
| --- | --- |
| `test-photo`, `test-224-rc1` | DEV, test de fonctionnalité |
| `v2.3.4-rc0` | DEV, version candidate |
| `v2.3.4` | PROD simulée, sans candidat préalable obligatoire |

Le Back a deux cibles, DEV et PROD. La cible technique `test` désigne la DEV. Les sites Front DEV et PP appellent cette même API. Prévenir l’équipe sur Teams avant de changer la DEV. La coordination est manuelle.

Après `test-`, choisir un nom en minuscules commençant par une lettre ou un chiffre. Les chiffres, tirets, points et tirets bas sont acceptés dans un tag Git valide de 128 caractères au plus. Le numéro d’issue et le suffixe `-rcN` sont facultatifs. Seule une version stable `vX.Y.Z` ouvre la confirmation de la PROD.

La CI rejoue les contrôles du commit exact, y compris PostgreSQL et ClamAV. Seul le job de publication dispose du droit d’écriture dans GitHub Container Registry (GHCR) via le jeton temporaire GitHub.

Après succès, le job retrouve l’image `sha-<commit>` ou la construit en `linux/amd64` à partir de l’archive Git, sans secret de construction. Il vérifie le dépôt et le commit de l’image, puis associe le nom du tag Git au même manifeste. Une collision ou une erreur de lecture du registre bloque la publication. Relancer le workflow après correction d’un incident de registre.

Le résumé GitHub Actions associe le tag, le commit et la référence immuable `ghcr.io/sabsab93/epolia-back@sha256:…`. Conserver cette référence pour chaque version livrée et vérifier qu’elle reste lisible avec `docker buildx imagetools inspect <référence>` avant tout retour arrière. Le workflow ne supprime aucune version. [GitHub indique que le stockage et le transfert des images sont actuellement gratuits](https://docs.github.com/en/billing/concepts/product-billing/github-packages). Vérifier cette tarification avant toute évolution de la rétention.

## Simuler la livraison de l’API

Sur une PR qui modifie la livraison, ouvrir **Quality Check → Simulate a DEV tag through Plan and Apply**. GitHub construit l’image sur le runner et simule le tag dans un dépôt temporaire. Aucune publication dans GHCR, aucun appel à Render ni à Supabase.

Pousser un seul tag à la fois sur un commit qui contient le workflow. Dans **Deployment**, la même exécution contrôle le tag, lance **Tests / quality**, **Build Docker**, **Execute Plan** et **Execute Apply**. La publication ou réutilisation de l’image dans GHCR est réelle. La livraison reste simulée.

- Un tag de test ou une version candidate lance Apply automatiquement sur la cible DEV.
- Un tag stable prépare le plan PROD sans ressaisie. Examiner les versions, les clients, les migrations, la sauvegarde requise et la version de repli avant de confirmer. Le contrôle relit l’image, le plan et les droits. Aucune sauvegarde ni migration réelle.

Dans **Actions**, ouvrir l’exécution au nom du tag pour voir les étapes et leur résultat. GitHub affiche un seul **Execute Apply** pour la cible du tag. Si le plan échoue, cette étape est ignorée. Après un incident temporaire, utiliser **Re-run jobs** → **Re-run all jobs** sur cette exécution pour recalculer le plan et refaire la confirmation PROD. Le tag et le commit restent identiques. Pour corriger le code, pousser un nouveau tag.

Pour le tag stable, ouvrir **Review deployments** → **prod-simulation** → **Approve and deploy**. La personne qui a poussé le tag peut confirmer. Garder la liste des approbateurs de cet environnement GitHub à jour lors de chaque arrivée ou départ de collaborateurs en écriture. La confirmation ne déclenche aucun déploiement réel.

Les [données de simulation](https://github.com/SabSab93/epolia-back/blob/main/tests/ci/fixtures/api-deployments.json) représentent les versions en service, les clients, le coût et le repli. Aucun accès à Render ou à Supabase. Le plan refuse les données manquantes, un coût non nul et toute modification des migrations déjà appliquées. Pour une nouvelle migration, examiner le SQL et arbitrer tout risque de perte de données avant de renseigner son nom et son identifiant Git dans `reviewedMigrations` sur `main`. Toute modification du fichier invalide cette revue.

En DEV, la simulation vérifie la cible, l’ordre des envois et la compatibilité des clients. Elle simule les migrations approuvées avant la bascule vers l’image identifiée par son digest. Une image déjà en place est vérifiée sans seconde bascule. Les réponses simulées couvrent la version servie, `GET /api/health`, `GET /api/student-profiles` et `GET /api/auth/me` pour un compte fictif. Le résumé conserve la référence précédente et indique l’étape en échec. Le retour arrière reste manuel.

En DEV, **Execute Plan** prépare une demande fictive pour `epolia-api-dev`. Les tests couvrent les deux modes sans contacter Render.

- Pour un service lié à Git, la simulation utilise [l’API Render avec `commitId`](https://api-docs.render.com/reference/create-deploy). **Ne pas utiliser le Deploy Hook avec `ref` pendant la transition.** [Render désactiverait les déploiements automatiques de `main`](https://render.com/docs/deploys#effect-on-automatic-deploys).
- Pour une image Docker préconstruite, la simulation utilise le [Deploy Hook avec `imgURL`](https://render.com/docs/deploy-hooks#deploying-from-an-image-registry) et le digest vérifié.

Une demande en attente ou sans identifiant bloque la simulation avant les migrations. Un démarrage accepté exige encore de vérifier la version et la santé de l’API.

Les tags `test-*` et les versions candidates partagent la file DEV. GitHub bloque une relance si une exécution plus récente y a déjà réussi. Cet historique de simulation ne garantit pas la version réellement servie par Render. Avant activation, confirmer le mode du service avec Mélissa et vérifier les déploiements automatiques de `main`.

## Vérifier une livraison indépendante

Les [versions et fonctions de l’API](https://github.com/SabSab93/epolia-back/blob/main/tests/ci/fixtures/api-deployments.json) sont fictives, y compris celles du serveur Admin simulé. Chaque commande simule une interface seule, sans tag, compilation ni accès réseau. Le résultat indique les versions en service et les références de repli.

```sh
node scripts/simulate-client-release.mjs test DEV 0.2.0
node scripts/simulate-client-release.mjs test PP 0.2.0
node scripts/simulate-client-release.mjs test Admin 0.2.0
node scripts/simulate-client-release.mjs prod Front 0.2.0
```

Le dernier essai doit échouer. La carte (`directory.map`) existe uniquement sur l’API DEV dans cet exemple. Chaque version d’interface déclare ses besoins dans `requirements`. Une version inconnue ou une fonction manquante bloque la simulation.

Pour une évolution commune, **Execute Plan** vérifie que l’API candidate reste compatible avec chaque interface en service et chaque version mobile installée. Une fois la nouvelle API DEV vérifiée, l’option `--after-api` lit le résultat de **Execute Apply** dans le même répertoire temporaire (`RUNNER_TEMP`). Si l’interface échoue, l’ancienne interface et la nouvelle API restent en service. Le retour arrière est manuel.

Rejouer les scénarios avec `npm test -- --runInBand tests/ci/api-deployment-plan.spec.ts`. Avant une livraison réelle, relever les versions servies et les fonctions disponibles sur la cible dans chaque dépôt.

Pour répéter le circuit sans publication, exécuter `npm test -- --runInBand tests/ci`. Les tests créent leurs tags dans des dépôts temporaires isolés.

## Tester une interface PP pendant une mise à jour DEV

Le Front PP garde la version déployée. Dès que le Back DEV change, les nouvelles requêtes PP utilisent la nouvelle API. Aucun tag Back, redéploiement du site ou blocage de la DEV n’est nécessaire.

Choisir uniquement l’interface à tester. Ces exemples simulent sa version PP `0.2.0` à partir d’un inventaire initial en `0.1.0`, avec des [données fictives](https://github.com/SabSab93/epolia-back/blob/main/tests/ci/fixtures/pp-checks.json), sans accès réseau ni écriture en base.

```sh
node scripts/simulate-pp-check.mjs Front 0.2.0
node scripts/simulate-pp-check.mjs Admin 0.2.0
```

Le Front simule la lecture de la liste des étudiants. L’Admin passe par un serveur Admin simulé pour lire la file des justificatifs, avec un autre compte fictif. La version attendue du Back provient de [l’inventaire DEV](https://github.com/SabSab93/epolia-back/blob/main/tests/ci/fixtures/api-deployments.json).

**Test à refaire** concerne uniquement la recette. Si la version attendue manque, si le Back change ou si une vérification échoue, consulter le rapport puis relancer le test sur la version DEV en service. Chaque essai conserve un rapport distinct dans `.cache/pp-checks` ou `RUNNER_TEMP/pp-checks` sur le runner.

Pour la recette réelle, il reste à relever la version, le commit et l’identifiant de l’image auprès de l’hébergeur avant et après le test. La route `/api/health` indique seulement si l’API répond.

## Répéter un retour arrière ciblé

Pour tester avec deux versions fictives, lancer [Rollback Test](https://github.com/SabSab93/epolia-back/actions/workflows/rollback-rehearsal.yml) sur `main`. Vérifier `v0.2.0` → `v0.1.0` dans le plan, puis confirmer dans **Review deployments → prod-simulation**. La répétition utilise le moteur de rollback sans créer de tag ni enregistrer de livraison.

Pour la simulation PROD, ouvrir **Actions → Rollback** avec ou sans PR. Si vous utilisez le raccourci de la PR de release active, copier d’abord l’identifiant de livraison du commentaire **Rollback**. Dans **Run workflow**, choisir `main` et `prod`, laisser **Confirmation** vide et remplir **Delivery ID** uniquement avec l’identifiant copié depuis la PR. En accès direct, laisser les deux champs vides. Vérifier les deux dernières versions validées, les changements et les clients dans **Execute Plan** avant d’approuver dans **Review deployments**. Un ancien identifiant est refusé. Voir le [guide des incidents](https://github.com/SabSab93/epolia/blob/main/DEPLOIEMENTS.md#préparer-le-rollback).

[Back #228](https://github.com/SabSab93/epolia-back/issues/228) simule une erreur 500 après livraison. Les versions, les droits, les images, le schéma et les sondes sont fictifs. Aucun appel réseau. Depuis la racine du Back, lancer `node scripts/simulate-rollback.mjs start` et copier l’identifiant affiché.

```sh
session=remplacer-par-identifiant
node scripts/simulate-rollback.mjs plan "$session" api-test
node scripts/simulate-rollback.mjs plan "$session" front-dev
```

Le premier plan refuse le retour de l’API car le Front DEV utilise encore les filtres. Dans **Execute Plan**, lire le dépôt, la cible, les versions, les empreintes des artefacts, les clients et les fonctions perdues. Pour confirmer **Execute Apply**, exécuter la commande affichée sous le second plan. Refaire le plan de `api-test`, puis confirmer séparément. Tout changement impose de relire un nouveau plan. Les preuves datées par le système de fichiers et l’état simulé restent dans `.cache/rollback/<session>/` ou sous `RUNNER_TEMP`.

- Pour une interface seule, choisir `front-dev`, `front-pp`, `admin-dev` ou `admin-pp`. Aucune API PP séparée. La cible `admin-pp` appartient au scénario fictif. L’Admin réel possède uniquement une DEV et une PROD.
- Après une bascule, vérifier la santé, la liste, le compte et les deux interfaces en DEV et PP. Si l’API change pendant la recette, invalider celle-ci et relancer `node scripts/simulate-rollback.mjs check "$session" api-test` après stabilisation, sans refaire Apply. Un échec après bascule laisse la version à vérifier. Aucun second retour automatique.
- En simulation PROD, procéder dans l’ordre `front-prod`, `admin-prod`, `api-prod`. Une version mobile incompatible exige un build correctif et le maintien de la compatibilité des versions installées.
- En cas de divergence Prisma, arrêter. Ne jamais annuler de migration ni restaurer sur la base en service. Pour tester une restauration séparément avec PostgreSQL 14 local, exécuter `bash tests/integration/rehearse-restore.sh`. Le script crée un serveur temporaire sans réseau, charge les migrations SQL et les données de test, refuse une archive vide, restaure dans une base neuve et vérifie que la source conserve une modification plus récente. Il ne valide ni une sauvegarde Supabase ni les droits de l’hébergeur.

Rejouer les refus, incidents et confirmations avec `npm test -- --runInBand tests/ci/rollback.spec.ts`.
