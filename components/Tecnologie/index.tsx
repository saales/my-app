import type { TecnologieProps } from "../../types/tecnologie";
import Contenuto from "../Contenuto";
import styles from "./Tecnologie.module.css";

export default function Tecnologie(props: TecnologieProps) {
  const { technologies } = props;
  return (
    <Contenuto id="tecnologie" title="Le tecnologie che sto approfondendo">
      <p className={styles.description}>
        Di seguito sono riportate le principali tecnologie che sto approfondendo
        durante il mio percorso di formazione.
      </p>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <caption className={styles.caption}>
            Riepilogo delle tecnologie che sto approfondendo
          </caption>
          <thead>
            <tr>
              <th scope="col">Tecnologia</th>
              <th scope="col">Livello</th>
              <th scope="col">Area di utilizzo</th>
            </tr>
          </thead>

          <tbody>
            {technologies.map((technology) => (
              <tr key={technology.name}>
                <td>{technology.name}</td>
                <td>{technology.level}</td>
                <td>{technology.area}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Contenuto>
  );
}
