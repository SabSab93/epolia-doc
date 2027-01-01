import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  guide: [
    {
      type: 'category',
      label: 'Fonctionnalités',
      items: [
        'fonctionnalites/index',
        'fonctionnalites/compte',
        'fonctionnalites/etudiant',
        'fonctionnalites/annuaire',
        'fonctionnalites/administration',
      ],
    },
    {
      type: 'category',
      label: 'Démarrer',
      items: [
        'getting-started/index',
        {type: 'doc', id: 'backend/installation', label: 'Installer le Back'},
        {type: 'doc', id: 'frontend/installation', label: 'Installer le Front'},
        {type: 'doc', id: 'architecture/admin', label: 'Ouvrir l’Admin'},
      ],
    },
    {
      type: 'category',
      label: 'Conception',
      items: [
        {type: 'doc', id: 'conception/index', label: 'Les besoins et les priorités'},
        'conception/cas-usage',
        {type: 'doc', id: 'conception/user-flows', label: 'Parcours des utilisateurs'},
        'conception/diagrammes-de-sequence',
      ],
    },
    {
      type: 'category',
      label: 'Architecture',
      items: [
        {type: 'doc', id: 'architecture/index', label: 'Vue d’ensemble'},
        'architecture/stack',
        'database/index',
        'frontend/index',
        'backend/index',
        'api/index',
      ],
    },
    {
      type: 'category',
      label: 'Conventions',
      items: [
        'conventions/index',
        'conventions/git',
        {type: 'doc', id: 'frontend/organisation', label: 'Front'},
        {type: 'doc', id: 'backend/organisation', label: 'Back'},
        'conventions/design',
        'conventions/erreurs',
      ],
    },
    {
      type: 'category',
      label: 'Travail en équipe',
      items: [
        'gestion-projet/index',
        'gestion-projet/planification',
        'gestion-projet/suivi',
        'gestion-projet/git',
      ],
    },
    {
      type: 'category',
      label: 'Livraison',
      items: [
        'ci-cd/index',
        'ci-cd/tags',
        'ci-cd/cycle',
        {
          type: 'category',
          label: 'Workflows GitHub',
          link: {type: 'doc', id: 'ci-cd/workflows/index'},
          items: [
            'ci-cd/workflows/quality-check',
            'ci-cd/workflows/deployment',
            'ci-cd/workflows/release-pr',
            'ci-cd/workflows/rollback',
            'ci-cd/workflows/monitoring',
          ],
        },
        'ci-cd/incidents',
        'ci-cd/tests',
        {
          type: 'category',
          label: 'Mettre en ligne',
          items: ['ci-cd/livrer-front', 'ci-cd/livrer-back'],
        },
      ],
    },
    'architecture/sources',
  ],
};

export default sidebars;
