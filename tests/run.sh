#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
echo '=== PHP syntax ==='
for f in site/index.php site/api.php site/inc/core.php site/inc/config.example.php site/install.php site/privacy.php; do php -l "$f"; done
echo '=== JavaScript syntax ==='
node --check site/assets/app.js
node --check tests/translation_checks.js
echo '=== PHP input-validation checks ==='
php tests/php_validation.php
echo '=== Translation and safe rendering checks ==='
node tests/translation_checks.js
echo '=== Static architecture and privacy checks ==='
python tests/static_checks.py
