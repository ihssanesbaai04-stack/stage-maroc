<?php
/**
 * Stage Maroc — offres.php
 * API des offres de stage (table « offres » + « entreprises »).
 *
 *   GET  /offres.php                     → liste des offres actives
 *   GET  /offres.php?domaine=X&ville=Y&type=Z&q=mot
 *                                         → liste filtrée (recherche)
 *   GET  /offres.php?id=3                → une seule offre
 *   POST /offres.php                     → créer une offre (JSON)
 *
 * Les colonnes de la base (stage_maroc.sql) sont converties ici
 * vers le format attendu par le site React :
 *   titre → title, nom_entreprise → company, type_stage → type,
 *   duree → duration, remuneration → salary (nombre en DH),
 *   missions (texte) → missions (liste), competences → skills.
 * La base n'a pas de colonne « profile » ni « featured » :
 * profile est renvoyé vide et featured vaut toujours false.
 */
require __DIR__ . '/config.php';

/** Convertit une ligne de la base en offre au format du site. */
function mapOffre(array $row): array
{
    // Salaire : on extrait le nombre de « remuneration » (« 2000 DH / mois » → 2000).
    $salary = 0;
    if (preg_match('/(\d+)/', (string) ($row['remuneration'] ?? ''), $m)) {
        $salary = (int) $m[1];
    }
    // Missions : une par ligne dans le champ TEXT.
    $missions = array_values(array_filter(array_map(
        'trim',
        explode("\n", (string) ($row['missions'] ?? ''))
    )));
    // Compétences : séparées par des virgules.
    $skills = array_values(array_filter(array_map(
        'trim',
        explode(',', (string) ($row['competences'] ?? ''))
    )));
    return [
        'id' => (int) $row['id'],
        'title' => $row['titre'],
        'company' => $row['nom_entreprise'],
        'city' => $row['ville'],
        'domain' => $row['domaine'],
        'type' => $row['type_stage'] ?? '',
        'duration' => $row['duree'] ?? '',
        'salary' => $salary,
        'remuneration' => $row['remuneration'] ?? '',
        'periode' => $row['periode'] ?? '',
        'date' => substr((string) ($row['date_publication'] ?? ''), 0, 10),
        'featured' => false,
        'desc' => $missions ? $missions[0] : '',
        'missions' => $missions,
        'skills' => $skills,
        'profile' => '', // pas de colonne « profile » dans la table offres
    ];
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    // --- Une seule offre : ?id=3 ---
    if (isset($_GET['id'])) {
        $stmt = db()->prepare(
            'SELECT o.*, e.nom_entreprise
             FROM offres o
             JOIN entreprises e ON e.id = o.entreprise_id
             WHERE o.id = ? AND o.active = 1'
        );
        $stmt->execute([(int) $_GET['id']]);
        $row = $stmt->fetch();
        if (!$row) {
            jsonError('Offre introuvable.', 404);
        }
        jsonOk(mapOffre($row));
    }

    // --- Liste des offres, avec filtres facultatifs ---
    // ?domaine=Développement Web&ville=Rabat&type=Hybride&q=react
    $sql = 'SELECT o.*, e.nom_entreprise
            FROM offres o
            JOIN entreprises e ON e.id = o.entreprise_id
            WHERE o.active = 1';
    $params = [];

    if (!empty($_GET['domaine'])) {
        $sql .= ' AND o.domaine = ?';
        $params[] = $_GET['domaine'];
    }
    if (!empty($_GET['ville'])) {
        $sql .= ' AND o.ville = ?';
        $params[] = $_GET['ville'];
    }
    if (!empty($_GET['type'])) {
        $sql .= ' AND o.type_stage = ?';
        $params[] = $_GET['type'];
    }
    if (!empty($_GET['q'])) {
        $sql .= ' AND (o.titre LIKE ? OR e.nom_entreprise LIKE ?)';
        $like = '%' . $_GET['q'] . '%';
        $params[] = $like;
        $params[] = $like;
    }
    $sql .= ' ORDER BY o.date_publication DESC';

    $stmt = db()->prepare($sql);
    $stmt->execute($params);
    jsonOk(array_map('mapOffre', $stmt->fetchAll()));
}

if ($method === 'POST') {
    requireMethod('POST');
    $data = jsonBody();

    // --- Validation (mêmes règles que le formulaire du site) ---
    $title = trim((string) ($data['title'] ?? ''));
    $company = trim((string) ($data['company'] ?? ''));
    $city = trim((string) ($data['city'] ?? ''));
    $domain = trim((string) ($data['domain'] ?? ''));
    if ($title === '' || $company === '' || $city === '' || $domain === '') {
        jsonError('Titre, entreprise, ville et domaine sont obligatoires.');
    }
    $desc = trim((string) ($data['desc'] ?? ''));
    if (mb_strlen($desc) < 15) {
        jsonError('La description doit contenir au moins 15 caractères.');
    }

    $pdo = db();

    // --- Retrouver l'entreprise par son nom, ou la créer si elle n'existe pas ---
    $stmt = $pdo->prepare('SELECT id FROM entreprises WHERE nom_entreprise = ?');
    $stmt->execute([$company]);
    $entrepriseId = $stmt->fetchColumn();
    if (!$entrepriseId) {
        // L'e-mail est obligatoire dans la table : on en génère un provisoire.
        $slug = preg_replace('/[^a-z0-9]+/', '-', strtolower(iconv('UTF-8', 'ASCII//TRANSLIT', $company)));
        $stmt = $pdo->prepare(
            'INSERT INTO entreprises (nom_entreprise, email, mot_de_passe, ville, verifiee)
             VALUES (?, ?, ?, ?, 0)'
        );
        $stmt->execute([$company, 'contact@' . trim($slug, '-') . '.local', password_hash('stage-maroc', PASSWORD_DEFAULT), $city]);
        $entrepriseId = (int) $pdo->lastInsertId();
    }

    // --- Missions (liste → texte, une par ligne) et compétences (liste → texte) ---
    $missions = is_array($data['missions'] ?? null) ? $data['missions'] : [$desc];
    $skills = is_array($data['skills'] ?? null) ? $data['skills'] : [];
    $salary = (int) ($data['salary'] ?? 0);

    $stmt = $pdo->prepare(
        'INSERT INTO offres
            (entreprise_id, titre, domaine, ville, duree, missions, competences,
             type_stage, remuneration, active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)'
    );
    $stmt->execute([
        $entrepriseId,
        $title,
        $domain,
        $city,
        trim((string) ($data['duration'] ?? '')),
        implode("\n", array_map('trim', $missions)),
        implode(', ', array_map('trim', $skills)),
        trim((string) ($data['type'] ?? '')),
        $salary > 0 ? $salary . ' DH / mois' : 'Non rémunéré',
    ]);

    // On renvoie l'offre créée, dans le même format que la liste.
    $stmt = $pdo->prepare(
        'SELECT o.*, e.nom_entreprise
         FROM offres o
         JOIN entreprises e ON e.id = o.entreprise_id
         WHERE o.id = ?'
    );
    $stmt->execute([(int) $pdo->lastInsertId()]);
    jsonOk(mapOffre($stmt->fetch()), 201);
}

jsonError('Méthode non autorisée.', 405);
