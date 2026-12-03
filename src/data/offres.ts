export interface Offre {
  id: number;
  title: string;
  company: string;
  city: string;
  domain: string;
  type: string;
  duration: string;
  salary: number;
  date: string;
  featured: boolean;
  desc: string;
  missions: string[];
  skills: string[];
  profile: string;
}

export type Status = "attente" | "acceptee" | "refusee";

export interface Candidature {
  id: number;
  offerId: number;
  candidate: string;
  email: string;
  phone: string;
  dispo: string;
  letter: string;
  cv: string;
  date: string;
  status: Status;
  mine: boolean;
}

export interface PendingCompany {
  name: string;
  city: string;
  sector: string;
}

export interface Reported {
  offerId: number;
  reason: string;
}

export const DOMAINS = [
  "Développement Web",
  "Marketing Digital",
  "Design UI/UX",
  "Data & IA",
  "Finance & Comptabilité",
  "Ressources Humaines",
];

export const CITIES = [
  "Casablanca",
  "Rabat",
  "Agadir",
  "Tanger",
  "Marrakech",
  "Témara",
  "Télétravail",
];

export const LOGO_COLORS = [
  "#2563EB",
  "#0EA5E9",
  "#1D4ED8",
  "#0369A1",
  "#3B82F6",
  "#0284C7",
  "#1E40AF",
  "#2563EB",
];

export const STATUS_LABELS: Record<Status, string> = {
  attente: "En attente",
  acceptee: "Acceptée",
  refusee: "Refusée",
};

