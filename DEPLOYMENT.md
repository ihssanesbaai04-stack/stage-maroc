# Mettre Stage Maroc en ligne (gratuit)

Ce guide explique comment transformer le projet, qui tourne pour
l'instant seulement sur ton PC (XAMPP), en un vrai site web que tout
le monde peut ouvrir avec un lien.

## Ce qu'il faut comprendre avant de commencer

Le projet a 2 parties :

1. **Le site** (React) : ce que les visiteurs voient.
2. **L'API + la base de données** (PHP + MySQL) : là où les offres
   et les candidatures sont vraiment enregistrées.

En local, les 2 parties sont sur ton PC. En ligne, il faut les
mettre chez un **hébergeur**. Tout ce qui est dans ce guide est
**gratuit**.

> **Point très important :** l'hébergeur gratuit InfinityFree
> bloque les appels entre deux domaines différents. Donc le site
> et l'API doivent être **sur le même domaine** : on met tout
> sur InfinityFree (partie A + partie B). C'est la solution qui
> marche vraiment gratuitement.
>
> Mettre le site sur Vercel et l'API sur InfinityFree **ne
> marchera pas** : le site resterait en « Données démo ».
> Vercel sert seulement pour une démo sans base de données
> (partie C).

## Ce qu'il te faut

- Ton projet sur GitHub : déjà fait
  (`ihssanesbaai04-stack/stage-maroc`).
- Un compte **InfinityFree** (gratuit) : à créer à l'étape A.
- Un compte **Vercel** (gratuit, facultatif) : seulement pour la
  démo de la partie C.
- Le fichier `stage_maroc.sql` du projet (il est dans le dépôt
  GitHub et dans le dossier du projet).

---

## Partie A — L'API + la base de données sur InfinityFree

1. Va sur **infinityfree.net** et clique sur **Sign Up** (ou
   « Create Account »). Remplis ton e-mail et un mot de passe,
   puis confirme ton e-mail (regarde ta boîte mail).
