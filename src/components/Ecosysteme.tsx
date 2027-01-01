import type {ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './Ecosysteme.module.css';

type Props = {
  schema: 'architecture' | 'outils' | 'environnements' | 'donnees' | 'publication';
  titre: string;
  children?: ReactNode;
};

export default function Ecosysteme({schema, titre, children}: Props): ReactNode {
  const fichier = useBaseUrl(`/img/schemas/${schema}-epolia.svg`);
  const ratio = schema === 'donnees' ? '3 / 2' : '1';
  return (
    <figure className={styles.figure}>
      {children && <div className={styles.compact}>{children}</div>}
      <object
        aria-label={titre}
        type="image/svg+xml"
        data={fichier}
        style={{aspectRatio: ratio}}>
        <img src={fichier} alt={titre} />
      </object>
      <figcaption>
        <a href={fichier} target="_blank" rel="noopener noreferrer">Voir en grand</a>
        <a href={fichier} download>Télécharger le SVG</a>
      </figcaption>
    </figure>
  );
}
