import { useState } from "react";
import type { Candidature, Offre, Status } from "../data/offres";
import { CITIES, DOMAINS, STATUS_LABELS, fmtDate, initials } from "../data/offres";
import OfferCard from "./OfferCard";

interface Props {
  offers: Offre[];
  candidatures: Candidature[];
  onDecide: (id: number, status: Status) => void;
  onPublish: (o: Omit<Offre, "id" | "date" | "featured">) => void;
  showToast: (msg: string) => void;
}

export default function CompanySpace({ offers, candidatures, onDecide, onPublish, showToast }: Props) {
  const [title, setTitle] = useState("");
  const [domain, setDomain] = useState("Développement Web");
  const [city, setCity] = useState("Casablanca");
  const [duration, setDuration] = useState("3 mois");
  const [type, setType] = useState("Présentiel");
  const [salary, setSalary] = useState(1500);
  const [desc, setDesc] = useState("");
  const [errTitle, setErrTitle] = useState(false);
  const [errDesc, setErrDesc] = useState(false);

  const list = candidatures.filter((c) => {
    const o = offers.find((x) => x.id === c.offerId);
    return o && o.company === "Atlas Digital";
  });

  const preview: Offre = {
    id: 0,
    title: title.trim() || "Titre de ton offre",
    company: "Atlas Digital",
    city: city || "Casablanca",
    domain: domain || "Développement Web",
    type,
    duration,
    salary: Math.max(0, salary || 0),
    date: new Date().toISOString().slice(0, 10),
    featured: false,
    desc: desc.trim() || "La description de l'offre apparaîtra ici pendant que tu écris…",
    missions: [],
    skills: [],
    profile: "",
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const badTitle = title.trim().length < 3;
    const badDesc = desc.trim().length < 15;
    setErrTitle(badTitle);
    setErrDesc(badDesc);
    if (badTitle || badDesc) {
      showToast("Donne un titre et une description à ton offre.");
      return;
    }
    onPublish({
      title: preview.title,
      company: "Atlas Digital",
      city: preview.city,
      domain: preview.domain,
      type: preview.type,
      duration: preview.duration,
      salary: preview.salary,
      desc: preview.desc,
      missions: ["Missions définies avec l'encadrant au démarrage du stage"],
      skills: ["À définir selon le profil"],
      profile: "Profil défini par l'entreprise dans la description ci-dessus.",
    });
    setTitle("");
    setDesc("");
    setSalary(1500);
    setDomain("Développement Web");
    setCity("Casablanca");
  };

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>Espace entreprise</h1>
        <p>
          Démo connectée en tant que <b>Atlas Digital</b> — gère les candidatures
          reçues et publie de nouvelles offres.
        </p>
      </div>
      <div style={{ height: 16 }}></div>
      <h2 style={{ fontSize: "1.25rem", margin: "0 0 12px" }}>Candidatures reçues</h2>
      {list.map((c) => {
        const o = offers.find((x) => x.id === c.offerId);
        if (!o) return null;
        return (
          <div key={c.id} className="card cand">
            <div className="logo" style={{ background: "var(--sky-soft)", color: "var(--blue-dark)" }}>
              {initials(c.candidate)}
            </div>
            <div className="info">
              <h3>
                {c.candidate} {c.mine && <span className="chip blue">Toi</span>}
              </h3>
              <p>
                {o.title} · {fmtDate(c.date)} · {c.email} · CV : {c.cv}
              </p>
              <p style={{ marginTop: 6, fontStyle: "italic" }}>« {c.letter} »</p>
            </div>
            <span className={"badge " + c.status}>{STATUS_LABELS[c.status]}</span>
            <div className="acts">
              {c.status === "attente" ? (
                <>
                  <button className="btn btn-ok btn-sm" onClick={() => onDecide(c.id, "acceptee")}>
                    ✓ Accepter
                  </button>
                  <button className="btn btn-bad btn-sm" onClick={() => onDecide(c.id, "refusee")}>
                    ✕ Refuser
                  </button>
                </>
              ) : (
                <span style={{ fontSize: ".85rem", color: "var(--ink-soft)", fontWeight: 700 }}>
                  Décision prise
                </span>
              )}
            </div>
          </div>
        );
      })}
      {list.length === 0 && (
        <div className="card empty">
          <b>Aucune candidature pour le moment</b>
          Les candidatures envoyées sur les offres d'Atlas Digital apparaîtront ici.
        </div>
      )}

      <div className="card panel" style={{ marginTop: 26 }}>
        <h2>Publier une nouvelle offre</h2>
        <p className="sub">
          L'aperçu à droite se met à jour pendant que tu écris. L'offre publiée
          apparaît aussitôt dans la liste des offres.
        </p>
        <div className="detail-grid">
          <form onSubmit={handlePublish} noValidate>
            <div className="field">
              <label className="f" htmlFor="p-title">
                Titre du stage *
              </label>
              <input
                className="in"
                id="p-title"
                placeholder="Ex : Stagiaire développeur React"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <div className={errTitle ? "err on" : "err"}>Le titre est obligatoire.</div>
            </div>
            <div className="grid2">
              <div className="field">
                <label className="f" htmlFor="p-domain">
                  Domaine
                </label>
                <select
                  className="in"
                  id="p-domain"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                >
                  {DOMAINS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label className="f" htmlFor="p-city">
                  Ville
                </label>
                <select
                  className="in"
                  id="p-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid2">
              <div className="field">
                <label className="f" htmlFor="p-duration">
                  Durée
                </label>
                <select
                  className="in"
                  id="p-duration"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                >
                  <option>1 mois</option>
                  <option>2 mois</option>
                  <option>3 mois</option>
                  <option>4 mois</option>
                  <option>6 mois</option>
                </select>
              </div>
              <div className="field">
                <label className="f" htmlFor="p-type">
                  Type
                </label>
                <select
                  className="in"
                  id="p-type"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option>Présentiel</option>
                  <option>Hybride</option>
                  <option>Télétravail</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label className="f" htmlFor="p-salary">
                Gratification (DH / mois)
              </label>
              <input
                className="in"
                id="p-salary"
                type="number"
                min="0"
                step="100"
                value={salary}
                onChange={(e) => setSalary(Number(e.target.value))}
              />
            </div>
            <div className="field">
              <label className="f" htmlFor="p-desc">
                Description *
              </label>
              <textarea
                className="in"
                id="p-desc"
                placeholder="Missions, profil recherché, ce que le stagiaire va apprendre…"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
              />
              <div className={errDesc ? "err on" : "err"}>
                Décris l'offre en quelques lignes.
              </div>
            </div>
            <button className="btn btn-primary" type="submit">
              Publier l'offre
            </button>
          </form>
          <div>
            <label className="f">Aperçu en direct</label>
            <div id="publishPreview">
              <OfferCard offre={preview} isFav={false} onToggleFav={() => {}} onDetail={() => {}} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
