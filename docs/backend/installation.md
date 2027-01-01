---
title: Installer le Back
description: Préparez une base de données locale et lancez le serveur d’Epolia.
---

# Installer le Back

Le Back utilise une base PostgreSQL locale, indépendante de la base de test partagée par l’équipe.

Préparez Git, Node.js 22.22.2, npm et Docker Desktop. Ouvrez Docker Desktop et attendez que le moteur démarre.

## Première installation

### 1. Récupérez le projet

Si vous avez déjà le dépôt, ouvrez le dossier `epolia-back` et passez directement à `npm ci`.

```bash
git clone https://github.com/SabSab93/epolia-back.git
cd epolia-back
```

Installez les dépendances, puis créez le fichier de configuration. L’option `-n` préserve votre fichier `.env` s’il existe déjà.

```bash
npm ci
cp -n .env.example .env
```

### 2. Préparez la base de données

Ouvrez `.env`. Les adresses `DATABASE_URL` et `DIRECT_URL` doivent toutes les deux contenir **`127.0.0.1:5433`**. Si vous avez également défini ces variables dans votre terminal, vérifiez leurs valeurs avant de continuer.

Docker Compose démarre PostgreSQL. Prisma génère ensuite le client du Back et applique les migrations du dépôt.

```bash
docker compose up -d --wait postgres
npm run prisma:generate
npx prisma migrate deploy
```

<details>
<summary>Base locale existante</summary>

Ces étapes supposent une base locale neuve. Si votre base contient déjà des données, vérifiez son historique avant d’appliquer des migrations. Les scripts de `prisma/staged/` restent en dehors de cette procédure.

Pour créer une migration, utilisez `npm run prisma:migrate` sur une base de développement isolée. Pour charger les premières prestations, suivez le [guide du catalogue](https://github.com/SabSab93/epolia-back/tree/main/prisma/catalog).

</details>

### 3. Lancez le serveur

```bash
npm run dev
```

Ouvrez [la page de contrôle du Back](http://localhost:3000/api/health). Une réponse contenant `ok` indique que le serveur fonctionne. Laissez ce terminal ouvert et [installez le Front](../frontend/installation.md) dans un deuxième terminal.

Pour les démarrages suivants, utilisez l’onglet « Déjà installé » du [guide local](../getting-started/index.md). Si le schéma évolue, vérifiez l’historique des migrations puis régénérez le client Prisma.

## Configuration du serveur

Pour chaque environnement, fournir les valeurs hors de Git. La version d’inscription de test est `cgu-test-v1`. La reporter dans `REGISTRATION_TERMS_VERSION` pour tester l’inscription avec le Front. Laisser les services d’envoi désactivés pendant les essais isolés.

| Paramètres | Utilisation |
| --- | --- |
| `NODE_ENV`, `PORT` | Modes `development`, `test` et `production`. L’API écoute par défaut sur le port 3000. |
| `DATABASE_URL`, `DIRECT_URL`, `DATABASE_SSL_CA` | Séparer exécution et migrations. Sur Supabase, vérifier la connexion applicative avec le certificat de l’autorité. Garder les sessions en UTC et éviter de remplacer la configuration TLS avec `sslmode` dans l’URL. |
| `CORS_ORIGIN` | Séparer les origines web autorisées par des virgules. En production, la liste est obligatoire et le joker est refusé. |
| `JWT_SECRET` | Générer une valeur aléatoire dédiée par environnement et la conserver hors du dépôt. En production, au moins 32 caractères hors espaces de début et de fin sont requis. |
| `PASSWORD_RESET_ORIGIN` | Adresse du Front pour les liens de récupération. Par défaut, `http://localhost:5173` en local. En production, utiliser HTTPS et vérifier que `/nouveau-mot-de-passe` ouvre l’application. |
| `RESEND_API_KEY`, `EMAIL_FROM` | Configurer l’envoi uniquement dans l’environnement prévu. Désactiver le suivi des clics pour les liens de récupération. Ne jamais journaliser ces liens ni le contenu des requêtes. |
| `STUDENT_VERIFICATION_REVIEWER_IDS` | Accès historique aux dossiers. La liste doit rester vide avec la clé de vérification des appels signés. Consulter le [guide de bascule](https://github.com/SabSab93/epolia-back/blob/main/STUDENT_VERIFICATION_DEPLOYMENT.md). |

Pour les environnements hébergés, consultez le [guide du Back](../ci-cd/livrer-back.md).

## Commandes

Avant une pull request, utilisez une base de test dédiée dans `CATALOG_TEST_DATABASE_URL` pour les tests PostgreSQL.

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

`npm run start` lance la version compilée dans `dist/`. `npm run prisma:studio` ouvre une interface pour consulter les données de la base configurée.

[Toutes les commandes du Back](https://github.com/SabSab93/epolia-back/blob/main/package.json)
