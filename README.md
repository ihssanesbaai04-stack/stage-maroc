# Stage Maroc

Plateforme de stages au Maroc : les candidats cherchent un stage et postulent
avec leur CV, les entreprises publient des offres et acceptent ou refusent
les candidatures, l'admin gère les comptes et les offres.

## Stack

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
