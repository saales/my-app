import type { ChiSonoProps } from "../../types/chi-sono";
import Contenuto from "../Contenuto";
import styles from "./ChiSono.module.css";

export default function ChiSono(props: ChiSonoProps) {
  const { name, surname, age, description } = props;
  return (
    <Contenuto id="chi-sono" title="Chi sono">
      <p className={styles.intro}>
        Ciao, mi chiamo {name} {surname} e ho {age} anni.
      </p>

      <p className={styles.intro}>{description}</p>

      <div className={styles.sezione}>
        <h3 className={styles.sezioneTitle}>Il mio percorso formativo</h3>
        <p className={styles.sezioneText}>
          Sto frequentando il corso di laurea in Ingegneria Informatica,
          approfondendo le conoscenze nello sviluppo software e nelle tecnologie
          informatiche.
        </p>
      </div>

      <div className={styles.sezione}>
        <h3 className={styles.sezioneTitle}>I miei interessi professionali</h3>
        <p className={styles.sezioneText}>
          Sono interessato allo sviluppo di applicazioni web e mobile, alla
          programmazione e alla crescita continua in ambito tecnologico.
        </p>
      </div>

      <div className={styles.sezione}>
        <h3 className={styles.sezioneTitle}>Le mie competenze tecniche</h3>
        <ul className={styles.list}>
          <li className={styles.listItem}>
            HTML e CSS per la struttura e lo stile delle pagine web.
          </li>
          <li className={styles.listItem}>
            JavaScript e TypeScript per la programmazione.
          </li>
          <li className={styles.listItem}>
            React e Next.js per lo sviluppo di applicazioni web.
          </li>
          <li className={styles.listItem}>
            React Native per lo sviluppo di applicazioni mobile.
          </li>
        </ul>
      </div>
    </Contenuto>
  );
}
