<?php
declare(strict_types=1);

function app_config(): array {
    $path = __DIR__ . '/config.php';
    if (!is_file($path)) throw new RuntimeException('Project is not configured. Follow DEPLOY.md.');
    return require $path;
}
function db(): PDO {
    static $pdo = null;
    if ($pdo) return $pdo;
    $c = app_config();
    $pdo = new PDO('mysql:host=' . $c['db_host'] . ';dbname=' . $c['db_name'] . ';charset=utf8mb4', $c['db_user'], $c['db_pass'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    return $pdo;
}
function start_secure_session(): void {
    if (session_status() === PHP_SESSION_ACTIVE) return;
    $cfg = is_file(__DIR__ . '/config.php') ? app_config() : [];
    session_name('lev_session');
    session_set_cookie_params([
        'lifetime' => 0, 'path' => '/', 'httponly' => true,
        'secure' => (bool)($cfg['force_secure_cookies'] ?? true), 'samesite' => 'Lax',
    ]);
    ini_set('session.use_strict_mode', '1');
    session_start();
    if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));
}
function csrf(): string { start_secure_session(); return (string)$_SESSION['csrf']; }
function csrf_check(): void {
    $supplied = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    if (!is_string($supplied) || !hash_equals(csrf(), $supplied)) fail('Security token expired. Refresh and retry.', 403);
}
function fail(string $message, int $status=400): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode(['ok' => false, 'error' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}
function ok(array $value=[]): never {
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode(['ok' => true] + $value, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}
function post_json(): array {
    $raw = file_get_contents('php://input');
    if (strlen($raw ?: '') > 10000) fail('Request is too large.', 413);
    $data = json_decode($raw ?: '{}', true);
    if (!is_array($data)) fail('Invalid JSON.');
    return $data;
}
function field(array $data, string $key): string {
    $value = $data[$key] ?? '';
    return is_string($value) ? trim($value) : '';
}
function valid_nickname(string $name): bool { return preg_match('/\A[A-Za-z0-9_]{3,24}\z/D', $name) === 1; }
function valid_person_name(string $name): bool {
    return strlen($name) <= 160 && preg_match('/\A[\p{L}\p{M}][\p{L}\p{M} .\x27\-]{0,47}\z/u', $name) === 1;
}
function valid_password(string $password): bool { return strlen($password) <= 72 && preg_match('/\A.{12,72}\z/us', $password) === 1; }
function valid_message(string $body): bool {
    return strlen($body) >= 10 && strlen($body) <= 3000 && preg_match('/\A.{10,800}\z/us', $body) === 1;
}
function user_id(): ?int { start_secure_session(); return isset($_SESSION['uid']) ? (int)$_SESSION['uid'] : null; }
function require_user(): int { $id = user_id(); if (!$id) fail('Please log in first.', 401); return $id; }
function current_user(): ?array {
    $id = user_id(); if (!$id) return null;
    $stmt = db()->prepare('SELECT id,nickname,first_name,last_name,role,created_at FROM users WHERE id=?');
    $stmt->execute([$id]); $user = $stmt->fetch(); return $user ?: null;
}
function require_admin(): int {
    $user = current_user(); if (!$user || $user['role'] !== 'admin') fail('Forbidden.', 403);
    return (int)$user['id'];
}
function throttle_session(string $scope, int $count, int $seconds): void {
    start_secure_session(); $key = 'limits_' . $scope;
    $_SESSION[$key] = array_values(array_filter($_SESSION[$key] ?? [], fn($t) => is_int($t) && $t > time() - $seconds));
    if (count($_SESSION[$key]) >= $count) fail('Too many attempts. Try again later.', 429);
    $_SESSION[$key][] = time();
}
