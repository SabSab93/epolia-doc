---
title: Supervision et incidents
hide_table_of_contents: true
---

# Supervision et incidents

Le workflow [Monitoring](./workflows/monitoring.md) alimente les courbes de Grafana. La réception des alertes et des avis de rétablissement dans Teams reste à confirmer.

## Une erreur après une livraison de l’Admin

**Exemple fictif en production.** Après une mise à jour, les membres de l’équipe ne peuvent plus ouvrir le suivi des sprints.

<ol className="delivery-flow" aria-label="Chronologie de l’incident fictif">
  <li><strong>10 h 10</strong><span>Alerte Teams</span></li>
  <li><strong>10 h 12</strong><span>Lecture dans Grafana</span></li>
  <li><strong>10 h 18</strong><span>Cause identifiée</span></li>
  <li><strong>10 h 30</strong><span>Version restaurée</span></li>
  <li><strong>10 h 45</strong><span>Reprise vérifiée</span></li>
</ol>

**Alerte.** Le message du canal privé indique « Admin PROD ». Sur cinq minutes, Grafana affiche 6 erreurs serveur sur 40 réponses, soit 15 %. La règle se déclenche dès que 5 réponses ou plus sont en erreur HTTP 5xx et représentent au moins 10 % du trafic.

**Diagnostic.** Les premières erreurs coïncident avec la [livraison](./workflows/deployment.md). Les journaux du serveur et un essai sur un ticket fictif confirment la cause. La nouvelle version cherche le nom du responsable d’un ticket sans personne assignée.

**Correction.** La version précédente accepte les tickets sans responsable et reste compatible avec la base. Après validation, l’équipe effectue le [retour à la version précédente](./workflows/rollback.md) et vérifie la version en ligne.

**Rétablissement.** Le suivi des sprints s’ouvre de nouveau. Sur cinq minutes complètes après la restauration, Grafana affiche 36 réponses et aucune erreur serveur. L’équipe vérifie le message `RESOLVED` dans Teams et ajoute le cas du ticket sans responsable aux tests de la prochaine version.

**Une courbe vide ne prouve pas la reprise.** Sans trafic ou si la collecte est incomplète, vérifiez la dernière exécution de [Monitoring](https://github.com/SabSab93/epolia-back/actions/workflows/monitoring.yml) et gardez l’incident ouvert.

## Échec du dépôt d’un justificatif

Le code de réponse aide à situer l’erreur dans le [circuit d’analyse et de stockage](../architecture/stack.md#analyse-et-stockage-des-justificatifs).

| Réponse du Back | Suite à donner |
| --- | --- |
| Analyse en cours de démarrage (503) | Attendre que le scanner soit prêt avant de réessayer. |
| Menace détectée (422) | Le fichier est refusé. Demander un autre document. |
| Analyse indisponible (503) | Vérifier le scanner et sa connexion. Laisser le dépôt bloqué. |
| Stockage indisponible (502 ou 503) | Vérifier le service, les droits et le quota de l’espace privé. |

Après correction, vérifier le dépôt avec un justificatif fictif. Garder les documents, les identifiants et les journaux bruts hors des alertes.

<details>
<summary>Vérifications disponibles et limites</summary>

**En local**, les tests de supervision simulent les décisions sans envoyer de message. Depuis le dépôt du Back, lancez `node --test monitoring/*.test.mjs`. Les tests de l’antivirus utilisent Docker et simulent le démarrage de la VM Azure.

**En ligne**, la règle de trafic concerne l’Admin PROD. Sur le Front en préproduction, elle nécessite une période de recette déclarée. L’Admin DEV reste silencieux. Ces mesures Vercel ne permettent pas de conclure à une panne de l’antivirus. La mise en service de la [VM Azure en DEV](../architecture/stack.md#analyse-et-stockage-des-justificatifs) reste à vérifier.

</details>

[Codes d’erreur](../conventions/erreurs.md)<br />
[Guide des justificatifs](https://github.com/SabSab93/epolia-back/blob/main/STUDENT_VERIFICATION_DEPLOYMENT.md)<br />
[Guide de supervision](https://github.com/SabSab93/epolia-back/blob/main/monitoring/README.md)
