import Contenuto from "../../components/Contenuto";
import ProgettoCard from "../../components/ProgettoCard";

export default function ProgettiPage() {
  return (
    <Contenuto title="I miei progetti">
      <p>
        In questa sezione presento alcuni progetti realizzati durante il mio
        percorso di apprendimento e sviluppo.
      </p>

      <ProgettoCard
        title="Customer Journey Dashboard"
        descriptions={[
          "Applicazione web progettata per monitorare il percorso dei clienti, organizzare le informazioni e visualizzare le principali metriche aziendali.",
          "Il progetto è attualmente in sviluppo e rappresenta un'esperienza pratica di progettazione e sviluppo software.",
        ]}
        technologies="React · JavaScript · Node.js · Database"
      />
    </Contenuto>
  );
}
