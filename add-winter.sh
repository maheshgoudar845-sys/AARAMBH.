#!/bin/sh
# Run inside your site folder: adds winter.js to every page that doesn't have it yet.
for f in *.html; do
  grep -q 'winter.js' "$f" || sed -i 's#</body>#  <script src="winter.js" defer></script>\n</body>#' "$f" && echo "patched $f"
done
