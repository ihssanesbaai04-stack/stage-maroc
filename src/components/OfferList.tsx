import { useMemo, useState } from "react";
import type { Offre } from "../data/offres";
import { CITIES, DOMAINS } from "../data/offres";
import OfferCard from "./OfferCard";

interface Props {
  offers: Offre[];
  favorites: Set<number>;
  initialQ: string;
  initialDomain: string;
  initialCity: string;
  onToggleFav: (id: number) => void;
  onDetail: (id: number) => void;
}

type Sort = "recent" | "salary-desc" | "salary-asc" | "duration";

export default function OfferList({
  offers,
  favorites,
  initialQ,
  initialDomain,
  initialCity,
  onToggleFav,
  onDetail,
}: Props) {
  const [q, setQ] = useState(initialQ);
  const [domain, setDomain] = useState(initialDomain);
  const [city, setCity] = useState(initialCity);
  const [type, setType] = useState("");
  const [sort, setSort] = useState<Sort>("recent");

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const filtered = offers.filter((o) => {
      const hay = (o.title + " " + o.company + " " + o.skills.join(" ")).toLowerCase();
      return (
        (!needle || hay.includes(needle)) &&
        (!domain || o.domain === domain) &&
        (!city || o.city === city) &&
        (!type || o.type === type)
      );
    });
    const sorted = [...filtered];
    if (sort === "salary-desc") sorted.sort((a, b) => b.salary - a.salary);
    else if (sort === "salary-asc") sorted.sort((a, b) => a.salary - b.salary);
    else if (sort === "duration")
      sorted.sort((a, b) => parseInt(a.duration) - parseInt(b.duration));
    else sorted.sort((a, b) => b.date.localeCompare(a.date));
    return sorted;
  }, [offers, q, domain, city, type, sort]);

  const reset = () => {
    setQ("");
    setDomain("");
    setCity("");
    setType("");
    setSort("recent");
  };

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>Offres de stage</h1>
        <p>
          Recherche par mot-clé, puis affine avec les filtres. Clique sur une offre
          pour voir le détail complet.
        </p>
      </div>
      <form
        className="card filters"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="field">
          <label className="f" htmlFor="f-q">
            Recherche
          </label>
          <input
            className="in"
            id="f-q"
            type="search"
            placeholder="Titre, entreprise, compétence…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="field">
          <label className="f" htmlFor="f-domain">
            Domaine
          </label>
          <select
            className="in"
            id="f-domain"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
          >
            <option value="">Tous les domaines</option>
            {DOMAINS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label className="f" htmlFor="f-city">
            Ville
          </label>
          <select
            className="in"
            id="f-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option value="">Toutes les villes</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label className="f" htmlFor="f-type">
            Type
          </label>
          <select
            className="in"
            id="f-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">Tous les types</option>
            <option>Présentiel</option>
            <option>Hybride</option>
            <option>Télétravail</option>
          </select>
        </div>
        <button className="btn btn-ghost" type="button" onClick={reset}>
          Réinitialiser
        </button>
      </form>
      <div className="results-line">
        <span>
          <b id="resCount">{list.length}</b> offre(s) trouvée(s)
        </span>
        <label style={{ fontWeight: 700, fontSize: ".9rem" }}>
          Trier :
          <select
            className="in"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            style={{ width: "auto", display: "inline-block", padding: "7px 10px", marginLeft: 6 }}
          >
            <option value="recent">Plus récentes</option>
            <option value="salary-desc">Gratification ↓</option>
            <option value="salary-asc">Gratification ↑</option>
            <option value="duration">Durée</option>
          </select>
        </label>
      </div>
      <div className="offers-grid">
        {list.map((o) => (
          <OfferCard
            key={o.id}
            offre={o}
            isFav={favorites.has(o.id)}
            onToggleFav={onToggleFav}
            onDetail={onDetail}
          />
        ))}
      </div>
      {list.length === 0 && (
        <div className="card empty">
          <b>Aucune offre ne correspond à ta recherche</b>
          Essaie un autre mot-clé, ou réinitialise les filtres pour voir toutes les
          offres.
        </div>
      )}
    </div>
  );
}
