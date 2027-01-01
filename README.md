# Epolia Doc

Ce dépôt contient la documentation technique d’Epolia, générée avec Docusaurus. Le [guide de démarrage](docs/getting-started/index.md) permet de choisir les dépôts à installer et de lancer le Back, le Front ou l’Admin.

## Prérequis

Git, Node.js 20 ou une version supérieure et npm. Node.js 22.22.2 convient aussi au Back et au Front.

## Installation

```bash
git clone https://github.com/SabSab93/epolia-doc.git
cd epolia-doc
npm ci
```

## Lancement de la documentation en local

```bash
npm start -- --port 3002
```

Ouvrez [la documentation locale](http://localhost:3002/epolia-doc/). Le port 3000 reste disponible pour l’API Epolia Back.

Pour ajouter une page ou vérifier le site avant publication, consultez le [guide de contribution](docs/conventions/index.md).
