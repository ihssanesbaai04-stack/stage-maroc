# Stage Maroc

Plateforme de stages au Maroc qui relie les candidats, les entreprises et
l'administration : les candidats cherchent un stage et postulent avec leur CV,
les entreprises publient des offres et acceptent ou refusent les candidatures,
et l'admin gère les comptes et les offres.

## Fonctionnalités

- **Espace candidat** : recherche d'offres par domaine et par ville,
  candidature avec CV, suivi du statut dans « Mes candidatures »
  (en attente, acceptée ou refusée).
- **Espace entreprise** : publication d'offres de stage et gestion des
  candidatures reçues (accepter ou refuser).
- **Espace admin** : gestion des comptes utilisateurs et des offres.

## Aperçu de l'interface

### Accueil

![Accueil](docs/screenshots/accueil.png)

### Offres de stage

![Offres de stage](docs/screenshots/offres.png)

### Mes candidatures

![Mes candidatures](docs/screenshots/mes-candidatures.png)

## Stack technique

- **Frontend :** React + TypeScript + Vite
- **Backend :** PHP (API dans `api/`)
- **Base de données :** MySQL (`stage_maroc.sql`)

## Lancer le frontend

```bash
npm install
npm run dev
```

## Lancer le backend (XAMPP)

1. Démarrer Apache et MySQL dans XAMPP.
2. Importer `stage_maroc.sql` dans phpMyAdmin (base `stage_maroc`).
3. Copier le dossier `api/` dans `C:\xampp\htdocs\stage-maroc\api\`.
4. Vérifier : `http://localhost/stage-maroc/api/offres.php`

Sans XAMPP, le site fonctionne avec les données démo.

## Auteur

Ihssane Sbaai — étudiante en développement digital (OFPPT).
