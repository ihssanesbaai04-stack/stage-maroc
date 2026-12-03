import { useState } from "react";
import { CITIES, DOMAINS } from "../data/offres";

interface Props {
  onSearch: (q: string, domain: string, city: string) => void;
}

export default function SearchBar({ onSearch }: Props) {
  const [q, setQ] = useState("");
  const [domain, setDomain] = useState("");
  const [city, setCity] = useState("");

  return (
    <form
      className="searchbar"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(q, domain, city);
      }}
    >
      <input
        className="in"
        type="search"
        placeholder="Mot-clé : React, marketing, comptabilité…"
        aria-label="Mot-clé"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <select
        className="in"
        aria-label="Domaine"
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
      <select
        className="in"
        aria-label="Ville"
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
      <button className="btn btn-primary" type="submit">
        Rechercher
      </button>
    </form>
  );
}
