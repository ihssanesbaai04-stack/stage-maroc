import { useCallback, useEffect, useRef, useState } from "react";
import {
  CANDIDATURES,
  OFFRES,
  PENDING_COMPANIES,
  REPORTED,
} from "./data/offres";
import type { Candidature, Offre, Status } from "./data/offres";
import {
  decideCandidature,
  fetchCandidatures,
  fetchOffres,
  postCandidature,
  publishOfferApi,
} from "./api";
import Home from "./components/Home";
import OfferList from "./components/OfferList";
import OfferDetail from "./components/OfferDetail";
import ApplicationForm from "./components/ApplicationForm";
import MyApplications from "./components/MyApplications";
import CompanySpace from "./components/CompanySpace";
import AdminSpace from "./components/AdminSpace";

type View =
  | "accueil"
  | "offres"
  | "detail"
  | "postuler"
  | "candidatures"
  | "entreprise"
  | "admin";

const NAV: { id: View; label: string; icon?: string }[] = [
  { id: "accueil", label: "Accueil", icon: "⌂" },
  { id: "offres", label: "Offres de stage", icon: "▦" },
  { id: "candidatures", label: "Mes candidatures", icon: "✎" },
  { id: "entreprise", label: "Espace entreprise", icon: "▣" },
  { id: "admin", label: "Admin", icon: "⚙" },
];

