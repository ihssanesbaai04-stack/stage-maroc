import type { Candidature, Offre, Status } from "../data/offres";
import { STATUS_LABELS, companyColor, fmtDate, initials } from "../data/offres";

interface Props {
  candidatures: Candidature[];
  offers: Offre[];
  onDetail: (id: number) => void;
  onGoOffers: () => void;
}

function Progress({ status }: { status: Status }) {
  if (status === "acceptee")
    return (
      <>
        <div className="progress">
          <i className="done"></i>
          <i className="done"></i>
          <i className="ok"></i>
        </div>
        <div className="plabels">
          <span>Envoyée</span>
          <span>En étude</span>
          <span>Acceptée 🎉</span>
        </div>
      </>
    );
  if (status === "refusee")
    return (
      <>
        <div className="progress">
          <i className="done"></i>
          <i className="done"></i>
          <i className="bad"></i>
        </div>
        <div className="plabels">
          <span>Envoyée</span>
          <span>En étude</span>
          <span>Refusée</span>
        </div>
      </>
    );
  return (
    <>
      <div className="progress">
        <i className="done"></i>
        <i className="done"></i>
        <i></i>
      </div>
      <div className="plabels">
        <span>Envoyée</span>
        <span>En étude</span>
        <span>Décision</span>
      </div>
    </>
  );
}

export default function MyApplications({ candidatures, offers, onDetail, onGoOffers }: Props) {
  const mine = candidatures.filter((c) => c.mine);
  return (
    <div className="wrap">
      <div className="page-head">
        <h1>Mes candidatures</h1>
        <p>
          Suis l'état de chaque demande. Quand une entreprise accepte ou refuse depuis
          son espace, le statut se met à jour ici immédiatement.
        </p>
      </div>
      <div style={{ height: 16 }}></div>
      <div id="candList">
      {mine.map((c) => {
        const o = offers.find((x) => x.id === c.offerId);
        if (!o) return null;
        return (
          <div key={c.id} className="card cand">
            <div className="logo" style={{ background: companyColor(o.company) }}>
              {initials(o.company)}
            </div>
            <div className="info">
              <h3>{o.title}</h3>
              <p>
                {o.company} · {o.city} · envoyée le {fmtDate(c.date)} · CV : {c.cv}
              </p>
              <Progress status={c.status} />
            </div>
            <span className={"badge " + c.status}>{STATUS_LABELS[c.status]}</span>
            <button className="btn btn-soft btn-sm" onClick={() => onDetail(o.id)}>
              Voir l'offre
            </button>
          </div>
        );
      })}
      </div>
      {mine.length === 0 && (
        <div className="card empty">
          <b>Tu n'as pas encore postulé</b>
          Parcours les offres et envoie ta première candidature.
          <div style={{ marginTop: 14 }}>
            <button className="btn btn-primary" onClick={onGoOffers}>
              Voir les offres
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
