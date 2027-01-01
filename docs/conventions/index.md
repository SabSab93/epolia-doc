---
title: Conventions du projet
sidebar_label: Règles communes
---

# Conventions du projet

Le code, les noms de branches et les messages de commit sont en anglais. Les textes de l’application et de l’Admin sont en français, y compris les erreurs, les aides et les libellés accessibles.

| Dans le code | À l’écran |
| --- | --- |
| `firstName` | Prénom |
| `changePassword` | Modifier mon mot de passe |
| `EMAIL_ALREADY_USED` | Cet e-mail est déjà utilisé. |

Conservez les noms attendus par les bibliothèques et les valeurs échangées avec l’API. Un changement de libellé ne doit pas modifier le nom du champ envoyé au serveur.

## Organisation du code

Regroupez les fichiers par domaine. Avant d’ajouter un modèle ou un composant, recherchez son équivalent dans le domaine concerné. Les éléments communs à plusieurs domaines peuvent être partagés.

Consultez les conventions du [Front](../frontend/organisation.md) ou du [Back](../backend/organisation.md) pour les fichiers, les modèles et les tests. Pour l’affichage, référez-vous au [design system](./design.md) et aux [messages d’erreur](./erreurs.md).

## Contribution

Les [règles Git de l’équipe](../gestion-projet/git.md) couvrent le travail jusqu’à la fusion. Les [conventions de nommage](./git.md) donnent des exemples de branches, de commits et de pull requests.

Si l’API évolue, vérifiez le serveur et les interfaces concernées. Gardez les fichiers `.env`, les clés et les identifiants hors de Git.

## Modifier la documentation

Suivez le [README](https://github.com/SabSab93/epolia-doc#installation) pour lancer le site. Modifiez la page correspondante dans `docs/`. Déclarez une nouvelle page dans `sidebars.ts` et reliez les guides par des liens relatifs.

Expliquez chaque sujet à un seul endroit. Distinguez les règles actuelles, les choix historiques et les fonctions prévues. Nommez les liens d’après leur contenu.

Depuis la racine du dépôt, vérifiez la version compilée.

```bash
npm run typecheck
npm run build
npm run serve -- --port 3003
```

Ouvrez [la version compilée](http://localhost:3003/epolia-doc/). Vérifiez la navigation, les schémas et leurs liens sur ordinateur et sur écran étroit.

## Publication sur Vercel

La documentation est prévue en production uniquement. Dans Vercel, il reste à relier le dépôt `epolia-doc` et à désigner `main` comme branche de production. Aucun tag n’est nécessaire.

Le fichier `vercel.json` limite les déploiements Git à `main`. Vercel exécute `npm run build` et sert le dossier `build/` à la racine du domaine. Docusaurus utilise [la variable système de production](https://vercel.com/docs/environment-variables/system-environment-variables#vercel_project_production_url) pour construire les liens.

Avant l’ouverture au jury, vérifiez dans une fenêtre privée l’accès aux annexes Drive, Miro et Figma. Les liens vers `localhost` nécessitent les services installés sur le poste.
