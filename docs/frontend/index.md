---
title: Les écrans du Front
---

# Les écrans d’Epolia

Le Front partage les écrans Vue entre le navigateur et le mobile. Vue Router choisit l’écran à afficher. Pinia conserve les données communes, comme la session.

Le [design system](../conventions/design.md) rassemble les maquettes, les composants partagés et les règles d’affichage.

## Suivre un appel de bout en bout

Pour la connexion, les fichiers du [domaine `auth`](https://github.com/SabSab93/epolia-front/tree/main/src/domains/auth) se répartissent le travail.

<ol className="delivery-flow" aria-label="Envoi du formulaire de connexion">
  <li><strong>LoginView</strong><span>Affiche le formulaire</span></li>
  <li><strong>useLoginForm</strong><span>Traite la saisie</span></li>
  <li><strong>authStore</strong><span>Gère la session</span></li>
  <li><strong>authApi</strong><span>Prépare la requête</span></li>
  <li><strong>Client HTTP</strong><span>Contacte le Back</span></li>
</ol>

La vue `LoginView.vue` a son test dans `src/tests/domains/auth/views/LoginView.spec.ts`. Le fichier `api/authApi.ts` utilise le [client HTTP commun](https://github.com/SabSab93/epolia-front/blob/main/src/shared/api/apiClient.ts).

[Installer le Front](./installation.md)<br />
[Organisation du code](./organisation.md)<br />
[Livrer une version](../ci-cd/livrer-front.md)
