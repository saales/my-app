import type { ObiettiviProps } from "../../types/obiettivi";
import Contenuto from "../Contenuto";
import styles from "./Obiettivi.module.css";

export default function Obiettivi(props: ObiettiviProps) {
  const { title, description } = props;
  return (
    <Contenuto id="obiettivi" title={title}>
      <p className={styles.description}>{description}</p>

      <ul className={styles.list}>
        <li>Consolidare le competenze in HTML, CSS e JavaScript.</li>
        <li>Approfondire React e Next.js per sviluppare applicazioni web.</li>
        <li>Imparare React Native per realizzare applicazioni mobile.</li>
        <li>
          Acquisire esperienza nella progettazione e nello sviluppo di progetti
          concreti.
        </li>
      </ul>

      <div className={styles.riferimento}>
        <h3 className={styles.riferimentoTitle}>Tecnologia di interesse</h3>

        <img
          className={styles.logo}
          src="https://reactnative.dev/img/header_logo.svg"
          alt="Logo React Native"
        />

        <a
          className={styles.riferimentoLink}
          href="https://reactnative.dev/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visita il sito ufficiale di React Native
        </a>
      </div>
    </Contenuto>
  );
}
