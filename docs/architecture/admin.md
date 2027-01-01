---
title: Le tableau de bord Admin
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Le tableau de bord Admin

Le [dépôt Admin](https://github.com/SabSab93/epolia) contient le tableau de bord dans `dashboard/` et le serveur dans `server/`. [Fonctions de l’Admin](../fonctionnalites/administration.md).

## Démarrer avec Docker

Ouvrez Docker Desktop. Utilisez Node.js 24.15 ou une version plus récente de la série 24, avec npm.

```bash
git clone https://github.com/SabSab93/epolia.git epolia-admin
cd epolia-admin
cp -n server/.envtemplate server/.env
```

<Tabs>
<TabItem value="complet" label="Lancer l’Admin" default>

À la racine du projet, lancez le serveur et le tableau de bord ensemble.

```bash
npm run dev
```

Docker installe les dépendances. Ouvrez ensuite [l’écran de connexion](http://127.0.0.1:5174/administration/connexion). Le [fichier d’exemple](https://github.com/SabSab93/epolia/blob/main/server/.envtemplate) suffit pour afficher cet écran. Pour vous connecter à un compte, suivez les étapes ci-dessous.

Le serveur écoute sur le port 3001 à l’intérieur de Docker. Vous pouvez [vérifier son état](http://127.0.0.1:5174/api/health) depuis le port 5174. Pour arrêter les deux services, appuyez sur **Ctrl+C**.

</TabItem>
<TabItem value="interface" label="Interface seule">

Pour travailler sur les écrans, arrêtez d’abord la version Docker. Les deux modes utilisent le port 5174.

Depuis le dossier `epolia-admin`, lancez les commandes suivantes.

```bash
cd dashboard
npm ci
npm run dev
```

Ouvrez [le tableau de bord](http://127.0.0.1:5174). Pour vous connecter, il vous faut un serveur Admin actif sur `127.0.0.1:3001`. La variable `EPOLIA_ADMIN_API_URL` permet de choisir un autre port local, à condition de le réserver à l’Admin.

</TabItem>
</Tabs>

## Se connecter à la DEV depuis le poste

**Une modification depuis votre poste peut affecter les essais de l’équipe.** Pour une simple consultation de l’écran de connexion, cette étape est inutile.

1. Demandez les accès à l’équipe par un canal sécurisé. Ouvrez `server/.env` et gardez uniquement le bloc DEV avec `ADMIN_ENV=dev` et `PORT=3001`. Ce fichier doit rester hors de Git.
2. Renseignez `ADMIN_SUPABASE_REF`, `ADMIN_DATABASE_URL` et `ADMIN_FACTOR_KEY` avec les valeurs de la DEV. Utilisez le rôle `admin_runtime`. Laissez `ADMIN_MIGRATION_URL` en commentaire et vérifiez l’adresse de l’API métier.
3. Relancez `npm run dev` à la racine du projet. Connectez-vous avec votre compte Admin DEV et le code à six chiffres.

Les changements dans `src/` sont pris en compte automatiquement. Relancez les services après une modification des dépendances ou de la configuration. Le démarrage ne lance aucune migration.

## Organisation du code

| Emplacement | Rôle |
| --- | --- |
| `dashboard/src/domains/` | Vues, composants et logique de chaque rubrique. Placer l’état du parcours dans les composables du domaine. |
| `dashboard/src/shared/components/` | Composants communs, avec leurs exemples dans `stories/`. |
| `dashboard/src/router/`, `dashboard/src/assets/` | Navigation, styles et thème. |
| `server/src/modules/` | Contrôle de session, permissions et opérations autorisées. |
| `server/prisma/` | Modèle et migrations de la base Admin. |

Dans `dashboard/`, lancez `npm run typecheck`, `npm run lint`, `npm test` et `npm run build`. Pour consulter les composants, ouvrez Storybook avec `npm run storybook`.

Dans `server/`, lancez `npm ci` puis `npm run prisma:generate` avant de vérifier les types, le lint, les tests et la compilation.

## Guides de l’équipe

[Ouvrir la DEV](https://epolia-admin-dev-sabristis-projects.vercel.app/administration/connexion) et [consulter le tableau GitHub](https://github.com/users/SabSab93/projects/7).

[Inviter un membre, contrôler les droits et vérifier les dossiers](https://github.com/SabSab93/epolia/blob/main/docs/bascule-comptes-admin.md).

[Suivre les sprints, les livraisons et les visites Instagram](https://github.com/SabSab93/epolia/blob/main/docs/pilotage.md).

[Conventions des composants et des styles](https://github.com/SabSab93/epolia/blob/main/dashboard/docs/design-system.md).

[Choisir un tag et publier](../ci-cd/tags.md?depot=admin)<br />
[Retour arrière](../ci-cd/workflows/rollback.md)
