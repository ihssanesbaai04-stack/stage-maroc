-- ============================================================
--  Stage Maroc — Base de données MySQL
--  Plateforme web de recherche et de publication
--  des offres de stage au Maroc
--  D'après le cahier des charges (sections 5, 6 et 8) :
--  HTML / CSS / JavaScript / PHP / MySQL
--  À importer dans phpMyAdmin ou à exécuter dans MySQL Workbench.
--  Les données insérées sont des exemples pour essayer.
-- ============================================================

CREATE DATABASE IF NOT EXISTS stage_maroc
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE stage_maroc;

-- ------------------------------------------------------------
--  1. utilisateurs : les candidats (espace candidat, § 5.1)
--  Un candidat crée un compte, complète son profil,
--  ajoute son CV et suit ses candidatures.
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS utilisateurs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom_complet VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  mot_de_passe VARCHAR(255) NOT NULL,
  telephone VARCHAR(20),
  ville VARCHAR(50),
  domaine VARCHAR(100),
  cv_fichier VARCHAR(255),
  date_inscription DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
--  2. entreprises : les entreprises (espace entreprise, § 5.2)
--  Une entreprise crée un compte, publie ses offres
--  et gère les candidatures reçues.
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS entreprises (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom_entreprise VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  mot_de_passe VARCHAR(255) NOT NULL,
  telephone VARCHAR(20),
  ville VARCHAR(50),
  secteur VARCHAR(100),
  description TEXT,
  verifiee TINYINT(1) DEFAULT 0,
  date_inscription DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
--  3. offres : les offres de stage (§ 6)
--  Chaque offre présente : titre, entreprise, domaine, ville,
--  durée, période, missions, compétences, type de stage,
--  rémunération et date limite de candidature.
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS offres (
  id INT AUTO_INCREMENT PRIMARY KEY,
  entreprise_id INT NOT NULL,
  titre VARCHAR(150) NOT NULL,
  domaine VARCHAR(100) NOT NULL,
  ville VARCHAR(50) NOT NULL,
  duree VARCHAR(50),
  periode VARCHAR(50),
  missions TEXT,
  competences VARCHAR(255),
  type_stage VARCHAR(50),
  remuneration VARCHAR(50),
  date_limite DATE,
  date_publication DATETIME DEFAULT CURRENT_TIMESTAMP,
  active TINYINT(1) DEFAULT 1,
  FOREIGN KEY (entreprise_id) REFERENCES entreprises (id)
);

-- ------------------------------------------------------------
--  4. candidatures : les demandes de stage (§ 5.1 et § 11)
--  Le candidat envoie sa candidature avec son CV.
--  L'entreprise accepte ou refuse : le statut change,
--  et le candidat le voit dans « Mes candidatures ».
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS candidatures (
  id INT AUTO_INCREMENT PRIMARY KEY,
  offre_id INT NOT NULL,
  utilisateur_id INT NOT NULL,
  lettre_motivation TEXT,
  statut ENUM('En attente', 'Acceptée', 'Refusée') DEFAULT 'En attente',
  date_candidature DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (offre_id) REFERENCES offres (id),
  FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs (id)
);

-- ============================================================
--  Données d'exemple (pour essayer, comme dans le prototype)
-- ============================================================

INSERT INTO utilisateurs (nom_complet, email, mot_de_passe, telephone, ville, domaine)
VALUES
  ('Ihssane Sbaai', 'ihssane@example.ma', 'motdepasse', '0600000000', 'Rabat', 'Développement informatique'),
  ('Youssef Exemple', 'youssef@example.ma', 'motdepasse', '0611111111', 'Casablanca', 'Marketing digital');

INSERT INTO entreprises (nom_entreprise, email, mot_de_passe, telephone, ville, secteur, description, verifiee)
VALUES
  ('Atlas Digital', 'contact@atlasdigital.ma', 'motdepasse', '0522000000', 'Rabat', 'Développement informatique', 'Agence web à Rabat.', 1),
  ('Casa Marketing', 'contact@casamarketing.ma', 'motdepasse', '0522111111', 'Casablanca', 'Marketing digital', 'Agence de communication à Casablanca.', 1);

INSERT INTO offres (entreprise_id, titre, domaine, ville, duree, periode, missions, competences, type_stage, remuneration, date_limite)
VALUES
  (1, 'Stagiaire Développeur Web', 'Développement informatique', 'Rabat', '3 mois', 'Janvier - Mars 2027', 'Développer des pages web en HTML, CSS et JavaScript.', 'HTML, CSS, JavaScript', 'Stage de formation', 'Rémunéré', '2026-12-31'),
  (1, 'Stagiaire Développeur Front-End React', 'Développement informatique', 'Rabat', '4 mois', 'Février - Mai 2027', 'Créer des composants React et des interfaces.', 'React, JavaScript, CSS', 'Stage de formation', 'Rémunéré', '2027-01-15'),
  (2, 'Stagiaire Marketing Digital', 'Marketing digital', 'Casablanca', '3 mois', 'Janvier - Mars 2027', 'Gérer les réseaux sociaux et les campagnes.', 'Réseaux sociaux, Canva', 'Stage de formation', 'Rémunéré', '2026-12-31'),
  (2, 'Stagiaire Comptabilité', 'Comptabilité et finance', 'Tanger', '2 mois', 'Janvier - Février 2027', 'Aider à la saisie comptable et aux factures.', 'Excel, comptabilité', 'Stage d''observation', 'Non rémunéré', '2027-01-10'),
  (1, 'Stagiaire Design Graphique', 'Design graphique', 'Marrakech', '3 mois', 'Mars - Mai 2027', 'Créer des visuels et des maquettes.', 'Figma, Photoshop', 'Stage de formation', 'Rémunéré', '2027-02-01');

INSERT INTO candidatures (offre_id, utilisateur_id, lettre_motivation, statut)
VALUES
  (1, 1, 'Je souhaite découvrir le développement web en entreprise.', 'En attente'),
  (2, 1, 'Je veux pratiquer React sur un vrai projet.', 'Acceptée'),
  (3, 2, 'Le marketing digital est mon domaine.', 'Refusée');

-- ============================================================
--  Exemples de requêtes utiles
-- ============================================================

-- 1. Rechercher des offres par domaine et par ville
--    (c'est la recherche du prototype : filtres domaine + ville)
-- SELECT * FROM offres
-- WHERE domaine = 'Développement informatique'
--   AND ville = 'Rabat'
--   AND active = 1;

-- 2. Voir les candidatures d'un candidat avec le statut
--    (c'est la page « Mes candidatures » du prototype)
-- SELECT o.titre, e.nom_entreprise, c.statut, c.date_candidature
-- FROM candidatures c
-- JOIN offres o ON o.id = c.offre_id
-- JOIN entreprises e ON e.id = o.entreprise_id
-- WHERE c.utilisateur_id = 1;

-- 3. L'entreprise accepte une candidature
--    (le statut change chez le candidat, comme dans le prototype)
-- UPDATE candidatures SET statut = 'Acceptée' WHERE id = 1;

-- 4. Compter les candidatures reçues pour chaque offre
-- SELECT o.titre, COUNT(c.id) AS nombre_candidatures
-- FROM offres o
-- LEFT JOIN candidatures c ON c.offre_id = o.id
-- GROUP BY o.id, o.titre;
