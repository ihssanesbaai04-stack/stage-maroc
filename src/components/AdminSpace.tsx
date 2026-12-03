import type { Candidature, Offre, PendingCompany, Reported } from "../data/offres";
import { DOMAINS, STATUS_LABELS, companyColor, fmtDate, initials } from "../data/offres";

interface Props {
  offers: Offre[];
  candidatures: Candidature[];
  pendingCompanies: PendingCompany[];
  reported: Reported[];
  onValidateCompany: (index: number) => void;
  onIgnoreReport: (index: number) => void;
  onRemoveOffer: (index: number) => void;
}

export default function AdminSpace({
  offers,
  candidatures,
  pendingCompanies,
  reported,
  onValidateCompany,
  onIgnoreReport,
  onRemoveOffer,
}: Props) {
  const counts = DOMAINS.map((d) => ({
    name: d,
    n: offers.filter((o) => o.domain === d).length,
  }));
  const max = Math.max(1, ...counts.map((c) => c.n));
  const companies = new Set(offers.map((o) => o.company)).size + pendingCompanies.length;

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>Espace administrateur</h1>
        <p>
          Vue d'ensemble de la plateforme : chiffres en direct, entreprises à valider
          et offres signalées.
        </p>
      </div>
      <div style={{ height: 16 }}></div>
      <div className="kpis">
        <div className="card kpi">
          <b>{offers.length}</b>
          <span>Offres publiées</span>
        </div>
        <div className="card kpi">
          <b>{companies}</b>
          <span>Entreprises inscrites</span>
        </div>
        <div className="card kpi">
          <b>{candidatures.length}</b>
          <span>Candidatures totales</span>
        </div>
        <div className="card kpi">
          <b>{candidatures.filter((c) => c.status === "acceptee").length}</b>
          <span>Candidatures acceptées</span>
        </div>
      </div>
      <div className="admin-grid">
        <div className="card bars">
          <h3 style={{ margin: "0 0 16px" }}>Offres par domaine</h3>
          {counts.map((c) => (
            <div key={c.name} className="bar-row">
              <span>{c.name}</span>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ width: Math.round((c.n / max) * 100) + "%" }}
                ></div>
              </div>
              <span>{c.n}</span>
            </div>
          ))}
        </div>
        <div>
          <div className="card" style={{ padding: 20, marginBottom: 18 }}>
            <h3 style={{ margin: "0 0 6px" }}>Entreprises en attente de validation</h3>
            {pendingCompanies.length ? (
              pendingCompanies.map((c, i) => (
                <div key={c.name} className="listrow">
                  <div className="logo" style={{ background: companyColor(c.name) }}>
                    {initials(c.name)}
                  </div>
                  <div className="grow">
                    <b>{c.name}</b>
                    <span>
                      {c.sector} · {c.city}
                    </span>
                  </div>
                  <button className="btn btn-ok btn-sm" onClick={() => onValidateCompany(i)}>
                    Valider
                  </button>
                </div>
              ))
            ) : (
              <p style={{ color: "var(--ink-soft)", margin: "8px 0" }}>
                Aucune entreprise en attente 🎉
              </p>
            )}
          </div>
          <div className="card" style={{ padding: 20 }}>
            <h3 style={{ margin: "0 0 6px" }}>Offres signalées</h3>
            {reported.length ? (
              reported.map((r, i) => {
                const o = offers.find((x) => x.id === r.offerId);
                if (!o) return null;
                return (
                  <div key={i} className="listrow">
                    <div className="grow">
                      <b>{o.title}</b>
                      <span>{r.reason}</span>
                    </div>
                    <button className="btn btn-bad btn-sm" onClick={() => onRemoveOffer(i)}>
                      Retirer
                    </button>
                    <button className="btn btn-soft btn-sm" onClick={() => onIgnoreReport(i)}>
                      Ignorer
                    </button>
                  </div>
                );
              })
            ) : (
              <p style={{ color: "var(--ink-soft)", margin: "8px 0" }}>
                Aucun signalement en cours.
              </p>
            )}
          </div>
        </div>
      </div>
      <div className="card" style={{ padding: 22, marginTop: 18 }}>
        <h3 style={{ margin: "0 0 10px" }}>Dernières candidatures sur la plateforme</h3>
        {candidatures.slice(0, 6).map((c) => {
          const o = offers.find((x) => x.id === c.offerId);
          if (!o) return null;
          return (
            <div key={c.id} className="listrow">
              <div className="grow">
                <b>
                  {c.candidate} → {o.title}
                </b>
                <span>
                  {o.company} · {fmtDate(c.date)}
                </span>
              </div>
              <span className={"badge " + c.status}>{STATUS_LABELS[c.status]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
