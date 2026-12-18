import type { ContenutoProps } from "../../types/contenuto";
import styles from "./Contenuto.module.css";

export default function Contenuto(props: ContenutoProps) {
  const { id, title, children } = props;

  return (
    <section id={id} className={styles.contenuto}>
      {title && <h2 className={styles.title}>{title}</h2>}
      {children}
    </section>
  );
}
