import type { Candidature, Offre } from "../data/offres";
import { DOMAINS, STEPS } from "../data/offres";
import OfferCard from "./OfferCard";
import SearchBar from "./SearchBar";

interface Props {
  offers: Offre[];
  candidatures: Candidature[];
  pendingCount: number;
  favorites: Set<number>;
  onToggleFav: (id: number) => void;
  onDetail: (id: number) => void;
  onSearch: (q: string, domain: string, city: string) => void;
  onGoOffers: () => void;
  onGoCompany: () => void;
  onDomain: (domain: string) => void;
}

export default function Home({
  offers,
  candidatures,
  pendingCount,
  favorites,
  onToggleFav,
  onDetail,
  onSearch,
  onGoOffers,
  onGoCompany,
  onDomain,
}: Props) {
  const featured = offers.filter((o) => o.featured).slice(0, 3);
  const featuredList = featured.length ? featured : offers.slice(0, 3);
  const companies = new Set(offers.map((o) => o.company)).size + pendingCount;
  const cities = new Set(offers.map((o) => o.city)).size;

  return (
    <>
      <div className="hero">
        <div className="wrap">
          <div>
            <h1>
              Trouve ton stage au <span className="hl">Maroc</span>, lance ta carrière.
            </h1>
            <p className="lead">
              Des offres de stage vérifiées dans les plus grandes villes du Royaume :
              développement, marketing, design, finance… Postule en quelques minutes
              avec ton CV.
            </p>
          </div>
          <div className="hero-photo">
            <img
              src="assets/hero.jpg"
              alt="Jeunes professionnels travaillant ensemble autour d'ordinateurs portables dans un bureau moderne"
            />
          </div>
        </div>
        <div className="wrap solo">
          <SearchBar onSearch={onSearch} />
          <div className="stats">
            <div className="stat">
              <b>{offers.length}</b>
              <span>offres actives</span>
            </div>
            <div className="stat">
              <b>{companies}</b>
              <span>entreprises partenaires</span>
            </div>
            <div className="stat">
              <b>{cities}</b>
              <span>villes couvertes</span>
            </div>
            <div className="stat">
              <b>{candidatures.length}</b>
              <span>candidatures envoyées</span>
            </div>
          </div>
        </div>
      </div>

      <section className="block wrap">
        <div className="sec-head">
          <div>
            <h2>Comment ça marche</h2>
            <p>De la recherche à la signature de la convention, en 5 étapes.</p>
          </div>
        </div>
        <div className="steps">
          {STEPS.map((s) => (
            <div key={s.num} className="card step">
              <div className="num">{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="block wrap">
        <div className="sec-head">
          <div>
            <h2>Explorer par domaine</h2>
            <p>Clique sur un domaine pour voir ses offres.</p>
          </div>
        </div>
        <div className="domains">
          {DOMAINS.map((d) => {
            const n = offers.filter((o) => o.domain === d).length;
            return (
              <button key={d} className="card domain" onClick={() => onDomain(d)}>
                <span className="ic">▦</span>
                <span>
                  <b>{d}</b>
                  <span>
                    {n} offre(s) disponible(s)
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="block wrap">
        <div className="sec-head">
          <div>
            <h2>Offres à la une</h2>
            <p>Les dernières offres publiées par nos entreprises partenaires.</p>
          </div>
          <span className="demo-tag">Données de démonstration</span>
        </div>
        <div className="offers-grid">
          {featuredList.map((o) => (
            <OfferCard
              key={o.id}
              offre={o}
              isFav={favorites.has(o.id)}
              onToggleFav={onToggleFav}
              onDetail={onDetail}
            />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 22 }}>
          <button className="btn btn-ghost" onClick={onGoOffers}>
            Voir toutes les offres →
          </button>
        </div>
      </section>

      <div className="wrap">
        <div className="band">
          <img
            src="assets/casablanca.jpg"
            alt="Vue panoramique de Casablanca et de la mosquée Hassan II au bord de l'océan"
          />
          <div className="overlay">
            <h3>Casablanca, Rabat, Agadir, Tanger…</h3>
            <p>
              Les stages se trouvent partout au Maroc. Active les filtres par ville
              pour trouver une offre près de chez toi, ou en télétravail.
            </p>
          </div>
        </div>
      </div>

      <section className="block wrap">
        <div className="split">
          <div>
            <h2 style={{ fontSize: "1.55rem", margin: "0 0 8px" }}>
              Vous recrutez des stagiaires ?
            </h2>
            <p style={{ color: "var(--ink-soft)", margin: 0 }}>
              Publiez votre offre gratuitement, recevez les CV et gérez les
              candidatures depuis votre espace entreprise : accepter ou refuser se
              fait en un clic, et le candidat voit le nouveau statut immédiatement.
            </p>
            <ul className="checklist">
              <li>
                <span className="tick">✓</span> Publication d'offre avec aperçu en direct
              </li>
              <li>
                <span className="tick">✓</span> Réception des candidatures avec CV joint
              </li>
              <li>
                <span className="tick">✓</span> Acceptation ou refus en un clic
              </li>
            </ul>
            <div style={{ marginTop: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button className="btn btn-primary" onClick={onGoCompany}>
                Ouvrir l'espace entreprise
              </button>
              <button className="btn btn-soft" onClick={onGoCompany}>
                Publier une offre
              </button>
            </div>
          </div>
          <img
            className="round"
            src="assets/equipe.jpg"
            alt="Équipe de jeunes professionnels collaborant autour d'un ordinateur portable dans un bureau lumineux"
          />
        </div>
      </section>

      <section className="block wrap">
        <div className="split">
          <img
            className="round"
            src="assets/handshake.jpg"
            alt="Un stagiaire serrant la main d'une recruteuse lors d'un entretien dans un bureau"
          />
          <div>
            <h2 style={{ fontSize: "1.55rem", margin: "0 0 8px" }}>
              Un bon CV fait la différence
            </h2>
            <p style={{ color: "var(--ink-soft)", margin: 0 }}>
              Les entreprises consultent ton CV avant tout. Mets en avant tes projets
              d'école, tes compétences techniques et tes langues — même sans
              expérience, un projet personnel bien présenté peut décrocher un
              entretien.
            </p>
            <ul className="checklist">
              <li>
                <span className="tick">✓</span> Une page, claire et sans fautes
              </li>
              <li>
                <span className="tick">✓</span> Tes projets GitHub ou de classe en avant
              </li>
              <li>
                <span className="tick">✓</span> Une lettre courte et personnalisée par offre
              </li>
            </ul>
            <div style={{ marginTop: 20 }}>
              <button className="btn btn-primary" onClick={onGoOffers}>
                Je cherche mon stage
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
