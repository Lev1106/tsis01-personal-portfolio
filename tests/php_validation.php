<?php
declare(strict_types=1);
require __DIR__ . '/../site/inc/core.php';
$tests = [
    'Nickname accepts valid characters' => valid_nickname('lev_1106'),
    'Nickname rejects markup' => !valid_nickname('<script>'),
    'Nickname rejects short names' => !valid_nickname('ab'),
    'Person name accepts Unicode Cyrillic' => valid_person_name('Белоусов'),
    'Person name accepts Kazakh' => valid_person_name('Нұрсұлтан'),
    'Person name rejects HTML characters' => !valid_person_name('<Lev>'),
    'Password accepts 12 characters' => valid_password('LongPassword42!'),
    'Password rejects 5 characters' => !valid_password('short'),
    'Message accepts 10-800 chars' => valid_message('Hello from user.'),
    'Message rejects excessively long text' => !valid_message(str_repeat('x',801)),
];
foreach($tests as $name => $passed) {
    echo ($passed ? 'PASS' : 'FAIL') . ' ' . $name . PHP_EOL;
    if (!$passed) $failure = true;
}
exit(empty($failure) ? 0 : 1);
