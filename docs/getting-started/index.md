---
title: Installation et démarrage d’Epolia
sidebar_label: Démarrage local
hide_table_of_contents: true
description: Installez Epolia sur votre ordinateur ou relancez une installation existante.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Installation et démarrage d’Epolia

Ouvrez deux terminaux. Le premier sert à lancer le serveur et sa base, le second à ouvrir l’application.

## Démarrer en local

<Tabs>
<TabItem value="installation" label="Première installation" default>

### 1. Installez le Back

Commencez par [installer le Back et sa base de données](../backend/installation.md). Une fois le serveur lancé, [vérifiez qu’il répond](http://localhost:3000/api/health). Si vous voyez `ok`, laissez ce terminal ouvert.

### 2. Installez le Front

Ouvrez un deuxième terminal et suivez le [guide d’installation du Front](../frontend/installation.md). Vous pourrez ensuite [ouvrir Epolia dans votre navigateur](http://localhost:5173).

</TabItem>
<TabItem value="relancer" label="Déjà installé">

### 1. Relancez le Back

Ouvrez Docker Desktop. Dans un terminal, placez-vous dans le dossier `epolia-back` et lancez ces deux commandes.

```bash
docker compose up -d --wait postgres
npm run dev
```

Quand [le serveur répond](http://localhost:3000/api/health), laissez ce terminal ouvert.

### 2. Relancez le Front

Ouvrez un deuxième terminal dans `epolia-front`. Vérifiez que le fichier `.env` contient une seule ligne active pour l’adresse de l’API.

```dotenv
VITE_API_URL=http://localhost:3000
```

Une adresse en `onrender.com` utilise la base partagée. [Choisir le serveur local](../frontend/installation.md).

Lancez l’application.

```bash
npm run dev
```

Ouvrez [Epolia](http://localhost:5173) ou utilisez l’adresse indiquée dans le terminal.

</TabItem>
</Tabs>

L’équipe peut aussi [lancer l’Admin](../architecture/admin.md) séparément.

Avant de proposer une modification, consultez les [conventions Git](../conventions/git.md) et les [contrôles avant fusion](../ci-cd/cycle.mdx).
