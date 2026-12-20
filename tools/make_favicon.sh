#!/bin/sh
# Rigenera le favicon del sito dal logo del gioco (game/icon/ca-logo.png).
set -eu
cd "$(dirname "$0")/.."
SRC="../game/icon/ca-logo.png"
command -v magick >/dev/null 2>&1 || command -v convert >/dev/null 2>&1 || { echo "ImageMagick non trovato" >&2; exit 1; }
mkdir -p assets/icons
magick "$SRC" -resize 32x32 assets/icons/favicon-32.png 2>/dev/null || convert "$SRC" -resize 32x32 assets/icons/favicon-32.png
magick "$SRC" -resize 180x180 assets/icons/apple-touch-icon.png 2>/dev/null || convert "$SRC" -resize 180x180 assets/icons/apple-touch-icon.png
magick "$SRC[16x16]" "$SRC[32x32]" "$SRC[48x48]" assets/icons/favicon.ico 2>/dev/null || convert "$SRC[16x16]" "$SRC[32x32]" "$SRC[48x48]" assets/icons/favicon.ico
echo "Favicon rigenerate in assets/icons/ da $SRC"
