<?php
/**
 * Stage Maroc — config.php
 * Connexion à la base de données MySQL (XAMPP) avec PDO.
 *
 * Réglages par défaut de XAMPP :
 *   - Hôte : localhost
 *   - Base : stage_maroc   (créée par le fichier stage_maroc.sql)
 *   - Utilisateur : root
 *   - Mot de passe : (vide)
 *
 * Toutes les requêtes du backend utilisent des requêtes préparées
 * (prepare / execute) : aucune donnée envoyée par l'utilisateur
 * n'est jamais collée directement dans une requête SQL,
 * ce qui protège contre les injections SQL.
 */

// --- Réglages de la base de données ---
// En local (XAMPP), ne rien changer : les valeurs par défaut suffisent.
// En ligne (InfinityFree ou autre hébergeur), deux choix :
//   1. Modifier directement les 4 valeurs ci-dessous avec celles
//      données par l'hébergeur (le plus simple, voir DEPLOYMENT.md).
//   2. Ou définir les variables d'environnement DB_HOST, DB_NAME,
//      DB_USER et DB_PASS sur le serveur : elles sont lues en priorité.
define('DB_HOST', getenv('DB_HOST') ?: 'localhost');
define('DB_NAME', getenv('DB_NAME') ?: 'stage_maroc');
define('DB_USER', getenv('DB_USER') ?: 'root');
define('DB_PASS', getenv('DB_PASS') ?: ''); // vide par défaut sous XAMPP

// --- En-têtes : on répond toujours en JSON ---
header('Content-Type: application/json; charset=utf-8');

// CORS : autorise le site React (qui tourne sur localhost) à appeler l'API.
// En local seulement : ne pas utiliser « * » sur un serveur public.
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Réponse immédiate aux requêtes de vérification du navigateur (preflight).
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

/**
 * Renvoie la connexion PDO (une seule connexion partagée).
 * En cas d'échec, on renvoie une erreur JSON et on arrête.
 */
function db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        try {
            $pdo = new PDO(
                'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
                DB_USER,
                DB_PASS,
                [
                    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                    PDO::ATTR_EMULATE_PREPARES => false,
                ]
            );
        } catch (PDOException $e) {
            jsonError('Connexion à la base de données impossible. Vérifiez que MySQL tourne dans XAMPP et que la base « stage_maroc » a été importée.', 500);
        }
    }
    return $pdo;
}

/** Envoie une réponse JSON de succès et arrête le script. */
function jsonOk($data, int $code = 200): void
{
    http_response_code($code);
    echo json_encode(['ok' => true, 'data' => $data], JSON_UNESCAPED_UNICODE);
    exit;
}

/** Envoie une réponse JSON d'erreur et arrête le script. */
function jsonError(string $message, int $code = 400): void
{
    http_response_code($code);
    echo json_encode(['ok' => false, 'error' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Lit le corps JSON d'une requête POST et le renvoie en tableau.
 * Si le JSON est invalide, on renvoie une erreur.
 */
function jsonBody(): array
{
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    if (!is_array($data)) {
        jsonError('Corps de la requête invalide : JSON attendu.');
    }
    return $data;
}

/** N'accepte que la méthode donnée (GET ou POST), sinon erreur 405. */
function requireMethod(string $method): void
{
    if ($_SERVER['REQUEST_METHOD'] !== $method) {
        jsonError('Méthode non autorisée : utilisez ' . $method . '.', 405);
    }
}
