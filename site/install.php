<?php
declare(strict_types=1);
require_once __DIR__ . '/inc/core.php';
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
start_secure_session();
$error = '';
try {
    $installed = (int)db()->query("SELECT COUNT(*) FROM users WHERE role='admin'")->fetchColumn() > 0;
    if ($_SERVER['REQUEST_METHOD'] === 'POST' && !$installed) {
        if (!hash_equals(csrf(), (string)($_POST['csrf'] ?? ''))) throw new RuntimeException('Invalid CSRF token.');
        $cfg = app_config();
        if (strlen((string)($cfg['setup_key'] ?? '')) < 32 || str_starts_with($cfg['setup_key'], 'REPLACE_')) throw new RuntimeException('Set a random setup_key in inc/config.php first.');
        if (!hash_equals((string)$cfg['setup_key'], (string)($_POST['setup_key'] ?? ''))) throw new RuntimeException('Invalid setup key.');
        $nickname = trim((string)($_POST['nickname'] ?? ''));
        $password = (string)($_POST['password'] ?? '');
        if (!valid_nickname($nickname) || !valid_password($password)) throw new RuntimeException('Use a nickname (3–24 letters/numbers/_) and a password of 12–72 characters.');
        // Use a transaction and exclusive DB lock so two admin accounts cannot be seeded concurrently.
        db()->beginTransaction();
        db()->query('SELECT id FROM users LIMIT 1 FOR UPDATE');
        $check = (int)db()->query("SELECT COUNT(*) FROM users WHERE role='admin'")->fetchColumn();
        if ($check > 0) throw new RuntimeException('Administrator already exists.');
        $st = db()->prepare("INSERT INTO users (nickname,first_name,last_name,password_hash,role) VALUES (?, ?, ?, ?, 'admin')");
        $st->execute([$nickname,'Lev','Beloussov',password_hash($password,PASSWORD_DEFAULT)]);
        db()->commit();
        $installed = true;
    }
} catch (Throwable $e) {
    try { if (db()->inTransaction()) db()->rollBack(); } catch (Throwable $ignore) {}
    $error = $e->getMessage();
}
?><!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Owner setup · Lev</title><link rel="stylesheet" href="assets/style.css"></head><body class="setup-page"><main class="setup-card"><span class="eyebrow">ONE-TIME SETUP</span><h1>Owner account</h1><?php if ($error): ?><p class="alert" role="alert"><?= htmlspecialchars($error, ENT_QUOTES, 'UTF-8') ?></p><?php endif; ?><?php if (!empty($installed)): ?><p>Administrator already exists. You can sign in from the website. <strong>Delete install.php from the server after setup.</strong></p><a class="btn btn-primary" href="index.php">Open site</a><?php else: ?><p>Create the administrator after importing <code>inc/schema.sql</code>. Use the setup key from <code>inc/config.php</code>.</p><form method="post"><input type="hidden" name="csrf" value="<?= htmlspecialchars(csrf(), ENT_QUOTES, 'UTF-8') ?>"><label>Setup key<input name="setup_key" type="password" required autocomplete="off"></label><label>Admin nickname<input name="nickname" required minlength="3" maxlength="24" value="lev1106"></label><label>Admin password<input name="password" type="password" minlength="12" maxlength="72" required autocomplete="new-password"></label><button class="btn btn-primary" type="submit">Create admin</button></form><?php endif; ?></main></body></html>
