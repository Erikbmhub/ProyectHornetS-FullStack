import { env } from "../config/env.ts";
import { HttpError } from "../utils/httpError.ts";
import {
  buildModelInput,
  hasUnknownDns,
  isSuspiciousScore,
  toScore,
  type CompanyModelRow,
} from "../utils/leadScore.ts";

// Habla con la API del modelo predictivo de Data Science (POST /predict).
// La clave va en la cabecera X-API-Key y vive solo en el .env del backend.

// Render tarda hasta un minuto en despertar la API la primera vez: esperamos hasta 90 s
const timeoutMs = 90_000;

const unavailable = "El análisis no está disponible ahora mismo. Inténtalo en unos minutos.";

// Devuelve la puntuación del lead de 0 a 100
export async function getLeadScore(row: CompanyModelRow, domain: string): Promise<number> {
  try {
    let response: Response;
    try {
      response = await fetch(`${env.dsApiUrl}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-API-Key": env.dsApiKey },
        body: JSON.stringify(buildModelInput(row)),
        signal: AbortSignal.timeout(timeoutMs),
      });
    } catch (error) {
      // No respondió a tiempo o no se pudo conectar
      console.error("La API de Data no responde:", (error as Error).message);
      throw new HttpError(503, unavailable);
    }

    if (!response.ok) {
      // 401 = clave mal puesta; 422 = datos mal preparados. Al vendedor no le damos detalles.
      console.error(`La API de Data respondió ${response.status} para ${domain}:`, await response.text());
      throw new HttpError(503, unavailable);
    }

    const data = (await response.json()) as { lead_score?: unknown };
    if (typeof data.lead_score !== "number") {
      console.error("La API de Data no devolvió un lead_score numérico para", domain);
      throw new HttpError(503, unavailable);
    }

    if (isSuspiciousScore(data.lead_score)) {
      console.warn("Puntuación fuera de rango:", data.lead_score, domain);
    }
    return toScore(data.lead_score);
  } catch (error) {
    if (!(error instanceof HttpError)) {
      console.error("Error en getLeadScore:", (error as Error).message);
    }
    throw error;
  }
}

// Puntuación de una empresa, o null si no se pudo leer su DNS:
// en ese caso el modelo no acepta sus datos y ni siquiera lo llamamos
export async function scoreCompany(row: CompanyModelRow, domain: string): Promise<number | null> {
  try {
    if (hasUnknownDns(row)) return null;
    return await getLeadScore(row, domain);
  } catch (error) {
    throw error;
  }
}
