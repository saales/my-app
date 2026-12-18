
"use client";

import { useState } from "react";
import Contatti from "../../components/Contatti";

export default function ContattiPage() {
  const [componentState, setComponentState] = useState(0);

  return (
    <Contatti
      name="Salvatore"
      email="salvatoreales0312@gmail.com"
      message="Vorrei ricevere maggiori informazioni."
      setState={setComponentState}
      internalState={componentState}
    />
  );
}
