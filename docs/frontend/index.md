---
title: Frontend et design system
---

# Frontend et design system

Après la maquette du premier jalon, le projet a structuré une application Vue et TypeScript avec Vite. Vue Router organise la navigation et Pinia porte l’état partagé. Capacitor réutilise le build web dans le conteneur natif. Le projet Android est présent dans le dépôt, et la cible iOS peut être initialisée depuis un Mac avec Xcode. [Utiliser Capacitor](./installation.md#tester-sur-mobile)

Le frontend rassemble ses écrans et appels HTTP par domaine. Les composants partagés, les tokens Tailwind et leurs exemples dans Storybook assurent la cohérence de l’interface et facilitent la revue. Les conventions mobiles portent notamment sur la lisibilité, les cibles tactiles, le focus et les zones sûres. [Design system](https://github.com/SabSab93/epolia-front/blob/main/docs/design-system.md) · [Conventions mobiles](https://github.com/SabSab93/epolia-front/blob/main/docs/design-rules.md) · [Arborescence et user flows](../conception/user-flows.mdx)

## Travailler dans le dépôt

- [Installer et démarrer](./installation.md)
- [Comprendre les dossiers et les conventions](./organisation.md)
- [Compiler le site, vérifier sa version et le livrer](../ci-cd/livrer-front.md)
- [Créer un tag dans le bon dépôt](../ci-cd/index.md#créer-un-tag-et-suivre-une-livraison)

L’inscription est réservée aux personnes majeures. Les étudiants en alternance ou en apprentissage peuvent s’inscrire si leur formation est éligible.
