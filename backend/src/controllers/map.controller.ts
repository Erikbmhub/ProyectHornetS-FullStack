import type { NextFunction, Request, Response } from "express";
import { matchedData } from "express-validator";
import { countByZone, findCompaniesByDomains } from "../models/companies.model.ts";
import { findAllLeads } from "../models/leads.model.ts";
import type { CompanyFilters } from "../utils/companyFilters.ts";

// GET /api/map/heat → cuántas empresas cumplen los filtros en cada zona (mapa de calor)
export async function getHeat(req: Request, res: Response, next: NextFunction) {
  try {
    const filters = matchedData(req, { locations: ["query"] }) as CompanyFilters;
    const zones = await countByZone(filters);
    res.json({ zones });
  } catch (error) {
    next(error);
  }
}

// GET /api/map/leads → los leads como puntos encima del mapa (míos y de otros)
export async function getMapLeads(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.user!.id;
    const leads = await findAllLeads();
    const companies = await findCompaniesByDomains(leads.map((lead) => lead.domain));
    const companyByDomain = new Map(companies.map((company) => [company.domain, company]));

    const points = leads
      .map((lead) => {
        const company = companyByDomain.get(lead.domain);
        return {
          domain: lead.domain,
          lat: company?.lat ?? null,
          lon: company?.lon ?? null,
          mine: lead.userId === userId,
          status: lead.status,
        };
      })
      // Sin coordenadas no se puede pintar
      .filter((point) => point.lat !== null && point.lon !== null);

    res.json({ leads: points });
  } catch (error) {
    next(error);
  }
}
