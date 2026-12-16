import pg from "pg";
import { env } from "./env.ts";

// pg está escrito en CommonJS: lo importamos entero y sacamos Pool
const { Pool } = pg;

// Grupo de conexiones reutilizables con la base de datos.
// Los modelos importan este objeto para hacer consultas SQL.
export const pool = new Pool({
  connectionString: env.databaseUrl,
  // Solo hace falta cifrar al conectarse desde fuera de Render (DATABASE_SSL=true)
  ssl: env.databaseSsl ? { rejectUnauthorized: false } : false,
});

// Segunda conexión: la base de datos de Data Science (tabla empresas).
// Solo la LEEMOS: los modelos que la usan hacen únicamente SELECT.
// Está en Render y se entra desde fuera, así que la conexión va siempre cifrada.
export const dsPool = new Pool({
  connectionString: env.dsDatabaseUrl,
  ssl: { rejectUnauthorized: false },
});

// Consulta mínima para saber si la base de datos responde (ruta /api/health)
export async function checkConnection(): Promise<void> {
  try {
    await pool.query("SELECT 1");
  } catch (error) {
    console.error("Error en checkConnection:", (error as Error).message);
    throw error;
  }
}
