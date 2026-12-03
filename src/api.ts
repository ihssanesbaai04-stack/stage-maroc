// src/api.ts — Couche API PHP + MySQL (XAMPP) avec repli sur les données démo.
//
// Quand XAMPP tourne sur le PC (http://localhost/stage-maroc/api),
// les données viennent de la base MySQL : les offres, les candidatures
// et les statuts sont vraiment enregistrés et partagés.
// Sinon (aperçu publié, XAMPP éteint), chaque appel renvoie null
// et le site garde les données démo de src/data/offres.ts :
// il continue de fonctionner exactement comme avant.
import type { Candidature, Offre, PendingCompany, Reported, Status } from "./data/offres";

const API_BASE = "http://localhost/stage-maroc/api";

type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string };

/** Appel API qui renvoie null si XAMPP est éteint ou l'API injoignable. */
async function request<T>(path: string, init?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      ...init,
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ApiResult<T>;
    if (!json.ok) return null;
    return json.data;
  } catch {
    return null;
  }
}

export interface AdminData {
  stats: {
    offres: number;
    entreprises: number;
    candidatures: number;
    acceptees: number;
  };
  byDomain: { domain: string; count: number }[];
  pendingCompanies: PendingCompany[];
  reported: Reported[];
}

export const fetchOffres = () => request<Offre[]>("/offres.php");
export const fetchCandidatures = () =>
  request<Candidature[]>("/candidatures.php");

export const fetchAdmin = () => request<AdminData>("/admin.php");

export async function postCandidature(body: {
  offerId: number;
  name: string;
  email: string;
  phone: string;
  dispo: string;
  letter: string;
  cv: string;
}): Promise<Candidature | null> {
  return request<Candidature>("/candidatures.php", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function decideCandidature(
  id: number,
  status: Status
): Promise<boolean> {
  const data = await request<{ id: number }>("/candidature-statut.php", {
    method: "POST",
    body: JSON.stringify({ id, statut: status }),
  });
  return data !== null;
}

export async function publishOfferApi(
  o: Omit<Offre, "id" | "date" | "featured">
): Promise<Offre | null> {
  return request<Offre>("/offres.php", {
    method: "POST",
    body: JSON.stringify(o),
  });
}
