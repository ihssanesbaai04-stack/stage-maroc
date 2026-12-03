<?php
/**
 * Stage Maroc — candidature-statut.php
 * L'entreprise accepte ou refuse une candidature (table « candidatures »).
 *
 *   POST /candidature-statut.php
 *   Corps JSON : { "id": 103, "statut": "acceptee" | "refusee" }
 *
 * Le statut en base est l'ENUM : 'En attente', 'Acceptée', 'Refusée'.
 * Après la mise à jour, le candidat voit le nouveau statut
 * dans « Mes candidatures » (le site recharge la liste).
 */
require __DIR__ . '/config.php';

requireMethod('POST');
$data = jsonBody();

$id = (int) ($data['id'] ?? 0);
$statut = trim((string) ($data['statut'] ?? ''));

if ($id <= 0) {
    jsonError('Candidature invalide.');
}

// On accepte les deux écritures : « acceptee » (site) ou « Acceptée » (base).
$map = ['acceptee' => 'Acceptée', 'refusee' => 'Refusée'];
$key = strtolower($statut);
if (!isset($map[$key]) && !in_array($statut, ['Acceptée', 'Refusée'], true)) {
    jsonError('Statut invalide : acceptee ou refusee attendu.');
}
$nouveauStatut = $map[$key] ?? $statut;

$stmt = db()->prepare('UPDATE candidatures SET statut = ? WHERE id = ?');
$stmt->execute([$nouveauStatut, $id]);
if ($stmt->rowCount() === 0) {
    jsonError('Candidature introuvable.', 404);
}

$stmt = db()->prepare(
    'SELECT c.*, u.nom_complet, u.email
     FROM candidatures c
     JOIN utilisateurs u ON u.id = c.utilisateur_id
     WHERE c.id = ?'
);
$stmt->execute([$id]);
$row = $stmt->fetch();
if (!$row) {
    jsonError('Candidature introuvable.', 404);
}

jsonOk([
    'id' => (int) $row['id'],
    'offerId' => (int) $row['offre_id'],
    'candidate' => $row['nom_complet'],
    'email' => $row['email'],
    'status' => $nouveauStatut === 'Acceptée' ? 'acceptee' : 'refusee',
    'statut' => $nouveauStatut,
]);
