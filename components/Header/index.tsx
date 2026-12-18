import type { HeaderProps } from "../../types/header";
import styles from "./Header.module.css";

export default function Header(props: HeaderProps) {
  const { title } = props;

  return (
    <header role="banner">
      <h1 className={styles.title}>{title}</h1>
    </header>
  );
}
