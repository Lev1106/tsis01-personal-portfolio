<?php
declare(strict_types=1);
require_once __DIR__ . '/inc/core.php';
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
try {
    start_secure_session();
    $action = $_GET['action'] ?? '';
    $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
    if ($method === 'GET') {
        if ($action === 'session') {
            $user = current_user();
            $unread = 0;
            if ($user && $user['role'] === 'admin') {
                $unread = (int)db()->query("SELECT COUNT(*) FROM messages WHERE visibility='private' AND admin_read_at IS NULL")->fetchColumn();
            }
            ok(['csrf' => csrf(), 'user' => $user, 'unread' => $unread]);
        }
        if ($action === 'guestbook') {
            $rows = db()->query("SELECT m.id, m.body, m.created_at, u.nickname FROM messages m JOIN users u ON u.id = m.user_id WHERE m.visibility='public' AND m.status='visible' ORDER BY m.id DESC LIMIT 60")->fetchAll();
            ok(['messages' => $rows]);
        }
        if ($action === 'mine') {
            $id = require_user();
            $st = db()->prepare("SELECT id,body,created_at,reply_text,replied_at FROM messages WHERE user_id=? AND visibility='private' ORDER BY id DESC LIMIT 40");
            $st->execute([$id]); ok(['messages' => $st->fetchAll()]);
        }
        if ($action === 'inbox') {
            require_admin();
            $st = db()->query("SELECT m.id,m.visibility,m.body,m.status,m.admin_read_at,m.created_at,m.reply_text,m.replied_at,u.nickname,u.first_name,u.last_name FROM messages m JOIN users u ON u.id=m.user_id ORDER BY m.id DESC LIMIT 150");
            ok(['messages' => $st->fetchAll()]);
        }
        fail('Unknown endpoint.', 404);
    }
    if ($method !== 'POST') fail('Method not allowed.', 405);
    csrf_check();
    $d = post_json();
    if ($action === 'register') {
        throttle_session('register', 5, 3600);
        if (field($d, 'website') !== '') fail('Invalid request.'); // honeypot
        $nickname = field($d, 'nickname'); $first = field($d, 'first_name'); $last = field($d, 'last_name');
        $password = isset($d['password']) && is_string($d['password']) ? $d['password'] : '';
        if (!valid_nickname($nickname)) fail('Nickname must contain 3–24 Latin letters, numbers or _.');
        if (!valid_person_name($first) || !valid_person_name($last)) fail('Please enter valid first and last names.');
        if (!valid_password($password)) fail('Password must be 12–72 characters.');
        $hash = password_hash($password, PASSWORD_DEFAULT);
        try {
            $st = db()->prepare('INSERT INTO users (nickname,first_name,last_name,password_hash) VALUES (?,?,?,?)');
            $st->execute([$nickname,$first,$last,$hash]);
        } catch (PDOException $e) {
            if ($e->getCode() === '23000') fail('Nickname already in use.', 409);
            throw $e;
        }
        session_regenerate_id(true); $_SESSION['uid'] = (int)db()->lastInsertId();
        ok(['user' => current_user()]);
    }
    if ($action === 'login') {
        throttle_session('login', 12, 900);
        $nickname = field($d, 'nickname'); $password = isset($d['password']) && is_string($d['password']) ? $d['password'] : '';
        $st = db()->prepare('SELECT id,password_hash,failed_logins,locked_until FROM users WHERE nickname=? LIMIT 1');
        $st->execute([$nickname]); $row = $st->fetch();
        $dummyHash = '$2y$10$tNiqCQ3X2FTVu0Gdf6jQSeVKokYqdNVyPXw0X4briDt58Vemhu.U6';
        $matches = password_verify($password, $row['password_hash'] ?? $dummyHash);
        if ($row && $row['locked_until'] && strtotime($row['locked_until']) > time()) fail('Temporarily locked. Try again later.', 429);
        if (!$row || !$matches) {
            if ($row) {
                $count = (int)$row['failed_logins'] + 1;
                $lock = $count >= 8 ? date('Y-m-d H:i:s', time() + 900) : null;
                $u = db()->prepare('UPDATE users SET failed_logins=?,locked_until=? WHERE id=?');
                $u->execute([$count >= 8 ? 0 : $count,$lock,$row['id']]);
            }
            fail('Invalid nickname or password.', 401);
        }
        db()->prepare('UPDATE users SET failed_logins=0,locked_until=NULL WHERE id=?')->execute([$row['id']]);
        session_regenerate_id(true); $_SESSION['uid'] = (int)$row['id']; ok(['user' => current_user()]);
    }
    if ($action === 'logout') {
        $_SESSION = []; session_regenerate_id(true); $_SESSION['csrf'] = bin2hex(random_bytes(32));
        ok(['csrf' => csrf()]);
    }
    if ($action === 'message') {
        $uid = require_user(); throttle_session('message', 12, 3600);
        $kind = field($d, 'visibility'); $body = field($d, 'body');
        if (!in_array($kind, ['public','private'], true)) fail('Select the message type.');
        if (!valid_message($body)) fail('Write 10–800 characters.');
        // Server-side cooldown survives new sessions.
        $st = db()->prepare('SELECT created_at FROM messages WHERE user_id=? ORDER BY id DESC LIMIT 1');
        $st->execute([$uid]); $last = $st->fetchColumn();
        if ($last && strtotime($last) > time() - 25) fail('Please wait 25 seconds between messages.', 429);
        $st = db()->prepare('INSERT INTO messages (user_id,visibility,body) VALUES (?,?,?)');
        $st->execute([$uid,$kind,$body]); ok(['id' => (int)db()->lastInsertId()]);
    }
    if ($action === 'moderate') {
        require_admin(); $id = filter_var($d['id'] ?? null, FILTER_VALIDATE_INT);
        $status = field($d, 'status');
        if (!$id || !in_array($status, ['visible','hidden'], true)) fail('Invalid moderation request.');
        $st = db()->prepare("UPDATE messages SET status=? WHERE id=? AND visibility='public'");
        $st->execute([$status,$id]); ok();
    }
    if ($action === 'reply') {
        require_admin(); $id = filter_var($d['id'] ?? null, FILTER_VALIDATE_INT); $body = field($d, 'body');
        if (!$id || !valid_message($body)) fail('Reply must be 10–800 characters.');
        $st = db()->prepare("UPDATE messages SET reply_text=?,replied_at=NOW(),admin_read_at=COALESCE(admin_read_at,NOW()) WHERE id=? AND visibility='private'");
        $st->execute([$body,$id]); if (!$st->rowCount()) fail('Message not found.', 404); ok();
    }
    if ($action === 'read') {
        require_admin(); $id = filter_var($d['id'] ?? null, FILTER_VALIDATE_INT);
        if (!$id) fail('Invalid message ID.');
        $st = db()->prepare("UPDATE messages SET admin_read_at=COALESCE(admin_read_at,NOW()) WHERE id=? AND visibility='private'");
        $st->execute([$id]); ok();
    }
    fail('Unknown endpoint.', 404);
} catch (PDOException $e) {
    error_log('Database error in portfolio: ' . $e->getMessage());
    fail('Database connection or query failed. Contact the site owner.', 503);
} catch (Throwable $e) {
    error_log('Portfolio error: ' . $e->getMessage());
    fail('The site is not configured or temporarily unavailable.', 503);
}
