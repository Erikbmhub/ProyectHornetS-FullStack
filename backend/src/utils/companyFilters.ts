// Valores que existen en la tabla "empresas" de Data Science.
// Los usan los validadores para rechazar filtros que no existen.

export const sectors = [
  "Comercio",
  "Construcción",
  "Educación, Sanidad y Servicios sociales",
  "Hostelería",
  "Industria",
  "Resto de servicios",
  "Transporte y Almacenamiento",
];

export const regions = [
  "Andalucía",
  "Aragón",
  "Asturias, Principado de",
  "Balears, Illes",
  "Canarias",
  "Cantabria",
  "Castilla y León",
  "Castilla-La Mancha",
  "Cataluña",
  "Comunitat Valenciana",
  "Extremadura",
  "Galicia",
  "Madrid, Comunidad de",
  "Murcia, Región de",
  "Navarra,Comunidad Foral de",
  "País Vasco",
  "Rioja, La",
];

// Proveedor de correo de la empresa
export const mailProviders = ["M365", "Google", "Otro"];

// Quién protege su correo. "Desconocido" = un competidor que no sabemos identificar.
export const protections = ["Ninguno", "Proofpoint", "Desconocido", "Hornetsecurity"];

// Filtros que se aplican sobre la tabla empresas (todos opcionales)
export interface CompanyFilters {
  sector?: string;
  ccaa?: string;
  mail?: string;
  protection?: string;
  nis2?: boolean;
}
