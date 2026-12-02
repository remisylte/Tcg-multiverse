"""Etiquetas INFERIDAS (no explícitas en el Códice) para las 35 cartas cuyo texto no trae tags.
Usa solo el vocabulario oficial de las 6 dimensiones. Revísalas: editar esta tabla y volver a correr el script.
Marca cada carta con tagsInferred:true (y quita tagsPending)."""
import json
T = {  # nombre exacto en characters.json → {dimensión: [tags]}
 "Present Mic": {"concepts": ["SOUND"], "psyche": ["LOUD_MOUTH"]},
 "Midnight": {"concepts": ["MIND_CHARM"]},
 "Ui Ui": {"concepts": ["SPACE", "SOUL"]},
 "Noritoshi Kamo": {"energy": ["CURSED"], "concepts": ["BLOOD"]},
 "Kasumi Miwa": {"energy": ["CURSED"], "body": ["SWORDSMAN"], "aesthetic": "TRADITIONAL_BLADE"},
 "Master Tengen": {"energy": ["CURSED"], "body": ["REGEN_IMMORTAL"]},
 "Yoshida Hirofumi": {},
 "Demonio de la Oscuridad": {"concepts": ["SHADOW"]},
 "Demonio Pistola": {"body": ["GUNSLINGER"]},
 "Demonio Eternidad": {"concepts": ["SPACE"], "body": ["REGEN_IMMORTAL"]},
 "Demonio Zorro (Kon)": {},
 "Demonio del Futuro": {"concepts": ["TIME"]},
 "Trazacaminos (Caelus/Stelle)": {"energy": ["ETHER_HONKAI"]},
 "Siete de Marzo": {"energy": ["ETHER_HONKAI"], "concepts": ["ICE"]},
 "Gallagher": {"energy": ["ETHER_HONKAI"], "concepts": ["FIRE"]},
 "Aha (Exultación)": {"energy": ["ETHER_HONKAI"], "psyche": ["CHAOTIC_COMEDY"]},
 "Hyacine (Amphoreus)": {"energy": ["ETHER_HONKAI"]},
 "Luocha": {"energy": ["ETHER_HONKAI"], "body": ["SWORDSMAN"]},
 "Lady Sunbringer (Void Hunter)": {},
 "Joyous (Void Hunter)": {},
 "Profesor Arche (Void Hunter)": {},
 "Coronela Vike (Void Hunter)": {"aesthetic": "HEAVY_ARMOR"},
 "Tte. Coronel Dan (Void Hunter)": {"aesthetic": "HEAVY_ARMOR"},
 "Nineveh": {"costs": ["LOW_IQ"]},
 "Bringer / Sacrificio": {},
 "Chidori Yoshino (Strega)": {"energy": ["COGNITIVE_PERSONA"]},
 "Lavenza": {"energy": ["COGNITIVE_PERSONA"]},
 "Zenon": {"energy": ["MAGIC"], "concepts": ["SPACE"], "body": ["REGEN_IMMORTAL"]},
 "Dante": {"energy": ["MAGIC"], "concepts": ["GRAVITY"], "body": ["REGEN_IMMORTAL"], "psyche": ["SADISTIC"]},
 "Vanica": {"energy": ["MAGIC"], "concepts": ["BLOOD"], "psyche": ["SADISTIC"]},
 "Barbanegra (Teach)": {"concepts": ["SHADOW"], "body": ["DEVIL_FRUIT"]},
 "Thor": {"energy": ["AUTHORITY_DIVINE"], "concepts": ["LIGHTNING"]},
 "Loki": {"energy": ["AUTHORITY_DIVINE"]},
 "Pan Yinhu": {},
 "Mona Lisa": {},
}
d = json.load(open("../data/characters.json")); n = 0
for c in d:
    if c.get("tagsPending") and c["name"] in T:
        t = T[c["name"]]
        for k, v in t.items():
            if k == "aesthetic": c["dims"]["aesthetic"] = v
            else: c["dims"][k] = sorted(set(c["dims"].get(k, [])) | set(v))
        c.pop("tagsPending"); c["tagsInferred"] = True; n += 1
left = [c["name"] for c in d if c.get("tagsPending")]
json.dump(d, open("../data/characters.json", "w"), ensure_ascii=False, indent=1)
u = len({c["universe"] for c in d})
open("../data/characters.js", "w").write("// Crossverse.lab // POOL REAL: %d cartas únicas · %d universos (Códice v2; ver tools/merge_v2.py e infer_tags.py)\nconst ROSTER_DATA = " % (len(d), u) + json.dumps(d, ensure_ascii=False, indent=1) + ";\n")
print("inferidas:", n, "| siguen pendientes:", left, "| sin ningún tag (por criterio):", sum(1 for c in d if c.get("tagsInferred") and not any(c["dims"][k] for k in ("energy","concepts","body","costs","psyche")) and not c["dims"].get("aesthetic")))
