import type { Offre } from "../data/offres";
import { companyColor, initials } from "../data/offres";

interface Props {
  offre: Offre;
  isFav: boolean;
  onToggleFav: (id: number) => void;
  onDetail: (id: number) => void;
}

export default function OfferCard({ offre, isFav, onToggleFav, onDetail }: Props) {
  return (
    <article className="card offer">
      <div className="top">
        <div className="logo" style={{ background: companyColor(offre.company) }}>
          {initials(offre.company)}
        </div>
        <div>
          <h3>{offre.title}</h3>
          <div className="co">
            {offre.company} · {offre.city}
          </div>
        </div>
      </div>
      <div className="meta">
        <span className="chip blue">{offre.domain}</span>
        <span className="chip">{offre.type}</span>
        <span className="chip">{offre.duration}</span>
      </div>
      <p className="desc">{offre.desc}</p>
      <div className="foot">
        <span className="salary">
          {offre.salary.toLocaleString("fr-FR")} DH{" "}
          <small style={{ color: "var(--ink-soft)", fontWeight: 600 }}>/ mois</small>
        </span>
        <span style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <button
            className={isFav ? "fav on" : "fav"}
            onClick={() => onToggleFav(offre.id)}
            aria-label="Ajouter aux favoris"
          >
            {isFav ? "♥" : "♡"}
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => onDetail(offre.id)}>
            Voir le détail
          </button>
        </span>
      </div>
    </article>
  );
}
