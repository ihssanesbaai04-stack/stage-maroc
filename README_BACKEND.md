# Stage Maroc — Backend PHP + MySQL

Le site React est maintenant branché sur un vrai backend : les offres, les
candidatures et les décisions sont enregistrées dans MySQL au lieu de
disparaître au rechargement de la page.

## Ce que contient ce dossier

- `api/config.php` — connexion MySQL (base `stage_maroc`, XAMPP : root, sans mot de passe)
- `api/offres.php` — liste, recherche et création des offres
- `api/candidatures.php` — liste et envoi des candidatures
- `api/candidature-statut.php` — accepter / refuser une candidature
- `api/admin.php` — statistiques de l'admin
- `stage_maroc.sql` — la base de données (4 tables : utilisateurs, entreprises, offres, candidatures)
- `src/api.ts` — le lien entre React et PHP (avec repli sur les données démo)

## Le lancer sur ton PC (XAMPP) — 6 étapes

1. **Installe XAMPP** (si ce n'est pas fait) et ouvre le panneau de contrôle.
2. **Démarre Apache et MySQL** dans XAMPP (les deux boutons « Start »).
3. **Copie le dossier `api/`** dans `C:\xampp\htdocs\stage-maroc\api\`
   (crée le dossier `stage-maroc` s'il n'existe pas).
4. **Importe la base** : ouvre `http://localhost/phpmyadmin`,
   crée une base appelée `stage_maroc`, puis onglet « Importer » et
   choisis le fichier `stage_maroc.sql` de ce dossier.
   Les 4 tables et les données d'exemple sont créées.
5. **Lance le site React** : dans ce dossier, `npm install` (une seule fois),
   puis `npm run dev`, et ouvre l'adresse affichée (par exemple
   `http://localhost:5173`).
6. **Vérifie en bas de page** : tu dois voir
   « ✓ Connecté à MySQL (XAMPP) : les données sont enregistrées. »
   Essaie : postule à une offre, puis accepte-la dans l'espace entreprise —
   le statut change aussi dans « Mes candidatures » et reste après rechargement.

## Sans XAMPP, ça marche quand même

Si Apache/MySQL ne tournent pas, le site utilise les données démo
(les 9 offres et 5 candidatures d'exemple) : tout fonctionne
(recherche, filtres, candidature, accepter/refuser), mais rien
n'est enregistré — au rechargement, tout revient comme avant.
Le pied de page l'indique : « Données démo (sans XAMPP) ».

## Les adresses de l'API (pour tester dans le navigateur)

- `http://localhost/stage-maroc/api/offres.php`
- `http://localhost/stage-maroc/api/offres.php?domaine=Développement%20Web`
- `http://localhost/stage-maroc/api/candidatures.php`
- `http://localhost/stage-maroc/api/admin.php`

## À savoir (limites de la démo)

- La base n'a pas de colonne pour le profil détaillé de l'offre, ni pour
  le téléphone, la disponibilité et le fichier CV de la candidature :
  ces champs sont affichés vides quand les données viennent de MySQL.
- Il n'y a pas de table de signalements : la liste des offres signalées
  de l'admin est vide avec la base (elle reste gérée côté navigateur).
- Les mots de passe créés automatiquement sont « stage-maroc » :
  à changer pour un vrai site (et il faudra ajouter une vraie connexion
  avec des comptes utilisateurs).

## Mettre le site en ligne

Pour publier le site sur Internet (hébergement gratuit), suis le
guide **DEPLOYMENT.md** : tout y est expliqué étape par étape
(InfinityFree pour l'API + la base, Vercel en variante démo).
L'adresse de l'API se règle avec la variable `VITE_API_URL`
(voir `.env.example`).
