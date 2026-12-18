"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./Menu.module.css";

export default function Menu() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  return (
    <nav
      className={styles.menu}
      aria-label="Navigazione principale"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          setIsOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <button
        ref={menuButtonRef}
        type="button"
        className={styles.toggle}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Chiudi menu" : "Apri menu"}
        aria-expanded={isOpen}
        aria-controls="menu-links"
      >
        <span></span>
        <span></span>
      </button>

      <div className={`${styles.links} ${isOpen ? styles.open : ""}`} id="menu-links">
        <Link
          href="/"
          className={`${styles.link} ${pathname === "/" ? styles.active : ""}`}
          onClick={() => setIsOpen(false)}
        >
          Home
        </Link>

        <Link
          href="/progetti"
          className={`${styles.link} ${pathname === "/progetti" ? styles.active : ""}`}
          onClick={() => setIsOpen(false)}
        >
          Progetti
        </Link>

        <Link
          href="/chi-sono"
          className={`${styles.link} ${pathname === "/chi-sono" ? styles.active : ""}`}
          onClick={() => setIsOpen(false)}
        >
          Chi Sono
        </Link>

        <Link
          href="/tecnologie"
          className={`${styles.link} ${pathname === "/tecnologie" ? styles.active : ""}`}
          onClick={() => setIsOpen(false)}
        >
          Le tecnologie che conosco
        </Link>

        <Link
          href="/contatti"
          className={`${styles.link} ${pathname === "/contatti" ? styles.active : ""}`}
          onClick={() => setIsOpen(false)}
        >
          Contattami
        </Link>
      </div>
    </nav>
  );
}
