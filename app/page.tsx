import Hero from "../components/Hero";
import Competenze from "../components/Competenze";
import Obiettivi from "../components/Obiettivi";

export default function Home() {
  return (
    <>
      <Hero
        label="PORTFOLIO PERSONALE"
        title="Ciao, sono Salvatore."
        description="Sono appassionato di tecnologia e programmazione. Sto sviluppando le mie competenze per diventare sviluppatore di applicazioni web e mobile."
        links={[
          { href: "/chi-sono", label: "Scopri chi sono" },
          { href: "/tecnologie", label: "Le mie competenze" },
        ]}
      />

      <Competenze
        title="Le tecnologie che sto approfondendo"
        items={[
          { title: "HTML e CSS", description: "Struttura e stile delle pagine web." },
          { title: "JavaScript", description: "Logica e interattività delle applicazioni web." },
          { title: "TypeScript", description: "Tipizzazione del codice JavaScript." },
          { title: "React e Next.js", description: "Sviluppo di interfacce e applicazioni web." },
          { title: "React Native", description: "Sviluppo di applicazioni mobile." },
        ]}
        link={{ href: "/tecnologie", label: "Visualizza tutte le tecnologie" }}
      />

      <Obiettivi
        title="I miei obiettivi professionali"
        description="Il mio percorso per diventare sviluppatore di applicazioni web e mobile."
      />
    </>
  );
}
