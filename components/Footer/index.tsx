
"use client";

import { useEffect, useState } from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
   <footer className={styles.footer} aria-label="Informazioni legali">
      <p className={styles.text}>
        © {year ?? ""} Portfolio personale. Tutti i diritti riservati.
      </p>
    </footer>
  );
}
