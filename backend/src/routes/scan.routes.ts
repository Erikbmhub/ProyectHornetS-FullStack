import { Router } from "express";
import { getPrediction, getScan } from "../controllers/scan.controller.ts";
import { predictionLimiter } from "../middlewares/predictionLimiter.ts";
import { verifyToken } from "../middlewares/verifyToken.ts";

// Escaneo de una empresa por su dominio: todas las rutas exigen sesión
const scanRoutes = Router();

scanRoutes.use(verifyToken);

scanRoutes.get("/:domain", getScan);
// Llama a la API de Data: máximo 30 por minuto y usuario
scanRoutes.get("/:domain/prediction", predictionLimiter, getPrediction);

export default scanRoutes;
