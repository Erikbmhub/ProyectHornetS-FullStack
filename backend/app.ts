import path from "node:path";
import cookieParser from "cookie-parser";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";
import { checkConnection } from "./src/config/database.ts";
import { env } from "./src/config/env.ts";
import { openapi } from "./src/docs/openapi.ts";
import { errorHandler, notFound } from "./src/middlewares/errorHandler.ts";
import authRoutes from "./src/routes/auth.routes.ts";
import leadsRoutes from "./src/routes/leads.routes.ts";
import mapRoutes from "./src/routes/map.routes.ts";
import scanRoutes from "./src/routes/scan.routes.ts";
import usersRoutes from "./src/routes/users.routes.ts";

// Aquí solo se construye la aplicación. Arrancarla (listen) se hace en index.ts,
// así los tests pueden usar la aplicación sin abrir un puerto.
const app = express();

// Render pone un proxy delante: sin esto, el límite de intentos vería siempre la IP del proxy
app.set("trust proxy", env.trustProxy);

// Middlewares: se ejecutan en este orden con cada petición
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        // Las imágenes del mapa vienen de OpenStreetMap: es el único sitio externo permitido
        imgSrc: ["'self'", "data:", "https://tile.openstreetmap.org"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
      },
    },
  }),
);
// Durante los tests no se escribe el registro de peticiones para no ensuciar la salida
if (!env.isTest) {
  app.use(morgan("dev"));
}
// Lee el JSON del cuerpo (máximo 10 kB) y las cookies
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

// Ruta de comprobación: ¿vive el servidor y responde la base de datos?
app.get("/api/health", async (req, res) => {
  try {
    await checkConnection();
    res.json({ status: "ok", database: "connected" });
  } catch {
    res.status(500).json({ status: "error", database: "disconnected" });
  }
});

// Documentación interactiva de la API (Swagger), también en Render para que Ciber pueda probarla.
// Funciona con la misma política de seguridad (helmet) que el resto: no se desactiva nada.
app.use(
  "/api/docs",
  swaggerUi.serve,
  swaggerUi.setup(openapi, { customSiteTitle: "Documentación - hornet-app" }),
);

// Rutas de la API: cada grupo cuelga de su prefijo
app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/scan", scanRoutes);
app.use("/api/leads", leadsRoutes);
app.use("/api/map", mapRoutes);

// Cualquier otra dirección de /api no existe
app.use("/api", notFound);

// En producción, este mismo servidor entrega el frontend ya construido (frontend/dist).
// Así web y API comparten dirección: la cookie de sesión funciona y no hace falta CORS.
if (env.isProduction) {
  const frontendPath = path.resolve(import.meta.dirname, "../frontend/dist");
  app.use(express.static(frontendPath));
  // Cualquier ruta que no sea un archivo devuelve index.html y React decide qué pantalla mostrar
  app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
  });
}

// Siempre al final: primero "ruta no encontrada" y después el manejador de errores
app.use(notFound);
app.use(errorHandler);

export default app;
