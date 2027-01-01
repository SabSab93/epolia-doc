---
title: Installer le Front
description: Reliez l’application à votre serveur local et ouvrez Epolia dans le navigateur.
---

# Installer le Front

Gardez le terminal du [Back](../backend/installation.md) ouvert. Dans un deuxième terminal, utilisez Git, npm et Node.js 22.22.2 pour cette installation.

## Première installation dans le navigateur

### 1. Récupérez l’application

```bash
git clone https://github.com/SabSab93/epolia-front.git
cd epolia-front
npm ci
cp -n .env.example .env
```

### 2. Choisissez votre serveur local

Le [fichier d’exemple](https://github.com/SabSab93/epolia-front/blob/main/.env.example) pointe vers Render. Si vous gardez ce réglage, vos essais peuvent modifier les données partagées de l’équipe.

Dans `.env`, commentez la ligne contenant `onrender.com`. Gardez uniquement cette adresse active pour `VITE_API_URL`.

```dotenv
VITE_API_URL=http://localhost:3000
```

### 3. Ouvrez Epolia

```bash
npm run dev
```

Ouvrez [l’application](http://localhost:5173) à l’adresse indiquée par Vite. Si vous changez de serveur par la suite, relancez Vite et reconnectez-vous.

<details>
<summary>L’application s’ouvre mais les données ne s’affichent pas</summary>

Vérifiez que le Back fonctionne toujours. Si Vite a choisi un autre port, ajoutez l’adresse complète du Front à `CORS_ORIGIN` dans le fichier `.env` du Back, puis redémarrez le Back.

Les variables qui commencent par `VITE_` sont visibles dans le navigateur. Gardez les mots de passe et les clés privées côté serveur.

</details>

## Build, tests et Storybook

| Commande | Usage |
| --- | --- |
| `npm run typecheck` | Vérifier les types TypeScript et Vue |
| `npm run lint` | Vérifier les conventions et les règles ESLint |
| `npm test` | Lancer les tests Vitest |
| `npm run storybook` | Ouvrir les exemples de composants sur [localhost:6006](http://localhost:6006) |
| `VITE_API_URL=http://localhost:3000 npm run build` | Vérifier les types et produire le build web dans `dist/` |

Hors CI et Vercel, un build sans cible explicite exige une URL locale. Les [builds DEV et PP](../ci-cd/livrer-front.md) utilisent l’API de test. Consultez la [configuration Vite](https://github.com/SabSab93/epolia-front/blob/main/vite.config.ts).

`npm run build-storybook` compile les exemples statiques. [Toutes les commandes du Front](https://github.com/SabSab93/epolia-front/blob/main/package.json)

## Tester sur mobile

Sur un réseau privé de confiance, lancez `npm run dev:lan` pour ouvrir le site depuis un téléphone. Arrêtez le serveur après l’essai.

**Sur le téléphone, `localhost` désigne le téléphone.** Pour utiliser l’API de test en HTTPS, suivez la [procédure de synchronisation DEV](../ci-cd/livrer-front.md#sites-dev-et-pp).

<details>
<summary>Ouvrir le projet mobile avec Capacitor</summary>

Sur votre poste, `VITE_API_URL=http://localhost:3000 npm run cap:sync` compile l’application avec l’adresse locale et copie le contenu de `dist/` dans les projets natifs.

**Android** dispose déjà d’un projet. Ouvrez-le avec `npm run cap:open:android`.

**iOS** nécessite Xcode et CocoaPods sur Mac. Créez la cible une seule fois avec `npx cap add ios`. Après synchronisation, ouvrez le projet avec `npm run cap:open:ios`.

</details>
