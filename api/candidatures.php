<?php
/**
 * Stage Maroc — candidatures.php
 * API des candidatures (table « candidatures »).
 *
 *   GET  /candidatures.php              → toutes les candidatures
 *   GET  /candidatures.php?offerId=1    → celles d'une offre
 *   GET  /candidatures.php?mine=1       → celles du candidat démo (id 1)
 *   POST /candidatures.php              → envoyer une candidature (JSON)
 *
 * La table ne contient que : offre_id, utilisateur_id,
 * lettre_motivation, statut, date_candidature.
 * Le téléphone, la disponibilité et le nom du fichier CV ne sont
 * pas stockés dans la base : ils sont renvoyés vides ici.
 * Le statut est renvoyé en minuscules pour le site
 * (« attente », « acceptee », « refusee »).
 */
require __DIR__ . '/config.php';

/** Convertit une ligne de la base en candidature au format du site. */
function mapCandidature(array $row): array
{
    $statut = $row['statut'] ?? 'En attente';
    $status = $statut === 'Acceptée' ? 'acceptee'
        : ($statut === 'Refusée' ? 'refusee' : 'attente');
    return [
        'id' => (int) $row['id'],
        'offerId' => (int) $row['offre_id'],
        'candidate' => $row['nom_complet'] ?? '',
        'email' => $row['email'] ?? '',
        'phone' => '', // pas de colonne téléphone dans la table candidatures
        'dispo' => '', // pas de colonne disponibilité dans la table
        'letter' => $row['lettre_motivation'] ?? '',
        'cv' => '', // pas de colonne fichier CV dans la table
        'date' => substr((string) ($row['date_candidature'] ?? ''), 0, 10),
        'status' => $status,
        // Démo : le candidat n° 1 (Ihssane Sbaai, données d'exemple) est « moi ».
        'mine' => (int) $row['utilisateur_id'] === 1,
    ];
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $sql = 'SELECT c.*, u.nom_complet, u.email
            FROM candidatures c
            JOIN utilisateurs u ON u.id = c.utilisateur_id';
    $params = [];
    $where = [];

    if (!empty($_GET['offerId'])) {
        $where[] = 'c.offre_id = ?';
        $params[] = (int) $_GET['offerId'];
    }
    if (!empty($_GET['mine'])) {
        $where[] = 'c.utilisateur_id = 1'; // candidat démo
    }
    if ($where) {
        $sql .= ' WHERE ' . implode(' AND ', $where);
    }
    $sql .= ' ORDER BY c.date_candidature DESC';

    $stmt = db()->prepare($sql);
    $stmt->execute($params);
    jsonOk(array_map('mapCandidature', $stmt->fetchAll()));
}

if ($method === 'POST') {
    requireMethod('POST');
    $data = jsonBody();

    // --- Validation (mêmes règles que le formulaire du site) ---
    $offerId = (int) ($data['offerId'] ?? 0);
    $name = trim((string) ($data['name'] ?? ''));
    $email = trim((string) ($data['email'] ?? ''));
    $letter = trim((string) ($data['letter'] ?? ''));
    $cv = trim((string) ($data['cv'] ?? ''));
    if ($offerId <= 0) {
        jsonError('Offre invalide.');
    }
    if ($name === '' || $email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        jsonError('Nom et e-mail valide obligatoires.');
    }
    if (mb_strlen($letter) < 20) {
        jsonError('La lettre de motivation doit contenir au moins 20 caractères.');
    }
    if ($cv === '') {
        jsonError('Le CV est obligatoire.');
    }

    $pdo = db();

    // L'offre doit exister.
    $stmt = $pdo->prepare('SELECT id FROM offres WHERE id = ? AND active = 1');
    $stmt->execute([$offerId]);
    if (!$stmt->fetchColumn()) {
        jsonError('Offre introuvable.', 404);
    }

    // --- Retrouver le candidat par son e-mail, ou le créer ---
    $stmt = $pdo->prepare('SELECT id FROM utilisateurs WHERE email = ?');
    $stmt->execute([$email]);
    $userId = $stmt->fetchColumn();
    if (!$userId) {
        $stmt = $pdo->prepare(
            'INSERT INTO utilisateurs (nom_complet, email, mot_de_passe, telephone)
             VALUES (?, ?, ?, ?)'
        );
        $stmt->execute([
            $name,
            $email,
            password_hash('stage-maroc', PASSWORD_DEFAULT),
            trim((string) ($data['phone'] ?? '')),
        ]);
        $userId = (int) $pdo->lastInsertId();
    }

    // Une seule candidature par candidat et par offre (évite les doublons).
    $stmt = $pdo->prepare('SELECT id FROM candidatures WHERE offre_id = ? AND utilisateur_id = ?');
    $stmt->execute([$offerId, $userId]);
    if ($stmt->fetchColumn()) {
        jsonError('Tu as déjà postulé à cette offre.', 409);
    }

    $stmt = $pdo->prepare(
        'INSERT INTO candidatures (offre_id, utilisateur_id, lettre_motivation, statut)
         VALUES (?, ?, ?, \'En attente\')'
    );
    $stmt->execute([$offerId, $userId, $letter]);

    $stmt = $pdo->prepare(
        'SELECT c.*, u.nom_complet, u.email
         FROM candidatures c
         JOIN utilisateurs u ON u.id = c.utilisateur_id
         WHERE c.id = ?'
    );
    $stmt->execute([(int) $pdo->lastInsertId()]);
    jsonOk(mapCandidature($stmt->fetch()), 201);
}

jsonError('Méthode non autorisée.', 405);
