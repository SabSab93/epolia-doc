---
title: Epolia Admin
---

# Epolia Admin

Le dépôt [epolia](https://github.com/SabSab93/epolia) réunit l’interface Vue de `dashboard/` et l’API Express de `server/`. Le navigateur appelle le serveur Admin sur sa propre origine. Les comptes, sessions et droits sont distincts de ceux de la plateforme étudiante.

## Démarrer avec Docker

Utiliser Node.js 24 avec npm et Docker Desktop. Depuis la racine du dépôt, initialiser le fichier de configuration uniquement s’il manque.

```sh
cp -n server/.envtemplate server/.env
npm run dev
```

Docker Compose installe les dépendances, démarre le serveur et lance le tableau de bord sur [127.0.0.1:5174](http://127.0.0.1:5174). Le port 3001 reste interne. Contrôler [la santé du serveur via le tableau de bord](http://127.0.0.1:5174/api/health). La réponse `{"status":"ok"}` atteste que le serveur répond. Le [modèle local](https://github.com/SabSab93/epolia/blob/main/server/.envtemplate) sans base permet d’ouvrir l’écran de connexion. Il ne donne accès à aucun compte.

Les changements dans les dossiers `src/` sont pris en compte automatiquement. Utiliser **Ctrl+C** pour arrêter les deux services. Relancer la commande après une modification des dépendances ou de la configuration.

## Se connecter à la DEV depuis le poste

**Les données sont partagées avec la DEV.** Vérifier l’environnement choisi avant toute écriture. Le démarrage ne lance aucune migration.

1. Demander les accès DEV à l’équipe par un canal sécurisé. Conserver `server/.env` hors de Git. Dans ce fichier, utiliser le bloc DEV du modèle avec `ADMIN_ENV=dev` et `PORT=3001`, sans doublons avec le bloc local.
2. Configurer `ADMIN_SUPABASE_REF`, `ADMIN_DATABASE_URL` et `ADMIN_FACTOR_KEY` avec les valeurs de la DEV. Utiliser le rôle `admin_runtime`. Laisser `ADMIN_MIGRATION_URL` commentée et vérifier la cible métier prévue dans le modèle.
3. Relancer `npm run dev` à la racine. Se connecter avec son compte Admin DEV et le code à six chiffres. En cas de panne, distinguer la santé du serveur, la connexion à la base et la disponibilité de la rubrique. Une actualisation du navigateur peut demander une nouvelle connexion.

## Travailler sur le tableau de bord seul

Depuis `dashboard/`, avec Node.js 24.15 ou plus récent dans la série 24, exécuter `npm ci` puis `npm run dev`. Le serveur Vite utilise le même port 5174 que le lancement Docker. Choisir un seul mode à la fois. Pour se connecter, il faut un serveur Admin actif sur `127.0.0.1:3001`. Sur le poste, `EPOLIA_ADMIN_API_URL` permet de choisir un autre port local, sauf celui du Back métier.

| Emplacement | Rôle |
| --- | --- |
| `dashboard/src/domains/` | Vues, composants et logique de chaque rubrique. Placer l’état du parcours dans les composables du domaine. |
| `dashboard/src/shared/components/` | Composants communs, avec leurs exemples dans `stories/`. |
| `dashboard/src/router/`, `dashboard/src/assets/` | Navigation, styles et thème. |
| `server/src/modules/` | Contrôle de session, permissions et opérations autorisées. |
| `server/prisma/` | Modèle et migrations de la base Admin. |

Dans `dashboard/`, lancer `npm run typecheck`, `npm run lint`, `npm test` et `npm run build`. Utiliser `npm run storybook` pour consulter les composants. Dans `server/`, exécuter d’abord `npm ci` puis `npm run prisma:generate` avant les contrôles de types, de lint, de tests et de compilation.

## Guides de l’équipe

- [Ouvrir la DEV](https://epolia-admin-dev-sabristis-projects.vercel.app/administration/connexion) et [consulter le tableau GitHub](https://github.com/users/SabSab93/projects/7).
- [Inviter un membre, contrôler les droits et vérifier les dossiers](https://github.com/SabSab93/epolia/blob/main/docs/bascule-comptes-admin.md).
- [Suivre les sprints, les livraisons et les visites Instagram](https://github.com/SabSab93/epolia/blob/main/docs/pilotage.md).
- [Conventions des composants et des styles](https://github.com/SabSab93/epolia/blob/main/dashboard/docs/design-system.md).
- [Choisir un tag, publier et revenir en arrière](../ci-cd/index.md#créer-un-tag-et-suivre-une-livraison).
