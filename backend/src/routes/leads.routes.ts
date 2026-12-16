import { Router } from "express";
import { addLead, claimFinishedLead, listLeads, updateLeadStatus } from "../controllers/leads.controller.ts";
import { predictionLimiter } from "../middlewares/predictionLimiter.ts";
import { validateFields } from "../middlewares/validateFields.ts";
import { verifyToken } from "../middlewares/verifyToken.ts";
import {
  validateCreateLead,
  validateLeadId,
  validateListLeads,
  validateStatus,
} from "../validators/leads.validators.ts";

// Leads: todas las rutas exigen sesión (vendedores y administradores)
const leadsRoutes = Router();

leadsRoutes.use(verifyToken);

leadsRoutes.get("/", validateListLeads, validateFields, listLeads);
// Guardar y asignarse piden la puntuación a la API de Data: comparten el límite de predicciones
leadsRoutes.post("/", predictionLimiter, validateCreateLead, validateFields, addLead);
leadsRoutes.patch("/:id/status", validateLeadId, validateStatus, validateFields, updateLeadStatus);
leadsRoutes.post("/:id/claim", predictionLimiter, validateLeadId, validateFields, claimFinishedLead);

export default leadsRoutes;
