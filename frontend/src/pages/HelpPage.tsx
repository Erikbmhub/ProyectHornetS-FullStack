import StatusMessage from "../components/StatusMessage.tsx";
import { usePageTitle } from "../hooks/usePageTitle.ts";

// Ayuda (pantalla 5): guía en 4 pasos y preguntas frecuentes.
// Se completa en el paso 11 del plan del frontend.
export default function HelpPage() {
  usePageTitle("Ayuda");

  return (
    <section className="page">
      <h1>Ayuda</h1>
      <StatusMessage type="info" title="En construcción">
        Aquí irán la guía de uso y las preguntas frecuentes.
      </StatusMessage>
    </section>
  );
}
