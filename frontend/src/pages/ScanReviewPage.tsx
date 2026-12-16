import { useParams } from "react-router-dom";
import StatusMessage from "../components/StatusMessage.tsx";
import { usePageTitle } from "../hooks/usePageTitle.ts";

// Paso 2 de Escanear (3b): datos de la empresa y señales de DNS.
// Se completa en el paso 5 del plan del frontend.
export default function ScanReviewPage() {
  const { domain = "" } = useParams();
  usePageTitle(`Revisión de ${domain}`);

  return (
    <section className="page">
      <h1>{domain}</h1>
      <StatusMessage type="info" title="En construcción">
        Aquí irán los datos de la empresa y sus señales de correo.
      </StatusMessage>
    </section>
  );
}
