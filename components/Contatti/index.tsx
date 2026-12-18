"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import CTA from "../CTA";
import Contenuto from "../Contenuto";
import styles from "./Contatti.module.css";
import type { ContattiProps } from "../../types/contatti";

export default function Contatti(props: ContattiProps) {
  const { name, email, message, setState, internalState } = props;

  const [nome, setNome] = useState(name);
  const [emailValue, setEmailValue] = useState(email);
  const [messaggio, setMessaggio] = useState(message);

  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (nome.trim().length < 3) {
      setError("Il nome deve contenere almeno 3 caratteri.");
      setErrorField("nome");
      return;
    }

    if (messaggio.trim().length < 10) {
      setError("Il messaggio deve contenere almeno 10 caratteri.");
      setErrorField("messaggio");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue.trim())) {
      setError("Inserisci un indirizzo email valido.");
      setErrorField("email");
      return;
    }

    setError("");
    setErrorField("");

    console.log("Nome:", nome);
    console.log("Email:", emailValue);
    console.log("Messaggio:", messaggio);

    setState(1);
  };

  const handleCancel = () => {
    setNome(name);
    setEmailValue(email);
    setMessaggio(message);
    setError("");
    setErrorField("");
    setState(0);
  };

  return (
    <Contenuto
      id="contatti"
      title={internalState === 0 ? "Contattami" : undefined}
    >
      {internalState === 0 && (
        <>
          <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.label} htmlFor="name">Nome:</label>
            <input
              type="text"
              id="name"
              aria-invalid={errorField === "nome"}
              aria-describedby={
                errorField === "nome" ? "form-error" : undefined
              }
              value={nome}
              className={`${styles.input} ${errorField === "nome" ? styles.inputError : ""}`}
              onChange={(event) => {
                setNome(event.target.value);
                setError("");
                setErrorField("");
              }}
              required
              minLength={3}
            />

            <label className={styles.label} htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              aria-invalid={errorField === "email"}
              aria-describedby={
                errorField === "email" ? "form-error" : undefined
              }
              value={emailValue}
              className={`${styles.input} ${errorField === "email" ? styles.inputError : ""}`}
              onChange={(event) => {
                setEmailValue(event.target.value);
                setError("");
                setErrorField("");
              }}
              required
            />

            <label className={styles.label} htmlFor="message">Messaggio:</label>
            <textarea
              id="message"
              aria-invalid={errorField === "messaggio"}
              aria-describedby={
                errorField === "messaggio" ? "form-error" : undefined
              }
              value={messaggio}
              maxLength={500}
              className={`${styles.textarea} ${errorField === "messaggio" ? styles.inputError : ""}`}
              onChange={(event) => {
                setMessaggio(event.target.value);
                setError("");
                setErrorField("");
              }}
              required
              minLength={10}
            />

            <p className={styles.counter}>
              {messaggio.length}/500 caratteri
            </p>

            {error && (
              <p id="form-error" role="alert" className={styles.error}>
                {error}
              </p>
            )}

            <CTA type="submit" label="Invia" />
          </form>
        </>
      )}

      {internalState === 1 && (
        <div className={styles.conferma}>
          <h2 className={styles.confermaTitle}>Simulazione completata!</h2>
          <p className={styles.confermaText}>
            I dati sono stati verificati correttamente. Questa è una simulazione
            del modulo di contatto.
          </p>
          <CTA label="Torna al modulo" onClick={handleCancel} />
        </div>
      )}
    </Contenuto>
  );
}
