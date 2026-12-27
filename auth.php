<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

$creds_file = __DIR__ . '/credentials.json';

function load_creds() {
    global $creds_file;
    if (!file_exists($creds_file)) {
        return ['login' => 'tce', 'password' => password_hash('Rus_2110', PASSWORD_DEFAULT)];
    }
    return json_decode(file_get_contents($creds_file), true);
}

function save_creds($creds) {
    global $creds_file;
    file_put_contents($creds_file, json_encode($creds, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
}

$input = json_decode(file_get_contents('php://input'), true);
$action = $input['action'] ?? '';

// --- Вход ---
if ($action === 'login') {
    $creds = load_creds();
    $login = $input['login'] ?? '';
    $pass = $input['password'] ?? '';

    if ($login === $creds['login'] && password_verify($pass, $creds['password'])) {
        $_SESSION['admin_auth'] = true;
        $_SESSION['admin_user'] = $login;
        echo json_encode(['ok' => true]);
    } else {
        http_response_code(401);
        echo json_encode(['error' => 'Неверный логин или пароль']);
    }
    exit;
}

// --- Проверка сессии ---
if ($action === 'check') {
    echo json_encode(['auth' => !empty($_SESSION['admin_auth'])]);
    exit;
}

// --- Выход ---
if ($action === 'logout') {
    session_destroy();
    echo json_encode(['ok' => true]);
    exit;
}

// --- Смена логина/пароля ---
if ($action === 'change_credentials') {
    if (empty($_SESSION['admin_auth'])) {
        http_response_code(401);
        echo json_encode(['error' => 'Не авторизован']);
        exit;
    }

    $creds = load_creds();
    $old_pass = $input['old_password'] ?? '';

    if (!password_verify($old_pass, $creds['password'])) {
        http_response_code(403);
        echo json_encode(['error' => 'Неверный текущий пароль']);
        exit;
    }

    $new_login = trim($input['new_login'] ?? '');
    $new_pass = $input['new_password'] ?? '';

    if (strlen($new_login) < 2) {
        http_response_code(400);
        echo json_encode(['error' => 'Логин минимум 2 символа']);
        exit;
    }
    if (strlen($new_pass) < 4) {
        http_response_code(400);
        echo json_encode(['error' => 'Пароль минимум 4 символа']);
        exit;
    }

    $creds['login'] = $new_login;
    $creds['password'] = password_hash($new_pass, PASSWORD_DEFAULT);
    save_creds($creds);

    $_SESSION['admin_user'] = $new_login;
    echo json_encode(['ok' => true]);
    exit;
}

http_response_code(400);
echo json_encode(['error' => 'Unknown action']);
