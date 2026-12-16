// Preparación común de los tests.
// Se fijan las variables de entorno ANTES de cargar la aplicación (por eso el import es dinámico):
// - NODE_ENV=test: morgan no escribe el registro de peticiones.
// - DATABASE_URL apunta a un puerto vacío: estos tests NO usan la base de datos.
// - JWT_SECRET: clave solo para tests (no es un secreto real).
// - DS_*: valores falsos para que arranque; no se usan.
process.env.NODE_ENV = "test";
process.env.DATABASE_URL = "postgresql://test:test@localhost:1/test";
process.env.JWT_SECRET = "clave-solo-para-los-tests-0123456789-abcdef";
process.env.TRUST_PROXY = "0";
// Datos de Data Science falsos: los tests no se conectan a su base de datos ni a su API
process.env.DS_DATABASE_URL = "postgresql://test:test@localhost:1/test";
process.env.DS_API_KEY = "clave-solo-para-los-tests";

const appModule = await import("../app.ts");
export const app = appModule.default;
export const testJwtSecret = process.env.JWT_SECRET;
