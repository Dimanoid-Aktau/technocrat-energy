<?php
/**
 * Приём заявок с формы. Положить рядом с index.html на хостинге с PHP.
 * Проверить можно так: открыть send.php в браузере — должно ответить «Метод не поддерживается».
 */

$TO      = 'Info@technocratenergy.com';
$FROM    = 'no-reply@technocratenergy.com'; // адрес НА ВАШЕМ домене, иначе SPF/DKIM отправят письмо в спам
$SUBJECT = 'Заявка с сайта technocratenergy.com';

/** Обрезает и чистит значение. \r убираем, иначе через поле можно подделать заголовки письма. */
function clean($v, $max = 2000) {
    if (!is_string($v)) return '';
    $v = str_replace(array("\r", "\0"), '', trim($v));
    return function_exists('mb_substr') ? mb_substr($v, 0, $max) : substr($v, 0, $max);
}

/** Кириллица в теме письма: без этого почтовики покажут кракозябры. */
function mime($s) {
    return '=?UTF-8?B?' . base64_encode($s) . '?=';
}

$ajax = isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;

function finish($ok, $msg, $ajax) {
    http_response_code($ok ? 200 : 400);
    if ($ajax) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(array('ok' => $ok, 'error' => $ok ? null : $msg), JSON_UNESCAPED_UNICODE);
    } else {
        // запасной путь, когда у посетителя отключён JavaScript
        header('Content-Type: text/html; charset=utf-8');
        echo '<!doctype html><html lang="ru"><meta charset="utf-8"><title>Technocrat Energy</title>'
           . '<body style="background:#07090d;color:#eef2f7;font:16px/1.7 system-ui,sans-serif;padding:80px 20px;text-align:center">'
           . '<p>' . htmlspecialchars($msg, ENT_QUOTES, 'UTF-8') . '</p>'
           . '<p><a style="color:#ffb020" href="index.html">← Вернуться на сайт</a></p>';
    }
    exit;
}

if (!isset($_SERVER['REQUEST_METHOD']) || $_SERVER['REQUEST_METHOD'] !== 'POST') {
    finish(false, 'Метод не поддерживается.', $ajax);
}

// honeypot: поле скрыто от людей, заполняют его только боты. Делаем вид, что всё хорошо.
if (clean(isset($_POST['botcheck']) ? $_POST['botcheck'] : '') !== '') {
    finish(true, 'Спасибо!', $ajax);
}

$name    = clean(isset($_POST['name'])    ? $_POST['name']    : '', 120);
$contact = clean(isset($_POST['contact']) ? $_POST['contact'] : '', 160);
$topic   = clean(isset($_POST['topic'])   ? $_POST['topic']   : '', 120);
$task    = clean(isset($_POST['task'])    ? $_POST['task']    : '', 4000);
$lang    = clean(isset($_POST['lang'])    ? $_POST['lang']    : '', 8);

if ($name === '' || $contact === '') {
    finish(false, 'Заполните имя и контакт.', $ajax);
}

$body = "Имя: {$name}\n"
      . "Контакт: {$contact}\n"
      . "Направление: {$topic}\n"
      . "Язык страницы: {$lang}\n"
      . "Время: " . date('Y-m-d H:i:s') . "\n\n"
      . "Задача:\n{$task}\n";

$headers = array(
    'From: ' . mime('Technocrat Energy') . ' <' . $FROM . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
);
// Reply-To ставим только если в контакте действительно e-mail — иначе письмо отбракует почтовый сервер
if (filter_var($contact, FILTER_VALIDATE_EMAIL)) {
    $headers[] = 'Reply-To: ' . $contact;
}

$sent = @mail($TO, mime($SUBJECT), $body, implode("\r\n", $headers));

finish(
    $sent,
    $sent ? 'Заявка отправлена. Мы свяжемся с вами.' : 'Письмо не ушло. Напишите, пожалуйста, на ' . $TO,
    $ajax
);
