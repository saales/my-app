import Link from "next/link";
import type { HeroProps } from "../../types/hero";
import styles from "./Hero.module.css";

export default function Hero(props: HeroProps) {
  const { label, title, description, links } = props;

  return (
    <section className={styles.hero}>
      <p className={styles.label}>{label}</p>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>

      <div className={styles.links}>
        {links.map((link) => (
          <Link key={link.href} href={link.href} className={styles.link}>
            {link.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
