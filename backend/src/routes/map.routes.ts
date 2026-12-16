import { Router } from "express";
import { getHeat, getMapLeads } from "../controllers/map.controller.ts";
import { validateFields } from "../middlewares/validateFields.ts";
import { verifyToken } from "../middlewares/verifyToken.ts";
import { companyFilterRules } from "../validators/leads.validators.ts";

// Datos del mapa: todas las rutas exigen sesión
const mapRoutes = Router();

mapRoutes.use(verifyToken);

mapRoutes.get("/heat", companyFilterRules, validateFields, getHeat);
mapRoutes.get("/leads", getMapLeads);

export default mapRoutes;
