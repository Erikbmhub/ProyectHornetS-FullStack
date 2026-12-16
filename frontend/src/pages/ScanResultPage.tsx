import { useParams } from "react-router-dom";
import StatusMessage from "../components/StatusMessage.tsx";
import { usePageTitle } from "../hooks/usePageTitle.ts";

// Paso 3 de Escanear (3c): puntuación, productos y guardar el lead.
// Se completa en el paso 6 del plan del frontend.
export default function ScanResultPage() {
  const { domain = "" } = useParams();
  usePageTitle(`Resultado de ${domain}`);

  return (
    <section className="page">
      <h1>{domain}</h1>
      <StatusMessage type="info" title="En construcción">
        Aquí irán la puntuación del lead, los productos y el botón Guardar en Leads.
      </StatusMessage>
    </section>
  );
}
