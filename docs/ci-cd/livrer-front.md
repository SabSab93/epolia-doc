---
title: Livrer le Front
---

# Livrer le Front

## Version de l’application

Comparez la version du `package.json` aux champs `version` et `packages[""].version` du `package-lock.json`. Sur Android, `versionName` dans `android/app/build.gradle` doit indiquer la même version.

Depuis la racine du Front, lancez le contrôle par rapport à `main`.

```bash
npm ci
npm run typecheck
BASE_COMMIT=origin/main node scripts/app-version.mjs
```

<details>
<summary>Numérotation des versions mobiles</summary>

Le `versionCode` Android doit augmenter à chaque changement de version et avant chaque distribution, même à version identique. Pour un essai web seul, il peut rester inchangé si la version ne change pas.

Remplacez `1` par le dernier numéro distribué dans `LAST_ANDROID_VERSION_CODE=1 node scripts/app-version.mjs`. Cette commande ne consulte pas le store.

Pour la future cible iOS, `CFBundleShortVersionString` indiquera la version et `CFBundleVersion` le numéro de compilation.

</details>

## Sites DEV et PP

Pour comparer les deux sites à partir du même commit, compilez-les dans deux dossiers. Ces commandes ne publient rien.

```sh
(
  export VITE_API_URL=https://epolia-api-dev.onrender.com
  export VITE_REGISTRATION_TERMS_VERSION=cgu-test-v1
  EPOLIA_WEB_TARGET=dev npm exec -- vite build --outDir dist/dev
  EPOLIA_WEB_TARGET=pp npm exec -- vite build --outDir dist/pp
)
```

La version des [conditions d’utilisation](https://github.com/SabSab93/epolia-front/blob/main/src/domains/auth/content/cgu-test-v1.json) doit correspondre à `REGISTRATION_TERMS_VERSION` côté Back. Les valeurs `VITE_` sont publiques.

<details>
<summary>Synchroniser Capacitor avec l’API de test</summary>

Cette commande utilise le dossier `dist/`. Sur un téléphone, `localhost` désigne le téléphone.

```sh
EPOLIA_WEB_TARGET=dev VITE_API_URL=https://epolia-api-dev.onrender.com \
  VITE_REGISTRATION_TERMS_VERSION=cgu-test-v1 npm run cap:sync
```

</details>

## Publication et contrôle

[Choisissez le tag du Front](./tags.md?depot=front). Sur Vercel, la mention « Production » peut désigner le domaine stable du projet de test. Vérifiez le nom du projet, `epolia-dev` ou `epolia-pp`.

Après connexion à la préproduction, rechargez l’annuaire et ouvrez directement une fiche. Dans l’onglet Réseau, vérifiez que `GET /api/student-profiles` répond avec le statut 200 et que l’origine autorisée correspond au site.

<details>
<summary>Le navigateur bloque la préproduction</summary>

Lancez le [contrôle de l’API partagée](./livrer-back.md#vérifier-lapi-commune-à-dev-et-pp). Si l’origine manque, faites valider l’ajout de `https://epolia-pp.vercel.app` à `CORS_ORIGIN` sur le Back DEV en conservant les origines existantes. Relancez le contrôle avant la livraison.

</details>

## Essais sans publication

```bash
npm run test -- src/tests/webBuild.spec.ts
npm run test -- src/tests/webRelease.spec.ts
```

Les essais utilisent des réponses simulées et des tags temporaires. Pour restaurer le site, suivez le [guide du retour arrière](./workflows/rollback.md).
