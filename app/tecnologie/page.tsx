
import Tecnologie from "../../components/Tecnologie";

export default function TecnologiePage() {
  return (
    <Tecnologie
      technologies={[
        {
          name: "HTML",
          level: "Base",
          area: "Struttura delle pagine web",
        },
        {
          name: "CSS",
          level: "Base",
          area: "Stile e impaginazione delle pagine web",
        },
        {
          name: "JavaScript",
          level: "Base",
          area: "Interattività e logica delle applicazioni web",
        },
        {
          name: "TypeScript",
          level: "Base",
          area: "Tipizzazione e sviluppo di applicazioni JavaScript",
        },
        {
          name: "React",
          level: "Base",
          area: "Sviluppo di interfacce utente tramite componenti",
        },
        {
          name: "Next.js",
          level: "Base",
          area: "Sviluppo di applicazioni web basate su React",
        },
      ]}
    />
  );
}