export default function App() {
  const [offers, setOffers] = useState<Offre[]>(OFFRES);
  const [candidatures, setCandidatures] = useState<Candidature[]>(CANDIDATURES);
  const [pendingCompanies, setPendingCompanies] = useState(PENDING_COMPANIES);
  const [reported, setReported] = useState(REPORTED);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [view, setView] = useState<View>("accueil");
  const [currentOfferId, setCurrentOfferId] = useState<number | null>(null);
  const [heroFilters, setHeroFilters] = useState({ q: "", domain: "", city: "" });
  const [toast, setToast] = useState("");
  const toastTimer = useRef<number | null>(null);
  // Vrai si l'API PHP/MySQL (XAMPP) répond ; sinon on garde les données démo.
  const [apiOn, setApiOn] = useState(false);
  const tempIdRef = useRef(0);

  // Chargement depuis MySQL quand XAMPP tourne, sinon données démo.
  useEffect(() => {
    let alive = true;
    fetchOffres().then((data) => {
      if (alive && data) {
        setOffers(data);
        setApiOn(true);
      }
    });
    fetchCandidatures().then((data) => {
      if (alive && data) setCandidatures(data);
    });
    return () => {
      alive = false;
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 3400);
  }, []);

  const go = useCallback((v: View) => {
    setView(v);
    window.scrollTo({ top: 0 });
  }, []);

  const openDetail = useCallback((id: number) => {
    setCurrentOfferId(id);
    setView("detail");
    window.scrollTo({ top: 0 });
  }, []);

  const toggleFav = useCallback(
    (id: number) => {
      setFavorites((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
          showToast("Offre retirée de tes favoris.");
        } else {
          next.add(id);
          showToast("Offre ajoutée à tes favoris ♥");
        }
        return next;
      });
    },
    [showToast]
  );

  const heroSearch = useCallback(
    (q: string, domain: string, city: string) => {
      setHeroFilters({ q, domain, city });
      go("offres");
    },
    [go]
  );

  const submitApplication = useCallback(
    (data: {
      name: string;
      email: string;
      phone: string;
      dispo: string;
      letter: string;
      cv: string;
    }) => {
      if (currentOfferId === null) return;
      const tempId = Math.max(0, ...candidatures.map((c) => c.id)) + 1;
      tempIdRef.current = tempId;
      const local: Candidature = {
        id: tempId,
        offerId: currentOfferId,
        candidate: data.name,
        email: data.email,
        phone: data.phone,
        dispo: data.dispo,
        letter: data.letter,
        cv: data.cv,
        date: new Date().toISOString().slice(0, 10),
        status: "attente",
        mine: true,
      };
      // Si l'API MySQL répond, on enregistre vraiment ; sinon on garde la copie locale.
      postCandidature({ ...data, offerId: currentOfferId }).then((saved) => {
        if (saved) {
          setCandidatures((prev) =>
            prev.map((c) => (c.id === tempIdRef.current ? saved : c))
          );
        }
      });
      setCandidatures((prev) => [local, ...prev]);
      showToast("Candidature envoyée ✓ L'entreprise la verra dans son espace.");
      go("candidatures");
    },
    [currentOfferId, candidatures, go, showToast]
  );

  const decide = useCallback(
    (id: number, status: Status) => {
      // Enregistre la décision dans MySQL si l'API répond.
      void decideCandidature(id, status);
      setCandidatures((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
      showToast(
        status === "acceptee"
          ? "Candidature acceptée ✓ Le candidat voit le nouveau statut."
          : "Candidature refusée. Le candidat voit le nouveau statut."
      );
    },
    [showToast]
  );

  const publishOffer = useCallback(
    (o: Omit<Offre, "id" | "date" | "featured">) => {
      const tempId = Math.max(0, ...offers.map((x) => x.id)) + 1;
      tempIdRef.current = tempId;
      const local: Offre = {
        ...o,
        id: tempId,
        date: new Date().toISOString().slice(0, 10),
        featured: false,
      };
      // Si l'API MySQL répond, on publie vraiment ; sinon on garde la copie locale.
      publishOfferApi(o).then((saved) => {
        if (saved) {
          setOffers((prev) =>
            prev.map((x) => (x.id === tempIdRef.current ? saved : x))
          );
        }
      });
      setOffers((prev) => [local, ...prev]);
      showToast("Offre publiée ✓ Elle est visible dans la liste des offres.");
      go("offres");
    },
    [go, offers, showToast]
  );

  const currentOffer = offers.find((o) => o.id === currentOfferId) ?? null;
  const myCount = candidatures.filter((c) => c.mine).length;

  return (
    <>
      <header className="site">
        <div className="wrap nav">
          <a
            className="brand"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              go("accueil");
            }}
          >
            <span className="mark">S</span>
            <span>
              Stage<em>Maroc</em>
            </span>
          </a>
          <nav className="tabs" aria-label="Navigation principale">
            {NAV.map((n) => (
              <button
                key={n.id}
                className={view === n.id || (n.id === "offres" && (view === "detail" || view === "postuler")) ? "active" : ""}
                onClick={() => go(n.id)}
              >
                {n.label}
                {n.id === "candidatures" && <span className="count">{myCount}</span>}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {view === "accueil" && (
        <main>
          <Home
            offers={offers}
            candidatures={candidatures}
            pendingCount={pendingCompanies.length}
            favorites={favorites}
            onToggleFav={toggleFav}
            onDetail={openDetail}
            onSearch={heroSearch}
            onGoOffers={() => go("offres")}
            onGoCompany={() => go("entreprise")}
            onDomain={(d) => {
              setHeroFilters({ q: "", domain: d, city: "" });
              go("offres");
            }}
          />
        </main>
      )}

      {view === "offres" && (
        <main>
          <OfferList
            key={JSON.stringify(heroFilters)}
            offers={offers}
            favorites={favorites}
            initialQ={heroFilters.q}
            initialDomain={heroFilters.domain}
            initialCity={heroFilters.city}
            onToggleFav={toggleFav}
            onDetail={openDetail}
          />
        </main>
      )}

      {view === "detail" && currentOffer && (
        <main>
          <OfferDetail
            offre={currentOffer}
            alreadyApplied={candidatures.some((c) => c.mine && c.offerId === currentOffer.id)}
            isFav={favorites.has(currentOffer.id)}
            onBack={() => go("offres")}
            onApply={() => go("postuler")}
            onToggleFav={toggleFav}
            onViewCandidatures={() => go("candidatures")}
          />
        </main>
      )}

      {view === "postuler" && currentOffer && (
        <main>
          <ApplicationForm
            offre={currentOffer}
            onBack={() => go("detail")}
            onSubmit={submitApplication}
          />
        </main>
      )}

      {view === "candidatures" && (
        <main>
          <MyApplications
            candidatures={candidatures}
            offers={offers}
            onDetail={openDetail}
            onGoOffers={() => go("offres")}
          />
        </main>
      )}

      {view === "entreprise" && (
        <main>
          <CompanySpace
            offers={offers}
            candidatures={candidatures}
            onDecide={decide}
            onPublish={publishOffer}
            showToast={showToast}
          />
        </main>
      )}

      {view === "admin" && (
        <main>
          <AdminSpace
            offers={offers}
            candidatures={candidatures}
            pendingCompanies={pendingCompanies}
            reported={reported}
            onValidateCompany={(i) => {
              const c = pendingCompanies[i];
              setPendingCompanies((prev) => prev.filter((_, x) => x !== i));
              showToast(`Entreprise « ${c?.name} » validée ✓`);
            }}
            onIgnoreReport={(i) => {
              setReported((prev) => prev.filter((_, x) => x !== i));
              showToast("Signalement ignoré.");
            }}
            onRemoveOffer={(i) => {
              const r = reported[i];
              setReported((prev) => prev.filter((_, x) => x !== i));
              if (r) setOffers((prev) => prev.filter((o) => o.id !== r.offerId));
              showToast("Offre retirée de la plateforme.");
            }}
          />
        </main>
      )}

      <footer className="site">
        <div className="wrap">
          <div>
            <b>StageMaroc</b> — la plateforme qui connecte les stagiaires et les
            entreprises au Maroc.
            <br />
            Projet de démonstration : les offres et entreprises affichées sont des
            exemples pour découvrir le fonctionnement du site.
          </div>
          <div>
            Accueil · Offres · Mes candidatures · Espace entreprise · Admin
            <br />
            {apiOn
              ? "✓ Connecté à MySQL : les données sont enregistrées."
              : "Données démo : l'API n'est pas joignable, les données ne sont pas enregistrées."}
          </div>
        </div>
      </footer>

      <nav className="mobile-nav" aria-label="Navigation mobile">
        {NAV.map((n) => (
          <button
            key={n.id}
            className={view === n.id ? "active" : ""}
            onClick={() => go(n.id)}
          >
            <span className="mi">{n.icon}</span>
            {n.id === "accueil" ? "Accueil" : n.label}
          </button>
        ))}
      </nav>

      <div id="toast" role="status" aria-live="polite" className={toast ? "on" : ""}>
        {toast}
      </div>
    </>
  );
}
