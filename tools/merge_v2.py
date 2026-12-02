"""Fusiona el Códice v2 (466 cartas, 23 universos) con data/characters.json.
 - conserva ids existentes; actualiza good/req con el texto nuevo; añade las cartas que faltan (ids nuevos)
 - etiquetas: solo las EXPLÍCITAS del Códice (entre paréntesis en el texto) → dims + speedTier + arenaTags
Uso: python3 merge_v2.py [--dry]"""
import json, re, sys, unicodedata, difflib, collections
raw = json.load(open("raw_rows_v2.json")); db = json.load(open("../data/characters.json"))
DRY = "--dry" in sys.argv
UNIS = ["My Hero Academia","Jujutsu Kaisen","Chainsaw Man","Honkai: Star Rail","Zenless Zone Zero","Overwatch","Persona 3 & 5","Date A Live","KonoSuba","Oshi no Ko","Re:Zero","Mushoku Tensei","Arknights","Wuthering Waves","Blue Archive","Blue Lock","Black Clover","One Piece","Roshidere","Shuumatsu no Valkyrie","Rekkyou Sensen","Kimetsu no Yaiba","Majo Taisen"]
segs, cur = [], []
for x in raw:
    if x["n"] == 1 and cur: segs.append(cur); cur = []
    cur.append(x)
segs.append(cur); assert len(segs) == len(UNIS), len(segs)
V = lambda s: set(s.split())
DIMS = {"energy": V("MAGIC CURSED ETHER_HONKAI TECH_CYBER HAKI_AURA AUTHORITY_DIVINE ANTI_MAGIC ZERO_ENERGY COGNITIVE_PERSONA DIVINE_VOLUNDR"),
 "concepts": V("FIRE ICE LIGHTNING WATER WIND GRAVITY TIME SPACE SHADOW LIGHT SOUND BLOOD SOUL REALITY_WARP MIND_CHARM VIBRATION_QI"),
 "body": V("CYBORG MECHA HALO_SHIELD SWORDSMAN GUNSLINGER SNIPER_STEALTH GLASS_CANNON REGEN_IMMORTAL UNDEAD_DEMON DEVIL_FRUIT NO_TOUKI FLIGHT"),
 "costs": V("SELF_DESTRUCT MANA_DRAIN OVERCLOCK TIME_COST REQ_GENIUS_IQ LOW_IQ ZERO_NAVIGATION NO_HIT_ACCURACY HEART_TABOO LAZY_LOW_EFFORT NO_INITIATIVE SUPERNATURAL_PHOBIA SYMPATHETIC_PAIN OVERHEAT_EYES SUNLIGHT_LETHAL BREATH_STAMINA NO_FIGHT_SPIRIT ENERGY_EFFICIENT COLD_VULNERABLE SNOW_SPECIALIST"),
 "psyche": V("IRON_WILL STOIC_IMMUNE SIMP_SUSCEPTIBLE COWARD_PANIC CHAOTIC_COMEDY SADISTIC EGO_SOLO GLUTTON LOUD_MOUTH TSUNDERE_LEAK DUAL_PERSONA MATERNAL_CALM APATHETIC_VOID DIVINE_PRIDE PREDATOR_HUNT HONOR_DUELIST RUSSIAN_FLUENT GUILT_BURDEN")}
AEST = V("TECHWEAR_CYBER GOTHIC_DARK IDOL_GLAMOUR SCHOOL_UNIFORM HEAVY_ARMOR TRADITIONAL_BLADE STREET_CHAOS DIVINE_ROYAL")
STATMAP = [("Fuerza","STR"),("Velocidad","SPD"),("Habilidades","ABL"),("IQ","IQ"),("Durabilidad","DUR"),("Arma","WPN"),("Voluntad","WIL"),("Estética","EST"),("Mentalidad","MND")]
def norm(s): return re.sub(r"[^a-z0-9 ]"," ",unicodedata.normalize("NFKD",s).encode("ascii","ignore").decode().lower()).strip()
core = lambda s: norm(re.sub(r"\(.*?\)","",s))
def explicit(text):
    toks = set(re.findall(r"\b[A-Z][A-Z0-9_]{2,}\b", text)); out = {k: [] for k in DIMS}; aest = None; tier = None; arena = []; extra = []
    for t in sorted(toks):
        m = re.fullmatch(r"SPEED_TIER_(\d)", t)
        if m: tier = int(m.group(1)); continue
        if t.startswith("ARENA_"): arena.append(t); continue
        if t in AEST: aest = t; continue
        for k, v in DIMS.items():
            if t in v: out[k].append(t); break
        else:
            if t not in ("IQ", "PEM", "OFA", "DEM", "AST", "CR", "IPC"): extra.append(t)
    return out, aest, tier, arena, extra
