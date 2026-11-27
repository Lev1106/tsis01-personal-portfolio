<?php
declare(strict_types=1);
$lang = $_GET['lang'] ?? 'en';
if (!in_array($lang, ['en', 'ru', 'kk'], true)) $lang = 'en';
$text = [
'en'=>[
'Privacy notice','This personal website is public to read. Registration is only required to send private messages or publish guestbook notes.',
'What is stored','If you register: nickname, first and last name, a one-way password hash, account creation date, and the messages you choose to send. If the author replies, the reply is stored too. Essential session cookies keep you signed in. No advertising trackers are intentionally included.',
'Who sees it','Public guestbook notes display your nickname and the message. Your first and last name appear only in the author’s private inbox. Private messages and replies are visible only to you and the site owner.',
'Safety and limitations','Do not publish sensitive information or passwords. Messages can be moderated. This student project does not offer automated password recovery, account deletion, or end-to-end encryption. Do not use it to exchange sensitive data.',
'For account or message deletion requests, write to the owner from your account. Before final deployment, the owner should add an account-independent contact method here.','← Back to site'
],
'ru'=>[
'Конфиденциальность','Этот сайт можно читать без регистрации. Аккаунт нужен только для личных сообщений или записей в гостевой книге.',
'Какие данные хранятся','При регистрации сохраняются никнейм, имя, фамилия, хеш пароля и дата создания аккаунта. Отправленные сообщения и ответы автора также сохраняются. Для входа используются необходимые сеансовые cookie. Рекламные трекеры специально не добавлялись.',
'Кто видит данные','В публичной гостевой отображаются только никнейм и текст записи. Имя и фамилию видит лишь автор сайта в своей закрытой панели. Личные сообщения и ответы доступны только отправителю и автору.',
'Безопасность и ограничения','Не публикуйте пароли и чувствительные сведения. Автор может скрывать записи. В учебном проекте пока нет автоматического восстановления пароля, самостоятельного удаления аккаунта и сквозного шифрования. Не используйте его для конфиденциальной переписки.',
'Для удаления аккаунта или сообщения обратитесь к автору из своего аккаунта. Перед итоговой публикацией автору следует добавить контактный способ, доступный без регистрации.','← На сайт'
],
'kk'=>[
'Құпиялылық','Бұл сайтты тіркелусіз оқуға болады. Аккаунт жеке хабарлама немесе қонақ кітабына жазба жіберу үшін ғана қажет.',
'Қандай деректер сақталады','Тіркелгенде лақап ат, аты-жөні, құпиясөздің хеші және аккаунттың ашылған күні сақталады. Хабарламалар мен автордың жауаптары да сақталады. Кіру үшін қажетті сессиялық cookie файлдары пайдаланылады. Жарнамалық бақылау құралдары әдейі қосылмаған.',
'Кім көре алады','Қонақ кітабында тек лақап ат пен жазба мәтіні көрсетіледі. Аты-жөніңізді сайт авторы ғана жабық панельден көре алады. Жеке хаттар мен жауаптар тек жіберуші мен авторға қолжетімді.',
'Қауіпсіздік және шектеулер','Құпиясөздер мен құпия ақпаратты жарияламаңыз. Автор жазбаларды жасыра алады. Бұл оқу жобасында құпиясөзді автоматты қалпына келтіру, аккаунтты өздігінен жою және толық шифрлау әзірге жоқ. Құпия ақпарат алмасуға арналмаған.',
'Аккаунтты немесе хабарламаны жою үшін өз аккаунтыңыздан авторға жазыңыз. Жарияламас бұрын автор тіркеусіз байланысу тәсілін қосуы керек.','← Сайтқа оралу'
]];
$t=$text[$lang];
function esc(string $str): string {return htmlspecialchars($str, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');}
?>
<!doctype html><html lang="<?= esc($lang) ?>"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title><?= esc($t[0]) ?> · Lev Beloussov</title><link rel="stylesheet" href="assets/style.css"></head><body class="policy-page"><main class="setup-card policy-card"><p class="eyebrow">PRIVACY / ҚҰПИЯЛЫЛЫҚ / КОНФИДЕНЦИАЛЬНОСТЬ</p><nav class="policy-lang" aria-label="Language"><a href="privacy.php?lang=en" <?= $lang==='en'?'aria-current="page"':'' ?>>English</a><a href="privacy.php?lang=ru" <?= $lang==='ru'?'aria-current="page"':'' ?>>Русский</a><a href="privacy.php?lang=kk" <?= $lang==='kk'?'aria-current="page"':'' ?>>Қазақша</a></nav><h1 class="policy-title"><?= esc($t[0]) ?></h1><p><?= esc($t[1]) ?></p><h2><?= esc($t[2]) ?></h2><p><?= esc($t[3]) ?></p><h2><?= esc($t[4]) ?></h2><p><?= esc($t[5]) ?></p><h2><?= esc($t[6]) ?></h2><p><?= esc($t[7]) ?></p><p><?= esc($t[8]) ?></p><a class="btn btn-primary" href="index.php"><?= esc($t[9]) ?></a></main></body></html>
