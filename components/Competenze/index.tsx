import Link from "next/link";
import type { CompetenzeProps } from "../../types/competenze";
import styles from "./Competenze.module.css";

export default function Competenze(props: CompetenzeProps) {
  const { title, items, link } = props;

  return (
    <section className={styles.competenze}>
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.grid}>
        {items.map((item) => (
          <article key={item.title} className={styles.card}>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardText}>{item.description}</p>
          </article>
        ))}
      </div>

      <Link href={link.href} className={styles.link}>
        {link.label}
      </Link>
    </section>
  );
}
