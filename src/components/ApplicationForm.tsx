import { useRef, useState } from "react";
import type { Offre } from "../data/offres";

interface Props {
  offre: Offre;
  onBack: () => void;
  onSubmit: (data: {
    name: string;
    email: string;
    phone: string;
    dispo: string;
    letter: string;
    cv: string;
  }) => void;
}

export default function ApplicationForm({ offre, onBack, onSubmit }: Props) {
  const [name, setName] = useState("Ihssane Sbaai");
  const [email, setEmail] = useState("ihssanesbaai04@gmail.com");
  const [phone, setPhone] = useState("");
  const [dispo, setDispo] = useState("Immédiate");
  const [letter, setLetter] = useState("");
  const [cvName, setCvName] = useState("");
  const [errName, setErrName] = useState(false);
  const [errEmail, setErrEmail] = useState(false);
  const [errLetter, setErrLetter] = useState(false);
  const [errCv, setErrCv] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const badName = name.trim().length < 2;
    const badEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const badLetter = letter.trim().length < 20;
    const badCv = !cvName;
    setErrName(badName);
    setErrEmail(badEmail);
    setErrLetter(badLetter);
    setErrCv(badCv);
    if (badName || badEmail || badLetter || badCv) return;
    onSubmit({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      dispo,
      letter: letter.trim(),
      cv: cvName,
    });
  };

  return (
    <div className="wrap" style={{ paddingTop: 22, maxWidth: 820 }}>
      <button className="backlink" onClick={onBack}>
        ← Retour à l'offre
      </button>
      <div className="card panel">
        <h2>Postuler à cette offre</h2>
        <p className="sub">
          Offre : <b>{offre.title}</b> chez <b>{offre.company}</b> ({offre.city})
        </p>
        <form id="applyForm" onSubmit={handleSubmit} noValidate>
          <div className="grid2">
            <div className="field">
              <label className="f" htmlFor="a-name">
                Nom complet *
              </label>
              <input
                className="in"
                id="a-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <div className={errName ? "err on" : "err"}>Le nom est obligatoire.</div>
            </div>
            <div className="field">
              <label className="f" htmlFor="a-email">
                Email *
              </label>
              <input
                className="in"
                id="a-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div className={errEmail ? "err on" : "err"}>
                Un email valide est obligatoire.
              </div>
            </div>
          </div>
          <div className="grid2">
            <div className="field">
              <label className="f" htmlFor="a-phone">
                Téléphone
              </label>
              <input
                className="in"
                id="a-phone"
                type="tel"
                placeholder="06 XX XX XX XX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="field">
              <label className="f" htmlFor="a-dispo">
                Disponibilité
              </label>
              <select
                className="in"
                id="a-dispo"
                value={dispo}
                onChange={(e) => setDispo(e.target.value)}
              >
                <option>Immédiate</option>
                <option>Dans 2 semaines</option>
                <option>Dans 1 mois</option>
                <option>Vacances d'été</option>
              </select>
            </div>
          </div>
          <div className="field">
            <label className="f" htmlFor="a-letter">
              Lettre de motivation *
            </label>
            <textarea
              className="in"
              id="a-letter"
              placeholder="Madame, Monsieur, je suis étudiante en 2ᵉ année de développement digital à l'OFPPT…"
              value={letter}
              onChange={(e) => setLetter(e.target.value)}
            />
            <div className={errLetter ? "err on" : "err"}>
              Écris quelques lignes de motivation (20 caractères minimum).
            </div>
          </div>
          <div className="field">
            <label className="f">Ton CV (PDF) *</label>
            <div
              className="cvdrop"
              role="button"
              tabIndex={0}
              aria-label="Déposer ton CV"
              onClick={() => fileRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileRef.current?.click();
                }
              }}
            >
              <div>
                📄 Clique ici pour choisir ton CV
                <br />
                <b>PDF, DOC — 5 Mo maximum</b>
              </div>
              {cvName && <div className="fname">✓ {cvName}</div>}
            </div>
            <input
              type="file"
              id="a-cv"
              ref={fileRef}
              accept=".pdf,.doc,.docx"
              hidden
              onChange={(e) => setCvName(e.target.files?.[0]?.name ?? "")}
            />
            <div className={errCv ? "err on" : "err"}>
              Ajoute ton CV pour pouvoir postuler.
            </div>
          </div>
          <button className="btn btn-primary" type="submit" style={{ width: "100%" }}>
            Envoyer ma candidature
          </button>
        </form>
      </div>
    </div>
  );
}
