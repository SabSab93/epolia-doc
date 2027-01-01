import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const chapters = [
  ['Fonctionnalités', 'Découvrir les parcours disponibles et ceux en préparation.', 'fonctionnalites'],
  ['Démarrer', 'Installer le Back et le Front sur votre ordinateur.', 'getting-started'],
  ['Conception', 'Retrouver les parcours et les premières maquettes.', 'conception'],
  ['Architecture', 'Comprendre comment les applications communiquent.', 'architecture'],
  ['Conventions', 'Retrouver les règles de code, de design et de contribution.', 'conventions'],
  ['Travail en équipe', 'Découvrir l’équipe, ses règles Git et le suivi des sprints.', 'gestion-projet'],
  ['Livraison', 'Comparer les environnements et publier une version.', 'ci-cd'],
];

export default function Home(): ReactNode {
  return (
    <Layout title="Accueil" description="Le projet Epolia, de la conception à la mise en ligne.">
      <main className={styles.main}>
        <Heading as="h1">Documentation technique d’Epolia</Heading>
        <p>
          Epolia met en relation des particuliers et des étudiants qui proposent des
          services près de chez eux, en lien avec leur formation.
        </p>
        <div className={styles.links}>
          <Link to="/docs/fonctionnalites">Découvrir Epolia</Link>
          <Link to="/docs/architecture/stack">Schémas techniques</Link>
          <Link to="/docs/conventions">Conventions</Link>
          <Link to="/docs/gestion-projet/git">Règles Git</Link>
          <Link to="/docs/ci-cd">Environnements</Link>
          <Link to="/docs/ci-cd/tags">Tags Git</Link>
          <Link to="/docs/ci-cd/workflows">Workflows GitHub</Link>
        </div>
        <nav aria-label="Sommaire">
          <Heading as="h2">Sommaire</Heading>
          {chapters.map(([title, detail, path]) => (
            <div key={path} className={styles.chapter}>
              <Link to={'/docs/' + path}>{title}</Link>
              <span>{detail}</span>
            </div>
          ))}
        </nav>
      </main>
    </Layout>
  );
}
