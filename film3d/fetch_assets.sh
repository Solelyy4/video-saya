#!/system/bin/sh
# Download 3D models + Kenney audio packs for the 3D film.
set -e
ROOT="$(cd "$(dirname "$0")" && pwd)"
MODELS="$ROOT/models"
AUDIO="$ROOT/audio"
RAW="$ROOT/audio/raw"
MINT="https://raw.githubusercontent.com/mintdotgg/free-low-poly-models/main/glb"
NATURE="https://raw.githubusercontent.com/kayquer/nature-countryside-low-poly-3d-models/main/models"
mkdir -p "$MODELS" "$RAW" "$AUDIO/kenney"

dl() { # url dest
  [ -s "$2" ] && return 0
  curl -sL --fail -o "$2" "$1" && echo "ok $(basename "$2")" || echo "FAIL $1"
}

MODELLIST="low-poly-space-astronaut-character astronaut
low-poly-fox fox
low-poly-red-fox fox2
low-poly-shiba-inu-dog dog
go-kart-with-driver go-kart
steam-locomotive-train steam-train
vintage-steam-locomotive steam-train2
space-racer-craft space-craft
space-speeder-craft space-craft2
log-flume-boat boat
low-poly-conifer-cone-tree pine
low-poly-tall-pine-tree pine-tall
low-poly-savanna-acacia-tree acacia
low-poly-autumn-oak-tree oak
low-poly-tall-palm-tree palm
low-poly-grain-silo silo
low-poly-farm-windmill windmill
low-poly-red-barn barn
racing-checkered-flag checkered-flag
racing-grandstand grandstand
low-poly-fantasy-slime slime
low-poly-t-rex-dinosaur trex
low-poly-stegosaurus-dinosaur stego
low-poly-woolly-sheep sheep
low-poly-brown-cow cow
low-poly-purple-cartoon-bird bird
low-poly-cave-bat bat
low-poly-wooden-torch torch
low-poly-pocket-compass compass
low-poly-portable-radio radio
space-cargo-craft cargo-craft
space-mining-craft mining-craft
sci-fi-grenade-launcher blaster
low-poly-orange-dragon dragon
low-poly-knight-character knight
fantasy-treasure-chest treasure-chest
low-poly-camping-tent tent
medieval-wooden-gazebo gazebo
medieval-castle-fortress castle
low-poly-ghost-character ghost"

echo "$MODELLIST" | while read slug name; do
  [ -n "$slug" ] && dl "$MINT/$slug.glb" "$MODELS/$name.glb"
done

for s in pine_tree broadleaf_tree rock grass_tuft_green; do
  dl "$NATURE/$s.glb" "$MODELS/nat_$s.glb"
done

for z in kenney_interface-sounds kenney_impact-sounds kenney_digital-audio; do
  if [ ! -s "$RAW/$z.zip" ]; then
    curl -sL --fail -o "$RAW/$z.zip" "https://raw.githubusercontent.com/mge372585-png/kenney-audio-packs/main/$z.zip"
    echo "zip $z"
  fi
done
for f in "$RAW"/*.zip; do
  unzip -o -j "$f" -d "$AUDIO/kenney" "*.ogg" >/dev/null 2>&1 || true
done

echo "---"
echo "models: $(ls "$MODELS" | wc -l)"
echo "kenney: $(ls "$AUDIO/kenney" 2>/dev/null | wc -l)"
