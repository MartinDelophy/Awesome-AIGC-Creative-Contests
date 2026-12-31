#!/usr/bin/env bash
# Convert an original approved still into a web-ready cover and silent hover preview.
set -euo pipefail
id="${1:-}"
input="${2:-}"
if [[ ! "$id" =~ ^[a-z0-9]+(-[a-z0-9]+)*$ || ! -f "$input" ]]; then
  echo "Usage: bash scripts/render_contest_cover.sh <contest-id> <input-image>" >&2
  exit 2
fi
root="$(cd "$(dirname "$0")/.." && pwd)"
out="$root/assets/site/covers/$id"
if [[ -e "$out.webp" || -e "$out.mp4" ]]; then
  echo "Refusing to replace an existing cover or preview: $id" >&2
  exit 1
fi
command -v magick >/dev/null
command -v ffmpeg >/dev/null
magick "$input" -auto-orient -resize '960x540^' -gravity center -extent 960x540 -strip -quality 82 "$out.webp"
ffmpeg -v error -nostdin -i "$out.webp" -vf "scale=1920:1080,zoompan=z='1+0.038*(1-cos(2*PI*on/143))/2':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=144:s=640x360:fps=24,format=yuv420p" -an -c:v libx264 -preset fast -crf 29 -movflags +faststart "$out.mp4"
