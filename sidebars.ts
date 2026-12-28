import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  dossier: ['getting-started/index', 'architecture/sources'],
  conception: [
    'conception/index',
    'conception/cas-usage',
    'conception/user-flows',
    'conception/diagrammes-de-sequence',
  ],
  architecture: [
    'architecture/index',
    'architecture/stack',
    'database/index',
    {
      type: 'category',
      label: 'Frontend',
      link: {type: 'doc', id: 'frontend/index'},
      items: ['frontend/installation', 'frontend/organisation'],
    },
    {
      type: 'category',
      label: 'Backend',
      link: {type: 'doc', id: 'backend/index'},
      items: ['backend/installation', 'backend/organisation'],
    },
    'architecture/admin',
    'api/index',
  ],
  gestionProjet: [
    'gestion-projet/index',
    'gestion-projet/planification',
    'gestion-projet/suivi',
    'conventions/index',
  ],
  livraison: [
    'ci-cd/index',
    'ci-cd/cycle',
    'ci-cd/tests',
    'ci-cd/livrer-front',
    'ci-cd/livrer-back',
    'ci-cd/recette-sprints-5-6',
  ],
};

export default sidebars;
