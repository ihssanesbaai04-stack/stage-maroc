<?php
/**
 * Stage Maroc — admin.php
 * Statistiques de l'espace admin (tables « offres », « entreprises »,
 * « candidatures »).
 *
 *   GET /admin.php
 *   Renvoie : compteurs, offres par domaine, entreprises en attente
 *   de validation (verifiee = 0) et offres signalées.
 *
 * Remarque : la base n'a pas de table de signalements, donc la liste
 * « reported » est vide tant qu'aucune table de signalements n'existe.
 * Les signalements de la démo restent gérés côté navigateur.
 */
require __DIR__ . '/config.php';

requireMethod('GET');
$pdo = db();

// --- Compteurs ---
$stats = [
    'offres' => (int) $pdo->query('SELECT COUNT(*) FROM offres WHERE active = 1')->fetchColumn(),
    'entreprises' => (int) $pdo->query('SELECT COUNT(*) FROM entreprises')->fetchColumn(),
    'candidatures' => (int) $pdo->query('SELECT COUNT(*) FROM candidatures')->fetchColumn(),
    'acceptees' => (int) $pdo->query("SELECT COUNT(*) FROM candidatures WHERE statut = 'Acceptée'")->fetchColumn(),
];

// --- Offres par domaine ---
$stmt = $pdo->query(
    'SELECT domaine AS domain, COUNT(*) AS count
     FROM offres WHERE active = 1 GROUP BY domaine ORDER BY count DESC'
);
$byDomain = array_map(static function (array $row): array {
    return ['domain' => $row['domain'], 'count' => (int) $row['count']];
}, $stmt->fetchAll());

// --- Entreprises en attente de validation (verifiee = 0) ---
$stmt = $pdo->query(
    'SELECT nom_entreprise AS name, ville AS city, secteur AS sector
     FROM entreprises WHERE verifiee = 0 ORDER BY date_inscription DESC'
);
$pending = $stmt->fetchAll();

jsonOk([
    'stats' => $stats,
    'byDomain' => $byDomain,
    'pendingCompanies' => $pending,
    'reported' => [], // pas de table de signalements dans la base
]);
