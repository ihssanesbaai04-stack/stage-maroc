import type { Offre } from "../data/offres";
import { companyColor, fmtDate, initials } from "../data/offres";

interface Props {
  offre: Offre;
  alreadyApplied: boolean;
  isFav: boolean;
  onBack: () => void;
  onApply: () => void;
  onToggleFav: (id: number) => void;
  onViewCandidatures: () => void;
}

export default function OfferDetail({
  offre,
  alreadyApplied,
  isFav,
  onBack,
  onApply,
  onToggleFav,
  onViewCandidatures,
}: Props) {
  return (
    <div className="wrap" style={{ paddingTop: 22 }}>
      <button className="backlink" onClick={onBack}>
        ← Retour aux offres
      </button>
      <div className="detail-grid">
        <div className="card detail-main">
          <div className="top" style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div
              className="logo"
              style={{ width: 58, height: 58, fontSize: "1.2rem", background: companyColor(offre.company) }}
            >
              {initials(offre.company)}
            </div>
            <div>
              <h1 style={{ fontSize: "1.45rem", margin: 0, lineHeight: 1.25 }}>
                {offre.title}
              </h1>
              <div className="co" style={{ color: "var(--ink-soft)", fontWeight: 700 }}>
                {offre.company} · {offre.city}
              </div>
            </div>
          </div>
          <div className="meta" style={{ marginTop: 14 }}>
            <span className="chip blue">{offre.domain}</span>
            <span className="chip">{offre.type}</span>
            <span className="chip">{offre.duration}</span>
            <span className="chip">Publiée le {fmtDate(offre.date)}</span>
          </div>
          <h2>Présentation</h2>
          <p style={{ color: "var(--ink-soft)", margin: 0 }}>{offre.desc}</p>
          <h2>Missions du stagiaire</h2>
          <ul>
            {offre.missions.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <h2>Compétences demandées</h2>
          <div className="skills">
            {offre.skills.map((s) => (
              <span key={s} className="chip blue">
                {s}
              </span>
            ))}
          </div>
          <h2>Profil recherché</h2>
          <p style={{ color: "var(--ink-soft)", margin: 0 }}>{offre.profile}</p>
        </div>
        <aside className="card side">
          <h3 style={{ margin: "0 0 8px" }}>Résumé de l'offre</h3>
          <div className="row">
            <span>Entreprise</span>
            <b>{offre.company}</b>
          </div>
          <div className="row">
            <span>Ville</span>
            <b>{offre.city}</b>
          </div>
          <div className="row">
            <span>Domaine</span>
            <b>{offre.domain}</b>
          </div>
          <div className="row">
            <span>Type</span>
            <b>{offre.type}</b>
          </div>
          <div className="row">
            <span>Durée</span>
            <b>{offre.duration}</b>
          </div>
          <div className="row">
            <span>Gratification</span>
            <b style={{ color: "var(--blue)" }}>
              {offre.salary.toLocaleString("fr-FR")} DH / mois
            </b>
          </div>
          <div style={{ marginTop: 18, display: "grid", gap: 8 }}>
            {alreadyApplied ? (
              <button className="btn btn-soft" onClick={onViewCandidatures}>
                ✓ Déjà postulé — voir ma candidature
              </button>
            ) : (
              <button className="btn btn-primary" onClick={onApply}>
                Postuler à cette offre
              </button>
            )}
            <button className="btn btn-ghost" onClick={() => onToggleFav(offre.id)}>
              {isFav ? "♥ Dans tes favoris" : "♡ Ajouter aux favoris"}
            </button>
          </div>
          <p style={{ fontSize: ".82rem", color: "var(--ink-soft)", margin: "14px 0 0" }}>
            Réponse habituelle de l'entreprise : sous 7 jours.
          </p>
        </aside>
      </div>
    </div>
  );
}
