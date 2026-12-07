#!/usr/bin/env bash
# Rebuilds the inlined Tailwind CSS in index.html (so the app works offline, no CDN).
# Needs Node: npx tailwindcss@3 is downloaded on first run.
set -euo pipefail
cd "$(dirname "$0")"
${TAILWIND_BIN:-npx -y tailwindcss@3.4.19} -c tailwind.config.js -i tailwind.input.css -o /tmp/vpf-tailwind.css --minify
python3 - <<'PY'
import re
p = '../index.html'
s = open(p, encoding='utf-8').read()
css = open('/tmp/vpf-tailwind.css', encoding='utf-8').read()
s = re.sub(r'/\* TAILWIND:START \*/.*?/\* TAILWIND:END \*/', lambda m: '/* TAILWIND:START */' + css + '/* TAILWIND:END */', s, flags=re.S)
open(p, 'w', encoding='utf-8').write(s)
print('Inlined', len(css), 'bytes of CSS')
PY
