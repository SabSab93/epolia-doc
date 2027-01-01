---
title: Monitoring
hide_table_of_contents: true
---

# Monitoring

Ce workflow du Back envoie à Grafana les mesures de trafic et l’état des livraisons. Elles aident à dater une panne et à la rapprocher d’une mise en ligne.

## Les deux collectes

| Tâche | Fréquence prévue | Mesures |
| --- | --- | --- |
| `traffic` | Toutes les 5 minutes | Requêtes et erreurs du Front en préproduction et de l’Admin en DEV et en production. |
| `collect` | Toutes les 6 heures | État des livraisons dans GitHub Actions. |

Un lancement manuel sur `main` exécute uniquement `traffic`.

## Lire le résultat

Dans les [Actions du Back](https://github.com/SabSab93/epolia-back/actions/workflows/monitoring.yml), ouvrez **Monitoring** puis l’exécution qui correspond à l’heure recherchée.

[![Exécution planifiée de Monitoring sur le Back. La tâche traffic a réussi. La tâche collect est grisée.](/img/github/monitoring.jpg)Agrandir le détail de la collecte](/img/github/monitoring.jpg)

Ici, **traffic** a réussi et **collect** est grisé. Les deux tâches suivent des horaires différents.

Si une courbe est vide dans Grafana, vérifiez l’heure de la dernière collecte et le site sélectionné. Même avec une collecte réussie, il reste à vérifier la réception des alertes dans Teams.

[Suivre un incident de la détection au rétablissement](../incidents.md)
