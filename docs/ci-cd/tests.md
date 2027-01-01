---
title: Tests, bêta fermée et recette
---

# Tests et validation des versions

Le plan de test du deuxième jalon prévoit une phase interne, puis une bêta fermée à Grenoble. L’équipe y observera les étapes où les utilisateurs hésitent ou abandonnent leur parcours.

[Annexe Tests, bêta fermée et recettage](https://drive.google.com/file/d/1scGUjO7FoySC9PRWCrUBia8X_F_Yt8CW/view).

## Contrôles automatisés et essais sur appareil

Les [contrôles automatiques](./cycle.mdx#contrôles-mis-en-place) vérifient le code et la compilation. Pour comparer les deux sites, [contrôlez la version de l’API commune](./livrer-back.md#vérifier-lapi-commune-à-dev-et-pp).

Pour les essais sur téléphone, notez l’appareil, le système et la version. Précisez si vous avez ouvert le site dans un navigateur ou installé l’application. Les permissions et le stockage peuvent varier.

## Modération des prestations

L’essai local utilise des comptes fictifs. L’essai en ligne nécessite le [raccordement de l’Admin](./livrer-back.md#raccorder-ladmin-en-dev), deux propositions fictives et une boîte de test vérifiée. Validez séparément chaque modification de l’environnement, écriture et envoi de courrier.

<details>
<summary>Vérifier les deux décisions et les courriels</summary>

1. Déposez deux propositions. Un nouvel essai avec des espaces ou des majuscules en plus ne doit pas créer de doublon.
2. Vérifiez que le droit Prestations est nécessaire pour voir la file.
3. Faites ajouter la correspondance au catalogue de test pour la première proposition. Vérifiez le refus d’une mauvaise correspondance puis acceptez la bonne.
4. Refusez la seconde avec un motif. Vérifiez la réception des deux messages et le texte du motif.
5. Reconnectez-vous. Vérifiez que la décision, son auteur et sa date sont conservés. Testez le parcours au clavier et sur écran étroit.

Les preuves partagées doivent rester anonymes. Excluez les identifiants, les secrets et les captures de boîtes mail.

</details>

<details>
<summary>Reproduire l’essai local sans envoi de courrier</summary>

Préparez deux copies propres et voisines du Back et de l’Admin avec le [guide des deux serveurs](https://github.com/SabSab93/epolia/blob/main/docs/bascule-comptes-admin.md). Depuis la racine Admin, avec PostgreSQL 14 et sans configuration hébergée, lancez le test.

```bash
(cd ../epolia-back && npm run build) && bash server/tests/cutover/run.sh
```

Le scénario crée deux bases temporaires et des comptes fictifs. Il teste la double authentification, les droits, les deux décisions et leur conservation après redémarrage.

</details>

## Justificatifs et supervision

**Antivirus.** Suivez le [protocole de dépôt](https://github.com/SabSab93/epolia-back/blob/main/STUDENT_VERIFICATION_DEPLOYMENT.md). Vérifiez qu’une ouverture simultanée de deux formulaires ne démarre qu’une machine Azure et que ses ressources sont libérées après dix minutes d’inactivité.

**Supervision.** Comparez les mesures dans Grafana aux heures de collecte. Après accord, vérifiez la réception d’une alerte puis du retour à la normale dans Teams.

[Exemple d’incident](./incidents.md)<br />
[Guide de supervision et suivi des quotas](https://github.com/SabSab93/epolia-back/blob/main/monitoring/README.md).

## Compte rendu d’un essai

Indiquez le parcours, le résultat attendu et le résultat obtenu. En cas d’écart, joignez les étapes pour le reproduire et une capture anonymisée. Conservez les données des comptes de test hors du rapport.
