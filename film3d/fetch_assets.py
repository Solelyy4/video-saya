#!/usr/bin/env python3
# Download the 3D models + Kenney audio packs used by the 3D film.
import json, os, urllib.request, zipfile, io

ROOT = os.path.dirname(os.path.abspath(__file__))
MODELS = os.path.join(ROOT, "models")
AUDIO = os.path.join(ROOT, "audio")
RAW = os.path.join(ROOT, "audio", "raw")

MINT_BASE = "https://raw.githubusercontent.com/mintdotgg/free-low-poly-models/main/"
MINT_JSON = json.load(urllib.request.urlopen(MINT_BASE + "models.json"))
BY_SLUG = {m["slug"]: m for m in MINT_JSON}

NATURE_BASE = "https://raw.githubusercontent.com/kayquer/nature-countryside-low-poly-3d-models/main/models/"
NATURE_CATS = {
    "pine_tree": "Pinheiro", "broadleaf_tree": "Árvore folhosa",
    "rock": "Pedra", "grass_tuft_green": "Capim verde",
}

# slug -> (local name, target height in meters, yaw)
MINT_MODELS = [
    # characters
    ("low-poly-space-astronaut-character", "astronaut", 2.0, 0),
    ("low-poly-fox", "fox", 1.6, 0),
    ("low-poly-red-fox", "fox2", 1.6, 0),
    ("low-poly-shiba-inu-dog", "dog", 1.1, 0),
    # vehicles
    ("go-kart-with-driver", "go-kart", 2.2, 0),
    ("steam-locomotive-train", "steam-train", 5.5, 0),
    ("vintage-steam-locomotive", "steam-train2", 5.0, 0),
    ("space-racer-craft", "space-craft", 2.4, 0),
    ("space-speeder-craft", "space-craft2", 2.0, 0),
    ("log-flume-boat", "boat", 2.6, 0),
    # environment
    ("low-poly-conifer-cone-tree", "pine", 5.5, 0),
    ("low-poly-tall-pine-tree", "pine-tall", 8.0, 0),
    ("low-poly-savanna-acacia-tree", "acacia", 5.0, 0),
    ("low-poly-autumn-oak-tree", "oak", 4.5, 0),
    ("low-poly-tall-palm-tree", "palm", 7.0, 0),
    ("low-poly-grain-silo", "silo", 6.0, 0),
    ("low-poly-farm-windmill", "windmill", 6.5, 0),
    ("low-poly-red-barn", "barn", 5.5, 0),
    ("racing-checkered-flag", "checkered-flag", 1.2, 0),
    ("racing-grandstand", "grandstand", 6.0, 0),
    # props / creatures
    ("low-poly-fantasy-slime", "slime", 1.2, 0),
    ("low-poly-t-rex-dinosaur", "trex", 4.5, 0),
    ("low-poly-stegosaurus-dinosaur", "stego", 3.5, 0),
    ("low-poly-woolly-sheep", "sheep", 1.4, 0),
    ("low-poly-brown-cow", "cow", 1.9, 0),
    ("low-poly-purple-cartoon-bird", "bird", 0.9, 0),
    ("low-poly-cave-bat", "bat", 0.8, 0),
    ("low-poly-wooden-torch", "torch", 2.2, 0),
    ("low-poly-pocket-compass", "compass", 1.0, 0),
    ("low-poly-portable-radio", "radio", 0.9, 0),
    ("space-cargo-craft", "cargo-craft", 2.0, 0),
    ("space-mining-craft", "mining-craft", 2.0, 0),
    ("sci-fi-grenade-launcher", "blaster", 1.0, 0),
    ("low-poly-orange-dragon", "dragon", 3.0, 0),
    ("low-poly-knight-character", "knight", 2.0, 0),
    ("fantasy-treasure-chest", "treasure-chest", 1.2, 0),
    ("low-poly-camping-tent", "tent", 2.5, 0),
    ("medieval-wooden-gazebo", "gazebo", 3.5, 0),
    ("medieval-castle-fortress", "castle", 8.0, 0),
    ("low-poly-ghost-character", "ghost", 1.6, 0),
]

def dl(url, dest):
    if os.path.exists(dest) and os.path.getsize(dest) > 100:
        return
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    data = urllib.request.urlopen(url, timeout=120).read()
    with open(dest, "wb") as f:
        f.write(data)
    print("ok", dest, len(data) // 1024, "KB")

# 1. Mint models
for slug, name, h, yaw in MINT_MODELS:
    m = BY_SLUG.get(slug)
    if not m:
        print("MISSING in models.json:", slug)
        continue
    dl(MINT_BASE + m["file"], os.path.join(MODELS, name + ".glb"))

# 2. Nature (Kayque) models
for slug, pt in NATURE_CATS.items():
    dl(NATURE_BASE + slug + ".glb", os.path.join(MODELS, "nat_" + slug + ".glb"))

# 3. Kenney audio zips
AUDIO_ZIPS = [
    ("kenney_interface-sounds", "https://raw.githubusercontent.com/mge372585-png/kenney-audio-packs/main/kenney_interface-sounds.zip"),
    ("kenney_impact-sounds", "https://raw.githubusercontent.com/mge372585-png/kenney-audio-packs/main/kenney_impact-sounds.zip"),
    ("kenney_digital-audio", "https://raw.githubusercontent.com/mge372585-png/kenney-audio-packs/main/kenney_digital-audio.zip"),
]
for name, url in AUDIO_ZIPS:
    zp = os.path.join(RAW, name + ".zip")
    if not os.path.exists(zp):
        data = urllib.request.urlopen(url, timeout=120).read()
        open(zp, "wb").write(data)
        print("zip", zp, len(data) // 1024, "KB")
    z = zipfile.ZipFile(zp)
    prefix = name + "/"
    dst = os.path.join(AUDIO, "kenney")
    for info in z.infolist():
        if info.is_dir():
            continue
        fn = os.path.basename(info.filename)
        ext = os.path.splitext(fn)[1].lower()
        if ext == ".ogg":
            ext = ".wav"
        out = os.path.join(dst, fn[:-4] + ext)
        if not os.path.exists(out):
            os.makedirs(dst, exist_ok=True)
            open(out, "wb").write(z.read(info))
print("done")
