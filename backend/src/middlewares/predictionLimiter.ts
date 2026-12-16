import { rateLimit } from "express-rate-limit";

// Cada predicción llama a la API de Data Science. Para que nadie la sature pulsando sin parar,
// cada usuario puede pedir como máximo 30 predicciones por minuto.
// Va siempre DESPUÉS de verifyToken: cuenta por usuario (no por IP), porque ya sabemos quién es.
export const predictionLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 30,
  keyGenerator: (req) => `user-${req.user?.id}`,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { message: "Has hecho demasiados análisis seguidos. Espera un minuto y vuelve a probar." },
});
