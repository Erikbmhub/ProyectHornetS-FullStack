import { request } from "./apiClient.ts";

// El servidor determina el propietario y calcula la puntuación.
export function saveLead(domain: string) {
  return request("/api/leads", { method: "POST", body: { domain } });
}

export function claimLead(id: number) {
  return request(`/api/leads/${id}/claim`, { method: "POST" });
}
