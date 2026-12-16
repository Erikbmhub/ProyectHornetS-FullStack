import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env.ts";
import { findCompanyByDomain, findModelRowByDomain } from "../models/companies.model.ts";
import { countActiveLeads, findLeadByDomain } from "../models/leads.model.ts";
import { scoreCompany } from "../models/prediction.model.ts";
import { buildProducts } from "../utils/leadScore.ts";
import { normalizeDomain } from "../utils/ssrfGuard.ts";

const notFoundMessage = "No tenemos datos de este dominio.";

// GET /api/scan/:domain → datos de la empresa y señales de DNS (pantalla 3b)
export async function getScan(req: Request, res: Response, next: NextFunction) {
  try {
    // Limpia el dominio (minúsculas, sin punto final) o responde 400 si no es válido
    const domain = normalizeDomain(String(req.params.domain));

    const company = await findCompanyByDomain(domain);
    if (!company) {
      return res.status(404).json({ message: notFoundMessage });
    }
    res.json({ company });
  } catch (error) {
    next(error);
  }
}

// GET /api/scan/:domain/prediction → puntuación, productos y estado del lead (pantalla 3c)
export async function getPrediction(req: Request, res: Response, next: NextFunction) {
  try {
    const domain = normalizeDomain(String(req.params.domain));
    const userId = req.user!.id;

    const row = await findModelRowByDomain(domain);
    if (!row) {
      return res.status(404).json({ message: notFoundMessage });
    }

    // La puntuación la calcula el modelo de Data (null si el DNS es desconocido)
    const score = await scoreCompany(row, domain);
    const lead = await findLeadByDomain(domain);
    const activeLeads = await countActiveLeads(userId);

    res.json({
      domain,
      score,
      compatibleM365: row.proveedor_correo === "M365",
      products: buildProducts(row),
      // Si alguien ya la tiene: si es mía, de quién es, su estado y la puntuación con la que se guardó
      lead: lead
        ? {
            id: lead.id,
            mine: lead.userId === userId,
            ownerEmail: lead.ownerEmail,
            status: lead.status,
            score: lead.score,
          }
        : null,
      activeLeads,
      maxActiveLeads: env.maxActiveLeads,
    });
  } catch (error) {
    next(error);
  }
}
