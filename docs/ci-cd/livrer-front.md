---
title: Compiler et livrer le Front
---

# Compiler et livrer le Front

Les [commandes de création et de publication des tags](https://github.com/SabSab93/epolia/blob/main/DEPLOIEMENTS.md) sont regroupées par application. Vérifier la révision et la cible avant tout envoi. Depuis la racine du Front, vérifier la version et les cibles de compilation avant de choisir un tag.

## Sites DEV et PP

Les deux sites partagent l’API de test. Pour reproduire les compilations de la CI
ou préparer une livraison Front depuis un même commit, exécuter après `npm ci`
et `npm run typecheck` les commandes suivantes dans un sous-shell.

```sh
(
  export VITE_API_URL=https://epolia-api-dev.onrender.com
  export VITE_REGISTRATION_TERMS_VERSION=cgu-test-v1
  EPOLIA_WEB_TARGET=dev npm exec -- vite build --outDir dist/dev
  EPOLIA_WEB_TARGET=pp npm exec -- vite build --outDir dist/pp
)
```

Sur un téléphone, `localhost` désigne le téléphone. Pour synchroniser Capacitor
avec l’API de test dans le répertoire habituel `dist`, utiliser la commande suivante.

```sh
EPOLIA_WEB_TARGET=dev VITE_API_URL=https://epolia-api-dev.onrender.com \
  VITE_REGISTRATION_TERMS_VERSION=cgu-test-v1 npm run cap:sync
```

Pour un build de livraison, GitHub Actions doit fournir `EPOLIA_WEB_TARGET`. Sur Vercel, le contrôle lit
[`VERCEL_PROJECT_PRODUCTION_URL`](https://vercel.com/docs/environment-variables/system-environment-variables)
pour distinguer `epolia-dev.vercel.app` (DEV) de `epolia-pp.vercel.app` (PP).
Les deux projets peuvent porter la mention « Production » chez Vercel.
Une adresse de projet absente, inconnue ou contraire à la cible explicite bloque
la compilation. La publication du Front en PROD reste désactivée.

Pour DEV et PP, Vite exige l’URL exacte de l’API de test et la version des
[CGU du formulaire](https://github.com/SabSab93/epolia-front/blob/main/src/domains/auth/content/cgu-test-v1.json), quel que soit le mode. Cette version doit aussi correspondre à `REGISTRATION_TERMS_VERSION` côté
API. La compilation ne lit aucun réglage du serveur. Utiliser des données fictives
pour l’inscription. Les variables `VITE_*` sont publiques, ne jamais y mettre de secret.

La ligne `[web]` du journal donne la version du `package.json`, le commit
(`VERCEL_GIT_COMMIT_SHA` ou `GITHUB_SHA`, sinon `unavailable`), la cible et l’API.
La CI compile les sites sans déployer, publier dans les stores ni activer GA4.

## Vérification après mise en ligne

Ouvrir directement `/` sur chacun des deux sites et recharger la page. Pour la
PP, passer d’abord la protection Vercel. Dans l’onglet Réseau, vérifier que
`GET /api/student-profiles` répond en HTTP 200 sur l’API de test et que
`Access-Control-Allow-Origin` correspond à l’origine du site consulté. Vérifier
que la liste ou son état vide s’affiche et qu’aucune requête GA4 ne part.

## Livrer le Front par tag

Sur une PR qui modifie la livraison, ouvrir **Quality Check → Simulate a DEV tag through Plan and Apply**. GitHub utilise le site DEV compilé, un tag temporaire et des réponses d’API fictives. L’image et les fichiers Vercel restent sur le runner.

Le workflow **Deployment** publie uniquement les tags de préproduction sur [epolia-pp](https://epolia-pp.vercel.app). La DEV et la PROD restent simulées. Les retours arrière passent par le workflow séparé **Rollback**. Les déploiements existants liés à `main` restent indépendants. Aucun tag du Back ou de l’Admin n’est nécessaire.

| Action                       | Exemple                              | Déclenchement                                       |
| ---------------------------- | ------------------------------------ | --------------------------------------------------- |
| Simuler une livraison en DEV | `dev-222-rc0`                        | Automatique à la création du tag                    |
| Déployer la PP protégée      | `pp-v0.1.0-rc0`                      | Automatique à la création du tag                    |
| Simuler la PROD              | `v0.1.0`                             | Automatique jusqu’au plan, confirmation avant Apply |
| Restaurer la PP              | De `pp-v0.1.0-rc1` à `pp-v0.1.0-rc0` | Manuel dans **Rollback**, depuis `main`             |

Pour la DEV, la PP et la PROD, le tag peut viser un commit de `main`, de `release/...` ou de toute autre branche. Pousser uniquement le tag suffit. Le workflow teste ce commit même si la branche avance. Les scripts de contrôle proviennent de `main`.

Pour tester une même modification en DEV et en PP, pointer les deux tags vers le même commit. Un nouvel essai peut utiliser `rc1`, puis `rc2`. La PP reste facultative avant la PROD.

La même exécution vérifie le tag puis enchaîne **Tests / quality**, **Build Docker**, **Execute Plan** et **Execute Apply**. Seule la PROD attend un accord après le plan.

En DEV et en PP, **Build Docker** conserve le site compilé pendant un jour dans GitHub Actions. L’image Docker reste sur le runner. **Execute Plan** indique le projet et l’identifiant du site compilé. **Execute Apply** contrôle à nouveau le plan et l’API, puis vérifie la version dans `index.html` et prépare les fichiers Vercel.

En DEV, la simulation s’arrête aux fichiers prêts pour `epolia-dev`, sans connexion à Vercel. Seule la PP publie le site. L’option `--prod` désigne l’adresse stable du projet isolé `epolia-pp`, protégé par connexion Vercel.

L’environnement GitHub `pp` est réservé aux tags `pp-v*`. Il contient les variables `VERCEL_ORG_ID` et `VERCEL_PROJECT_ID`. La règle OIDC Vercel `epolia-front-pp` autorise la commande de déploiement sur ce seul projet pour le workflow **Deployment** du dépôt Front, lors de la création d’un tag dans l’environnement `pp`. L’ancien nom `Web release` reste autorisé pour les relances des tags existants. Aucun jeton permanent à stocker.

Le contrôle de l’API inclut un prévol `OPTIONS` sur la route des propositions. Il exige l’origine exacte, la méthode `POST` et les en-têtes `Authorization` et `Content-Type`. Il ne transmet ni identifiant ni formulaire.

En cas de refus CORS pour la PP, conserver toutes les origines existantes et autoriser `https://epolia-pp.vercel.app` dans `CORS_ORIGIN` sur l’API DEV avant de relancer tous les jobs du même tag. Vérifier ensuite la disponibilité du site après connexion à Vercel, la navigation directe sur une fiche et le tag associé au déploiement.

DEV et PP vérifient la santé de l’API, la liste des étudiants et le CORS de leur site. La simulation PROD compile avec une adresse réservée non routable et ne contacte aucune API réelle. Pour vérifier le site compilé, y compris le dépôt des justificatifs, lancer `npm run test -- src/tests/webBuild.spec.ts`. Cette vérification ne publie rien.

Dans **Actions**, ouvrir l’exécution au nom du tag pour voir les étapes et leur résultat. GitHub affiche un seul **Execute Apply** pour la cible du tag. Si le plan échoue, cette étape est ignorée. Après un incident temporaire, utiliser **Re-run jobs** → **Re-run all jobs** sur cette exécution pour recalculer le plan et refaire la confirmation PROD. Le tag et le commit restent identiques. En DEV et en PP, une relance est bloquée si une exécution plus récente a déjà réussi sur le même site. Pour corriger le code, pousser un nouveau tag.

Pour le tag stable, ouvrir **Review deployments** → **prod-simulation** → **Approve and deploy**. La personne qui a poussé le tag peut confirmer. Garder la liste des approbateurs de cet environnement GitHub à jour lors de chaque arrivée ou départ de collaborateurs en écriture. La confirmation ne déclenche aucun déploiement réel.

## Revenir à la version précédente

**En PP, la confirmation bascule réellement le domaine Vercel** si deux livraisons sont vérifiables et que l’API DEV accepte la PP. La base reste intacte.

Dans **Actions → Rollback**, sélectionner le site puis lire **Execute Plan**. Pour DEV ou PP, lancer **Run workflow** deux fois sur `main` avec le même compte et le même site. Laisser la confirmation vide la première fois puis copier le code du plan au second lancement. **Re-run jobs** est refusé pour un rollback.

Pour la PROD simulée, ouvrir **Actions → Rollback** avec ou sans PR. Si vous utilisez le raccourci de la PR de release active, copier d’abord l’identifiant de livraison du commentaire **Rollback**. Dans **Run workflow**, choisir `main` et `prod`, laisser **Confirmation** vide et remplir **Delivery ID** uniquement avec l’identifiant copié depuis la PR. En accès direct, laisser les deux champs vides. Vérifier les versions du plan puis confirmer dans **Review deployments**. Un ancien identifiant est refusé, même si le lien reste visible. Le retour exige deux livraisons vérifiables de la même cible et ne publie rien sur Vercel. Le tag peut viser un commit de toute branche.

Pour tester avec deux versions fictives sans publier sur Vercel, ouvrir [Rollback Test](https://github.com/SabSab93/epolia-front/actions/workflows/rollback-rehearsal.yml), choisir `main`, lire le plan `v0.2.0` → `v0.1.0` et confirmer dans **Review deployments → prod-simulation**.

Pour rejouer les scénarios hors ligne, utiliser `npm run test -- src/tests/webRelease.spec.ts`.
Les tests créent leurs propres tags dans un dépôt temporaire et simulent les réponses HTTP.

## Version de l’application

La version du Front vient de `package.json`, indépendamment du Back et de
l’Admin. Pour `0.1.0`, `dev-222-rc0` identifie une issue et un essai.
`pp-v0.1.0-rc0` et `v0.1.0` exigent la version `0.1.0` dans le commit ciblé.
Le numéro de candidat ne fait pas partie de la version affichée.

Avant une livraison, vérifier les deux entrées de version dans `package-lock.json`
(`version` et `packages[""].version`) et `versionName` dans
`android/app/build.gradle`. La CI compare les fichiers sans les réécrire.
Pour contrôler une branche localement, exécuter
`BASE_COMMIT=origin/main node scripts/app-version.mjs`.

Le [numéro technique Android](https://developer.android.com/studio/publish/versioning)
`versionCode` ne diminue jamais. L’augmenter quand la version change et avant
chaque nouvelle distribution Android, même à version identique. Un build web seul
peut conserver ce numéro. Pour vérifier une distribution, fournir le dernier
numéro distribué, par exemple `LAST_ANDROID_VERSION_CODE=1 node scripts/app-version.mjs`.
Ce contrôle ne consulte aucun store.

Vite intègre la version dans `import.meta.env.APP_VERSION` et dans la balise
`meta[name="application-version"]` du HTML embarqué. La version reste lisible
hors ligne, y compris après un retour à un ancien build. À la création de la
[cible iOS](https://developer.apple.com/library/archive/qa/qa1827/_index.html),
utiliser la version lisible pour `CFBundleShortVersionString` et le numéro
technique de la compilation iOS pour `CFBundleVersion`.
