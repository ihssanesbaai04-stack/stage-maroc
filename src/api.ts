// src/api.ts — Couche API PHP + MySQL avec repli sur les données démo.
//
// L'adresse de l'API se règle avec la variable VITE_API_URL
// (fichier .env, voir .env.example) :
//   - en local avec XAMPP (valeur par défaut si .env est absent) :
//       http://localhost/stage-maroc/api
//   - en ligne, quand le site et l'API sont sur le MÊME domaine
//     (recommandé : tout sur InfinityFree) :
//       /api
//   - en ligne, quand l'API est sur un AUTRE domaine que le site :
//       https://ton-domaine.com/api
// Attention : cette valeur est figée au moment du « build »
// (npm run build). Après l'avoir changée, il faut refaire le build.
//
// Si l'API est injoignable, chaque appel renvoie null et le site
// garde les données démo de src/data/offres.ts :
// il continue de fonctionner exactement comme avant.
import type { Candidature, Offre, PendingCompany, Reported, Status } from "./data/offres";

const API_BASE =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ||
  "http://localhost/stage-maroc/api";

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
