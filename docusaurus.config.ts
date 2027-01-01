import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const config: Config = {
  title: 'Documentation Epolia',
  tagline:
    'Documentation technique pour le développement, l’architecture et la maintenance d’Epolia.',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: productionHost ? 'https://' + productionHost : 'http://localhost:3002',
  baseUrl: productionHost ? '/' : '/epolia-doc/',
  organizationName: 'SabSab93',
  projectName: 'epolia-doc',

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'fr',
    locales: ['fr'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {autoCollapseCategories: true},
    },
    navbar: {
      title: 'Epolia',
      items: [
        {to: '/docs/fonctionnalites', label: 'Fonctionnalités', position: 'left'},
        {to: '/docs/getting-started', label: 'Démarrer', position: 'left'},
        {to: '/docs/conception', label: 'Conception', position: 'left'},
        {to: '/docs/architecture', label: 'Architecture', position: 'left'},
        {to: '/docs/conventions', label: 'Conventions', position: 'left'},
        {to: '/docs/gestion-projet', label: 'Équipe', position: 'left'},
        {to: '/docs/ci-cd', label: 'Livraison', position: 'left'},
        {href: 'https://github.com/SabSab93/epolia-doc', label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      links: [
        {label: 'Démarrer', to: '/docs/getting-started'},
        {label: 'Conventions', to: '/docs/conventions'},
        {label: 'Sources et annexes', to: '/docs/architecture/sources'},
      ],
      copyright: 'Epolia © 2026',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
