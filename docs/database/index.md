---
title: Modèle de données
hide_table_of_contents: true
---

import Ecosysteme from '@site/src/components/Ecosysteme';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Modèle de données

Un seul compte peut réunir les rôles particulier et étudiant. Lors de la publication, l’étudiant confirme son prénom, l’initiale de son nom, sa commune et son rayon de déplacement. L’annuaire affiche ces quatre informations.

<Tabs>
<TabItem value="actuel" label="Compte et profil étudiant" default>

<Ecosysteme schema="donnees" titre="Relations Prisma du compte, des études et de la fiche publique">

**Compte**<br />
`User` possède des rôles (`UserRoleAssignment`), une identité privée (`UserProfile`) et, pour les étudiants, un `StudentProfile`.

**Profil étudiant**<br />
Le profil regroupe les formations (`StudentEducation`), les justificatifs (`StudentVerification`), les prestations tarifées (`StudentServiceChoice`) et les créneaux privés (`StudentAvailability`).

**Fiche publique**<br />
`StudentPublicIdentity` relie l’identité privée au profil étudiant. Elle conserve les informations confirmées à la publication.

</Ecosysteme>

La validation d’un justificatif concerne la formation examinée. L’API vérifie à nouveau la validité du dossier et les prestations autorisées à chaque recherche. Un profil peut donc conserver le statut `VISIBLE` et disparaître des résultats si le justificatif expire.

[Voir la séquence de publication](../conception/diagrammes-de-sequence.mdx)<br />
[Comparer le brouillon et le résultat public](../api/index.md#du-brouillon-à-lannuaire)

</TabItem>
<TabItem value="initial" label="Modèle initial">

Le modèle du printemps 2026 inclut déjà les conversations, les missions et les avis. Leur présence dans le schéma ne garantit pas que le [parcours correspondant](../fonctionnalites/annuaire.md#mise-en-relation) soit disponible.

![Modèle de données du jalon 1 montrant les relations entre utilisateurs, profils, conversations, missions et avis](/img/schemas/mcd-jalon-1.png)

Vous pouvez [ouvrir le PDF](/img/schemas/mcd-jalon-1.pdf) ou retrouver [l’annexe sur Drive](https://drive.google.com/file/d/1MUr-xnkzgTNksIMJqHNhCflcxz2_iF81/view).

</TabItem>
</Tabs>

## Deux schémas Prisma

| Dépôt | Données | Sources |
| --- | --- | --- |
| `epolia-back` | Le schéma `public` de la base métier contient notamment les utilisateurs, leurs rôles et profils, le catalogue et les formations. | [Modèles métier](https://github.com/SabSab93/epolia-back/blob/main/prisma/schema.prisma)<br />[Migrations métier](https://github.com/SabSab93/epolia-back/tree/main/prisma/migrations) |
| `epolia/server` | Le schéma `admin` regroupe les comptes internes (`Account`), les habilitations (`Grant`), les sessions (`Session`) et les invitations (`Invitation`). | [Modèles Admin](https://github.com/SabSab93/epolia/blob/main/server/prisma/schema.prisma)<br />[Migrations Admin](https://github.com/SabSab93/epolia/tree/main/server/prisma/migrations) |

Chaque serveur utilise son propre client Prisma. L’[installation du Back](../backend/installation.md) prépare uniquement la base métier. Les migrations versionnées conservent l’historique de sa structure.
