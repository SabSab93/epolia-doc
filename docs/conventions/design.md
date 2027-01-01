---
title: Design system
---

# Design system

La [maquette Epolia dans Figma](https://www.figma.com/design/eyj94mkOokgiXaWWgGBc5K/EPOLIA?node-id=0-1) sert de référence visuelle. Les [fonctionnalités](../fonctionnalites/index.md) précisent les parcours disponibles aujourd’hui.

<details>
<summary>Écrans Figma du parcours étudiant</summary>

1. [Création du compte](https://www.figma.com/design/eyj94mkOokgiXaWWgGBc5K/EPOLIA?node-id=114-8258)
2. [Identité](https://www.figma.com/design/eyj94mkOokgiXaWWgGBc5K/EPOLIA?node-id=114-8318)
3. [Études](https://www.figma.com/design/eyj94mkOokgiXaWWgGBc5K/EPOLIA?node-id=114-8378)
4. [Compétences et services](https://www.figma.com/design/eyj94mkOokgiXaWWgGBc5K/EPOLIA?node-id=114-8495)
5. [Tarifs et disponibilités](https://www.figma.com/design/eyj94mkOokgiXaWWgGBc5K/EPOLIA?node-id=114-8598)
6. [Profil en vérification](https://www.figma.com/design/eyj94mkOokgiXaWWgGBc5K/EPOLIA?node-id=114-8802)

Ces écrans correspondent à la proposition de conception. Leur ordre peut différer du [parcours actuel](../fonctionnalites/etudiant.md).

</details>

## Composants et styles du Front

Vérifiez d’abord les composants `Base*` avec `npm run storybook`. Réutilisez le composant existant et ses états avant de créer une variante.

| Élément | Convention |
| --- | --- |
| Couleurs | Utilisez les couleurs de [main.css](https://github.com/SabSab93/epolia-front/blob/main/src/assets/main.css), par exemple `bg-epolia-surface` et `text-epolia-text`. |
| Texte | Utilisez `text-epolia-body` ou `text-epolia-body-small` et le composant de titre partagé. Les polices et tailles sont dans [typography.css](https://github.com/SabSab93/epolia-front/blob/main/src/assets/typography.css). |
| Espacement | Utilisez l’échelle commune, par exemple `gap-epolia-xs` entre éléments liés et `p-epolia-md` dans une carte. |

## Vérifications avant la revue

Testez le clavier, le focus visible et le lien entre chaque champ, son libellé et son message d’erreur. Vérifiez les textes longs à 200 % et les réglages de réduction des animations.

Le Front prévoit des zones tactiles d’au moins 48 × 48 pixels CSS et un contraste minimal de 4,5 pour 1 pour le texte courant. Un changement d’état doit rester compréhensible sans distinguer les couleurs.

[Composants du Front](https://github.com/SabSab93/epolia-front/blob/main/docs/design-system.md)<br />
[Règles mobiles](https://github.com/SabSab93/epolia-front/blob/main/docs/design-rules.md)<br />
[Styles du tableau de bord Admin](https://github.com/SabSab93/epolia/blob/main/dashboard/docs/design-system.md)
