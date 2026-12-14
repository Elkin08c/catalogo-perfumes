#!/bin/sh
# Genera public/compartir/<id>.jpg, la imagen que sale al compartir cada perfume.
# Antes: encender el servidor local con `npm run dev`. Necesita chromium e ImageMagick (magick).
# Uso:  sh herramientas/generar-tarjetas.sh            (todos)
#       sh herramientas/generar-tarjetas.sh yara khamrah (solo esos)
set -e
SERVIDOR="${SERVIDOR:-http://localhost:5178}"
TEMP="$(mktemp -d)"
mkdir -p public/compartir
if [ $# -gt 0 ]; then IDS="$*"; else IDS=$(grep -o '^    id: "[^"]*"' src/data/catalogo.ts | cut -d'"' -f2); fi
export SERVIDOR TEMP
hacer() { echo "$1" | tr ' ' '\n' | xargs -P 4 -I{} sh -c '
  chromium --headless --hide-scrollbars --window-size=1200,630 --virtual-time-budget=10000 \
    --screenshot="$TEMP/{}.png" "$SERVIDOR/herramientas/tarjeta.html?id={}" >/dev/null 2>&1
  magick "$TEMP/{}.png" -strip -quality 80 "public/compartir/{}.jpg" && echo "listo {}"
'; }
hacer "$IDS"
# Si alguna salió vacía (la página no alcanzó a cargar), se repite
for intento in 1 2 3; do
  VACIAS=$(for id in $IDS; do [ "$(wc -c < "public/compartir/$id.jpg")" -lt 15000 ] && echo "$id"; done; true)
  [ -z "$VACIAS" ] && break
  echo "Repitiendo: $VACIAS"
  hacer "$VACIAS"
done
rm -rf "$TEMP"