export function companyColor(name: string): string {
  const sum = [...name].reduce((a, c) => a + c.charCodeAt(0), 0);
  return LOGO_COLORS[sum % LOGO_COLORS.length];
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function fmtDate(iso: string): string {
  return new Date(iso + "T00:00:00").toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export const OFFRES: Offre[] = [
  {
    id: 1,
    title: "Stagiaire Développeur Web Full-Stack",
    company: "Atlas Digital",
    city: "Casablanca",
    domain: "Développement Web",
    type: "Hybride",
    duration: "3 mois",
    salary: 2000,
    date: "2026-11-28",
    featured: true,
    desc: "Tu rejoindras l'équipe produit pour développer des interfaces React et des API Node.js utilisées par des milliers d'utilisateurs marocains.",
    missions: [
      "Développer des pages React responsives à partir de maquettes Figma",
      "Créer et tester des API REST en Node.js / Express",
      "Corriger les bugs remontés par l'équipe QA",
      "Participer aux revues de code hebdomadaires",
    ],
    skills: ["HTML / CSS", "JavaScript", "React", "Node.js", "Git"],
    profile:
      "Étudiant(e) en développement digital (Bac+2 minimum), autonome et curieux, avec au moins un projet personnel ou scolaire terminé.",
  },
  {
    id: 2,
    title: "Stagiaire Marketing Digital & Réseaux Sociaux",
    company: "DigiCom Maroc",
    city: "Rabat",
    domain: "Marketing Digital",
    type: "Présentiel",
    duration: "2 mois",
    salary: 1500,
    date: "2026-11-25",
    featured: true,
    desc: "Aide l'équipe marketing à créer du contenu pour Instagram et TikTok et à suivre les performances des campagnes de nos clients.",
    missions: [
      "Rédiger et planifier les publications sociales",
      "Créer des visuels simples sur Canva",
      "Suivre les statistiques des campagnes",
      "Veille sur les tendances du marché marocain",
    ],
    skills: ["Canva", "Instagram", "Rédaction FR/AR", "Notions SEO"],
    profile:
      "Étudiant(e) en marketing ou communication, créatif(ve), à l'aise avec les réseaux sociaux.",
  },
  {
    id: 3,
    title: "Stagiaire Designer UI/UX",
    company: "Pixel Studio",
    city: "Agadir",
    domain: "Design UI/UX",
    type: "Télétravail",
    duration: "3 mois",
    salary: 1800,
    date: "2026-11-20",
    featured: true,
    desc: "Conçois des maquettes d'applications mobiles et web sur Figma, du wireframe au prototype cliquable, encadré par un designer senior.",
    missions: [
      "Réaliser des wireframes et maquettes Figma",
      "Construire des prototypes interactifs",
      "Préparer les design systems (couleurs, composants)",
      "Présenter tes propositions à l'équipe",
    ],
    skills: ["Figma", "Design system", "Prototypage", "Sens du détail"],
    profile:
      "Étudiant(e) en design ou développement, avec un petit portfolio Figma (même scolaire).",
  },
  {
    id: 4,
    title: "Stagiaire Data Analyst",
    company: "DataVision",
    city: "Casablanca",
    domain: "Data & IA",
    type: "Hybride",
    duration: "4 mois",
    salary: 2500,
    date: "2026-11-18",
    featured: false,
    desc: "Analyse les données commerciales de nos clients avec SQL et Python et construis des tableaux de bord clairs pour les décideurs.",
    missions: [
      "Écrire des requêtes SQL d'extraction",
      "Nettoyer et analyser des données sous Python (Pandas)",
      "Créer des tableaux de bord Power BI",
      "Documenter les analyses",
    ],
    skills: ["SQL / MySQL", "Python", "Excel", "Power BI"],
    profile:
      "Étudiant(e) en informatique ou statistiques, rigoureux(se), à l'aise avec les chiffres.",
  },
  {
    id: 5,
    title: "Stagiaire Comptabilité & Finance",
    company: "Fiducia Conseil",
    city: "Tanger",
    domain: "Finance & Comptabilité",
    type: "Présentiel",
    duration: "2 mois",
    salary: 1200,
    date: "2026-11-15",
    featured: false,
    desc: "Découvre le métier comptable : saisie, classement, rapprochements bancaires et préparation des déclarations, avec un encadrant dédié.",
    missions: [
      "Saisie des pièces comptables",
      "Classement et archivage des dossiers",
      "Rapprochements bancaires simples",
      "Aide à la préparation de la TVA",
    ],
    skills: ["Excel", "Comptabilité générale", "Rigueur", "Discrétion"],
    profile: "Étudiant(e) en gestion / comptabilité, organisé(e) et sérieux(se).",
  },
  {
    id: 6,
    title: "Stagiaire Développeur Front-End React",
    company: "Atlas Digital",
    city: "Témara",
    domain: "Développement Web",
    type: "Présentiel",
    duration: "3 mois",
    salary: 2000,
    date: "2026-11-27",
    featured: false,
    desc: "Intègre des interfaces modernes en React pour les sites de nos clients e-commerce, en binôme avec un développeur confirmé.",
    missions: [
      "Intégrer des maquettes en React / CSS",
      "Rendre les pages 100 % responsives",
      "Connecter les composants aux API",
      "Optimiser l'accessibilité",
    ],
    skills: ["React", "JavaScript", "CSS", "Responsive design"],
    profile:
      "Étudiant(e) en développement web ayant déjà codé au moins une page React complète.",
  },
  {
    id: 7,
    title: "Stagiaire Ressources Humaines",
    company: "Novatis Group",
    city: "Marrakech",
    domain: "Ressources Humaines",
    type: "Présentiel",
    duration: "2 mois",
    salary: 1000,
    date: "2026-11-10",
    featured: false,
    desc: "Participe au recrutement et à la gestion administrative du personnel : tri des CV, entretiens téléphoniques et dossiers des employés.",
    missions: [
      "Trier et classer les CV reçus",
      "Mener les premiers appels de sélection",
      "Mettre à jour les dossiers du personnel",
      "Aider à l'organisation des formations",
    ],
    skills: ["Communication", "Organisation", "Suite Office", "Arabe / Français"],
    profile: "Étudiant(e) en RH ou gestion, souriant(e) et méthodique.",
  },
  {
    id: 8,
    title: "Stagiaire Community Manager",
    company: "SoukMedia",
    city: "Agadir",
    domain: "Marketing Digital",
    type: "Télétravail",
    duration: "1 mois",
    salary: 900,
    date: "2026-11-08",
    featured: false,
    desc: "Anime les comptes Instagram et Facebook de marques marocaines : réponses aux messages, stories et idées de contenu en darija et en français.",
    missions: [
      "Répondre aux messages et commentaires",
      "Proposer des idées de stories et reels",
      "Programmer les publications",
      "Faire un reporting hebdomadaire simple",
    ],
    skills: ["Darija écrite", "Français", "Créativité", "Régularité"],
    profile:
      "Étudiant(e) passionné(e) par les réseaux sociaux, avec une bonne plume.",
  },
  {
    id: 9,
    title: "Stagiaire Support IT & Réseaux",
    company: "TechServices",
    city: "Rabat",
    domain: "Développement Web",
    type: "Présentiel",
    duration: "6 mois",
    salary: 2200,
    date: "2026-11-05",
    featured: false,
    desc: "Assiste les utilisateurs, installe les postes de travail et découvre l'administration réseau dans une PME en pleine croissance.",
    missions: [
      "Assistance utilisateurs niveau 1",
      "Installation et configuration de postes",
      "Suivi du parc informatique",
      "Documentation des interventions",
    ],
    skills: ["Windows", "Réseaux TCP/IP", "Patience", "Esprit d'équipe"],
    profile:
      "Étudiant(e) en réseaux / systèmes ou développement, débrouillard(e).",
  },
];

export const CANDIDATURES: Candidature[] = [
  {
    id: 101,
    offerId: 3,
    candidate: "Ihssane Sbaai",
    email: "ihssanesbaai04@gmail.com",
    phone: "",
    dispo: "Immédiate",
    letter:
      "Passionnée par Figma, je réalise des maquettes pour mes projets de classe et j'aimerais apprendre le métier du design produit.",
    cv: "CV_Ihssane_Sbaai.pdf",
    date: "2026-11-21",
    status: "acceptee",
    mine: true,
  },
  {
    id: 102,
    offerId: 5,
    candidate: "Ihssane Sbaai",
    email: "ihssanesbaai04@gmail.com",
    phone: "",
    dispo: "Dans 2 semaines",
    letter:
      "Je souhaite découvrir le monde de la comptabilité pendant mon stage d'observation.",
    cv: "CV_Ihssane_Sbaai.pdf",
    date: "2026-11-24",
    status: "attente",
    mine: true,
  },
  {
    id: 103,
    offerId: 1,
    candidate: "Yasmine El Fassi",
    email: "yasmine.elfassi@exemple.ma",
    phone: "06 12 34 56 78",
    dispo: "Immédiate",
    letter:
      "Étudiante en développement web, j'ai réalisé un site e-commerce complet en React et Node.js.",
    cv: "CV_Yasmine_ElFassi.pdf",
    date: "2026-11-29",
    status: "attente",
    mine: false,
  },
  {
    id: 104,
    offerId: 6,
    candidate: "Omar Benali",
    email: "omar.benali@exemple.ma",
    phone: "06 98 76 54 32",
    dispo: "Dans 1 mois",
    letter:
      "Développeur front-end junior, je maîtrise React et je cherche un stage de fin d'études.",
    cv: "CV_Omar_Benali.pdf",
    date: "2026-11-28",
    status: "attente",
    mine: false,
  },
  {
    id: 105,
    offerId: 1,
    candidate: "Salma Idrissi",
    email: "salma.idrissi@exemple.ma",
    phone: "06 55 44 33 22",
    dispo: "Vacances d'été",
    letter:
      "Motivée par le full-stack, je code en JavaScript depuis un an et je veux progresser en équipe.",
    cv: "CV_Salma_Idrissi.pdf",
    date: "2026-11-26",
    status: "refusee",
    mine: false,
  },
];

export const PENDING_COMPANIES: PendingCompany[] = [
  { name: "GreenSoft SARL", city: "Casablanca", sector: "Logiciels" },
  { name: "Atlas Immobilier", city: "Rabat", sector: "Immobilier" },
  { name: "Medina Food", city: "Fès", sector: "Agroalimentaire" },
];

export const REPORTED: Reported[] = [
  {
    offerId: 8,
    reason: "Signalée : description jugée trop vague par 2 candidats",
  },
];

export const STEPS = [
  { num: 1, title: "Crée ton profil", text: "Renseigne ton domaine, ta ville et dépose ton CV." },
  { num: 2, title: "Cherche une offre", text: "Filtre par domaine, ville et type de stage." },
  { num: 3, title: "Postule en ligne", text: "Envoie ta candidature avec ta lettre de motivation." },
  { num: 4, title: "L'entreprise répond", text: "Elle accepte ou refuse : le statut change en direct." },
  { num: 5, title: "Commence ton stage", text: "Signe ta convention et démarre ton expérience." },
];
