import type { ProgettoCardProps } from "../../types/progetto-card";
import styles from "./ProgettoCard.module.css";

export default function ProgettoCard(props: ProgettoCardProps) {
  const { title, descriptions, technologies } = props;

  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{title}</h3>

      {descriptions.map((text) => (
        <p key={text} className={styles.text}>
          {text}
        </p>
      ))}

      <span className={styles.technologies}>{technologies}</span>
    </article>
  );
}
