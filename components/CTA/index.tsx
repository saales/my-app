"use client";

import type { CTAProps } from "../../types/cta";
import styles from "./CTA.module.css";

export default function CTA(props: CTAProps) {
  const { onClick, label, type = "button", disabled } = props;

  return (
    <button
      type={type}
      className={styles.button}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
}