2. Connecte-toi à l'espace client et clique sur **Create
   Account** (créer un compte d'hébergement).
3. Choisis un **sous-domaine gratuit** (par exemple
   `stage-maroc.infinityfreeapp.com`). Note-le quelque part :
   ce sera l'adresse de ton site. Choisis aussi un mot de passe
   pour le compte et clique sur **Create**.
4. Attends quelques minutes que le compte soit prêt, puis ouvre
   le **panneau de contrôle** (Control Panel / cPanel).
5. Dans le panneau, cherche **MySQL Databases** et crée une
   base de données. Note soigneusement les 4 informations
   affichées :
   - **Hôte MySQL** (il ressemble à `sql123.infinityfree.com`)
   - **Nom de la base** (par exemple `if0_12345678_stage_maroc`)
   - **Nom d'utilisateur MySQL**
   - **Mot de passe MySQL**
6. Toujours dans le panneau, ouvre **phpMyAdmin**, clique sur
   le nom de ta base (à gauche), puis sur l'onglet **Importer**.
   Choisis le fichier `stage_maroc.sql` du projet et clique sur
   **Exécuter** (ou « Go »). Tu dois voir apparaître les
   4 tables : `utilisateurs`, `entreprises`, `offres`,
   `candidatures`.
7. Dans le panneau, ouvre le **File Manager** (gestionnaire de
   fichiers) et entre dans le dossier **htdocs**. Crée un
   dossier appelé **`api`**.
8. Téléverse dans `htdocs/api/` les 5 fichiers PHP du dossier
   `api/` du projet : `config.php`, `offres.php`,
   `candidatures.php`, `candidature-statut.php`, `admin.php`.
   (Tu peux les télécharger depuis GitHub, ou utiliser le
   fichier ZIP du projet.)
9. Toujours dans le File Manager, ouvre `htdocs/api/config.php`
   et clique sur **Edit**. Remplace les 4 lignes par les valeurs
   notées à l'étape 5 :
   - `DB_HOST` → l'hôte MySQL (ex. `sql123.infinityfree.com`)
   - `DB_NAME` → le nom de la base
   - `DB_USER` → le nom d'utilisateur MySQL
   - `DB_PASS` → le mot de passe MySQL
   Enregistre. Ne touche à rien d'autre dans ce fichier.
10. Active le **HTTPS gratuit** : dans le panneau, cherche
    **Free SSL Certificates**, demande un certificat pour ton
    sous-domaine et suis les étapes pour l'installer. C'est
    important : sans HTTPS (le petit cadenas), le navigateur
    peut bloquer le site.
11. **Teste l'API** : ouvre dans ton navigateur
    `https://ton-domaine/api/offres.php`
    (remplace `ton-domaine` par ton sous-domaine, par exemple
    `https://stage-maroc.infinityfreeapp.com/api/offres.php`).
    Tu dois voir du texte avec les offres (du JSON).
    - Si tu vois une page qui dit « This site requires
      Javascript », recharge la page une fois : c'est le
      contrôle de sécurité d'InfinityFree, ton navigateur le
      passe tout seul.
    - Si tu vois une erreur de connexion à la base de données,
      revérifie les 4 valeurs de l'étape 9.

---

## Partie B — Le site (React) sur le même InfinityFree

1. Sur ton PC, dans le dossier du projet `stage-maroc-react`,
   crée un fichier appelé **`.env`** (avec le point au début)
   qui contient une seule ligne :
   `VITE_API_URL=/api`
   (Cette ligne dit au site : « l'API est sur le même domaine
   que toi ». Voir `.env.example` dans le projet.)
2. Ouvre un terminal (CMD) dans ce dossier et lance :
   `npm run build`
   Ça crée un dossier **`dist/`** avec le site prêt à mettre
   en ligne.
3. Dans le File Manager d'InfinityFree, ouvre **htdocs** et
   téléverse **tout le contenu** du dossier `dist/` :
   `index.html` et le dossier `assets`. Mets-les à la racine
   de `htdocs`, **à côté** du dossier `api` (pas dedans).
4. Ouvre `https://ton-domaine/` dans ton navigateur : le site
   Stage Maroc s'affiche.
5. Descends tout en bas de la page : tu dois lire
   **« ✓ Connecté à MySQL : les données sont enregistrées. »**
   Si tu lis « Données démo », voir la partie « Si ça ne
   marche pas » plus bas.

---

## Partie C — Variante : le site sur Vercel (démo seulement)

Tu peux aussi mettre le site seul sur Vercel (gratuit), mais
**sans base de données en ligne** : il affichera les données
démo. C'est utile juste pour montrer le design.

1. Va sur **vercel.com** et inscris-toi avec GitHub.
2. Clique sur **Add New → Project**, choisis le dépôt
   `ihssanesbaai04-stack/stage-maroc` et clique sur
   **Deploy**. (Le fichier `vercel.json` du projet règle
   déjà tout : pas besoin de toucher aux réglages.)
3. Tu reçois un lien du type
   `https://stage-maroc-xxx.vercel.app` : le site est en
   ligne, en « Données démo ».
4. Variante Netlify : même principe sur **netlify.com**
   (import du dépôt GitHub, le fichier `netlify.toml` du
   projet règle déjà le build : commande `npm run build`,
   dossier `dist`).

---

## Partie D — Tester le site en ligne (de bout en bout)

1. Ouvre le site en ligne et descends en bas de page :
   **« ✓ Connecté à MySQL »** doit être affiché.
2. Va dans **Offres**, ouvre une offre et clique sur
   **Postuler**. Remplis le formulaire (la lettre de
   motivation doit faire au moins 20 caractères) et envoie.
3. Va dans **Mes candidatures** : ta candidature est là,
   avec le statut **« En attente »**.
4. Va dans **Espace entreprise**, trouve ta candidature et
   clique sur **Accepter** : dans **Mes candidatures**,
   le statut passe à **« Acceptée »**.
5. Pour être sûre à 100 % : dans phpMyAdmin d'InfinityFree,
   ouvre la table `candidatures` : ta candidature y est bien
   enregistrée. C'est la preuve que le site est vraiment
   connecté à la base en ligne.

---

## Si ça ne marche pas

- **Le bas de page dit « Données démo »**
  → L'API n'est pas joignable. Vérifie dans l'ordre :
  1. l'étape A-11 : est-ce que `.../api/offres.php` affiche
     bien du JSON dans ton navigateur ?
  2. les 4 valeurs dans `api/config.php` (étape A-9).
  3. que les tables existent bien dans phpMyAdmin (étape A-6).
  4. que le fichier `.env` contenait bien `VITE_API_URL=/api`
     **avant** le `npm run build`, et que tu as bien
     re-téléversé le nouveau `dist/` après.
- **Page blanche**
  → Le contenu de `dist/` n'est pas au bon endroit : il doit
  être à la racine de `htdocs`, avec `index.html` visible
  directement dans `htdocs`.
- **Erreur 500 quand tu ouvres `.../api/offres.php`**
  → Les identifiants MySQL dans `config.php` sont faux :
  reprends l'étape A-9.
- **« This site requires Javascript »**
  → C'est le contrôle de sécurité d'InfinityFree. Recharge
  simplement la page dans ton navigateur : il passe le
  contrôle tout seul. Les appels du site (sur le même
  domaine) passent ensuite normalement.

---

## Les limites du gratuit (à savoir)

- InfinityFree gratuit est suffisant pour un projet d'école,
  mais il a des limites : le site peut être lent parfois, et
  le nombre de visites par jour est limité. Pour un vrai site
  avec beaucoup de visiteurs, il faudrait un hébergement
  payant (quelques euros par mois).
- Ne mets jamais de mot de passe important : les identifiants
  InfinityFree servent seulement pour ce projet de
  démonstration.
- Les offres et les entreprises affichées restent des
  **exemples** : pour un vrai site, il faudra les remplacer
  par de vraies entreprises et de vraies offres (avec le
  formulaire « Publier une offre » ou directement dans
  phpMyAdmin).
- Pense à refaire un `npm run build` et à re-téléverser
  `dist/` à chaque fois que tu changes le code du site.
  Le `api/` et la base de données, eux, n'ont pas besoin
  d'être re-téléversés à chaque fois.