byk = collections.defaultdict(list)
for c in db: byk[(c["universe"], core(c["name"]))].append(c)
new, upd, used, extras = [], 0, set(), collections.Counter()
for uni, seg in zip(UNIS, segs):
    for r in seg:
        nm = r["name"]; gen = country = None
        if uni == "Rekkyou Sensen":
            m = re.search(r"\(([^—]+)—\s*(.+)\)", nm); country, gen = (m.group(1).strip(), m.group(2)) if m else (None, None); nm = re.sub(r"\s*\([^)]*—[^)]*\)\s*$", "", nm)
        hit = byk.get((uni, core(nm)))
        if not hit:  # difuso dentro del universo
            cands = [(difflib.SequenceMatcher(None, core(nm), k[1]).ratio(), c) for k, cs in byk.items() if k[0] == uni for c in cs if c["id"] not in used]
            best = max(cands, key=lambda x: x[0], default=None)
            if best and best[0] >= .85: hit = [best[1]]
            else:  # el Códice a veces añade apellido (Lappland → Lappland Saluzzo)
                cont = [c for k, cs in byk.items() if k[0] == uni for c in cs if c["id"] not in used and k[1] and (core(nm).startswith(k[1] + " ") or k[1].startswith(core(nm) + " "))]
                if len(cont) == 1: hit = cont
        tags, aest, tier, arena, extra = explicit(r["good"] + " " + r["req"]); extras.update(extra)
        stats = [k for w, k in STATMAP if re.search(w, r["good"])]
        if hit:
            c = hit[0]; used.add(c["id"]); upd += 1
            c["good"], c["req"] = r["good"], r["req"]
            if stats: c["stats"] = stats
            for k, v in tags.items(): c["dims"][k] = sorted(set(c["dims"].get(k, [])) | set(v))
            if aest: c["dims"]["aesthetic"] = aest
            if tier: c["speedTier"] = tier
            if arena: c["arenaTags"] = arena
            if c.get("tagsPending") and (any(tags.values()) or aest or tier or arena): c.pop("tagsPending"); c["tagsFromCodex"] = True
        else:
            c = {"id": 0, "name": nm, "universe": uni, "stats": stats, "good": r["good"], "req": r["req"], "dims": {**tags, "aesthetic": aest}, "legacyTags": [],
                 "portrait": {"wikiTitle": re.sub(r"\s*\(.*?\)", "", nm).strip(), "url": None}, "tagsFromCodex": True}
            if gen: c["generation"], c["country"] = gen, country
            if tier: c["speedTier"] = tier
            if arena: c["arenaTags"] = arena
            if not (any(tags.values()) or aest or tier or arena): c["tagsPending"] = True
            new.append(c)
stale = [c for c in db if c["id"] not in used]
nid = max(c["id"] for c in db) + 1
for c in new: c["id"] = nid; nid += 1
print("filas Códice:", len(raw), "| actualizadas:", upd, "| NUEVAS:", len(new), "| en DB sin fila en Códice:", [(c["universe"], c["name"]) for c in stale])
print("nuevas por universo:", collections.Counter(c["universe"] for c in new)); print("nuevas:", [c["name"] for c in new])
print("etiquetas no reconocidas:", dict(extras))
out = db + new
print("total:", len(out), "| universos:", len({c["universe"] for c in out}), "| aún sin etiquetas explícitas:", [c["name"] for c in out if c.get("tagsPending")])
if not DRY:
    json.dump(out, open("../data/characters.json", "w"), ensure_ascii=False, indent=1)
    open("../data/characters.js", "w").write("// Crossverse.lab // POOL REAL: %d cartas únicas · %d universos (Códice v2 fusionado con merge_v2.py)\nconst ROSTER_DATA = " % (len(out), len({c["universe"] for c in out})) + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
