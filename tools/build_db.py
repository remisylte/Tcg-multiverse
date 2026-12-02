import json, re, difflib, collections, unicodedata
raw=json.load(open("raw_rows.json"))
# 1) segmentar por reinicio de numeración
segs=[];cur=[]
for x in raw:
    if x["n"]==1 and cur: segs.append(cur);cur=[]
    cur.append(x)
segs.append(cur)
UNI_ORDER=["My Hero Academia","Rekkyou Sensen","Jujutsu Kaisen","Chainsaw Man","Honkai: Star Rail","Zenless Zone Zero","Overwatch","Persona 3 & 5","Date A Live","KonoSuba","Oshi no Ko","Re:Zero","Mushoku Tensei","Arknights","Wuthering Waves","Blue Archive","Blue Lock","Black Clover","One Piece","Roshidere","Shuumatsu no Valkyrie","(DUP Rekkyou)","Kimetsu no Yaiba"]
assert len(segs)==len(UNI_ORDER)
# 2) regla 3: se descarta la repetición de 9 Rekkyou; MHA y Rekkyou ya vienen separados por tabla
rows=[]
for uni,seg in zip(UNI_ORDER,segs):
    if uni.startswith("(DUP"): continue
    for x in seg: rows.append({**x,"universe":uni})
# 3) regla 2: separar grupos (Asa/Yoru, Topaz&Numby, Belle&Wise quedan indivisibles)
SPLITS={
 "Chongyue / Nian / Ling":["Chongyue","Nian","Ling"],
 "Gladiia & Specter":["Gladiia","Specter"],
 "Texas & Lappland":["Texas","Lappland"],
 "Tríada Oscura (Zenon/Dante/Vanica)":["Zenon","Dante","Vanica"],
 "Portgas D. Ace & Sabo":["Portgas D. Ace","Sabo"],
 "Gol D. Roger & Barbablanca":["Gol D. Roger","Barbablanca"],
}
def norm(s): 
    s=unicodedata.normalize("NFKD",s).encode("ascii","ignore").decode().lower()
    return re.sub(r"[^a-z0-9 ]"," ",s)
out=[]
for r in rows:
    key=None
    for k in SPLITS:
        if norm(r["name"]).split()[:2]==norm(k).split()[:2]: key=k
    if key:
        for nm in SPLITS[key]:
            out.append({**r,"name":nm,"splitFrom":r["name"]})
    else: out.append(r)
# 4) stats desde "En qué es bueno"
STATMAP=[("Fuerza","STR"),("Velocidad","SPD"),("Habilidades","ABL"),("IQ","IQ"),("Durabilidad","DUR"),("Arma","WPN"),("Voluntad","WIL"),("Estética","EST"),("Mentalidad","MND")]
# 5) tags legacy desde el borrador, por nombre
txt=open("draft/characters.js").read()
legacy=json.loads(txt[txt.index("["):txt.rindex("]")+1])
def core(s):
    s=re.sub(r"\(.*?\)","",s); return norm(s).strip()
lmap=collections.defaultdict(list)
for c in legacy: lmap[c["universe"]].append(c)
def lname_universe(u): return {"Persona 3 & 5":"Persona 3 & 5"}.get(u,u)
DIMS={
"energy":"MAGIC CURSED ETHER_HONKAI TECH_CYBER HAKI_AURA AUTHORITY_DIVINE ANTI_MAGIC ZERO_ENERGY COGNITIVE_PERSONA DIVINE_VOLUNDR",
"concepts":"FIRE ICE LIGHTNING WATER WIND GRAVITY TIME SPACE SHADOW LIGHT SOUND BLOOD SOUL REALITY_WARP MIND_CHARM VIBRATION_QI",
"body":"CYBORG MECHA HALO_SHIELD SWORDSMAN GUNSLINGER SNIPER_STEALTH GLASS_CANNON REGEN_IMMORTAL UNDEAD_DEMON DEVIL_FRUIT NO_TOUKI",
"costs":"SELF_DESTRUCT MANA_DRAIN OVERCLOCK TIME_COST REQ_GENIUS_IQ LOW_IQ ZERO_NAVIGATION NO_HIT_ACCURACY HEART_TABOO LAZY_LOW_EFFORT NO_INITIATIVE SUPERNATURAL_PHOBIA SYMPATHETIC_PAIN OVERHEAT_EYES SUNLIGHT_LETHAL BREATH_STAMINA NO_FIGHT_SPIRIT ENERGY_EFFICIENT",
"psyche":"IRON_WILL STOIC_IMMUNE SIMP_SUSCEPTIBLE COWARD_PANIC CHAOTIC_COMEDY SADISTIC EGO_SOLO GLUTTON LOUD_MOUTH TSUNDERE_LEAK DUAL_PERSONA MATERNAL_CALM APATHETIC_VOID DIVINE_PRIDE PREDATOR_HUNT HONOR_DUELIST"}
DIMS={k:set(v.split()) for k,v in DIMS.items()}
AEST=set("TECHWEAR_CYBER GOTHIC_DARK IDOL_GLAMOUR SCHOOL_UNIFORM HEAVY_ARMOR TRADITIONAL_BLADE STREET_CHAOS DIVINE_ROYAL".split())
slug=lambda s: re.sub(r"[^a-z0-9]+","-",norm(s)).strip("-")
final=[];unmatched=[];matched=0;lowconf=[]
for i,r in enumerate(out,1):
    name=r["name"]; base=re.sub(r"\s*\((?:[^)]*[—-][^)]*)\)\s*$","",name) if r["universe"]=="Rekkyou Sensen" else name
    gen=None
    if r["universe"]=="Rekkyou Sensen":
        m=re.search(r"\(([^—]+)—\s*(.+)\)",name); gen=m.group(2) if m else None; country=m.group(1).strip() if m else None
    ALIAS={'Eraser Head (Aizawa)':'Shota Aizawa (Eraser Head)','Buggy el Payaso':'Buggy the Clown','Jack el Destripador':'Jack the Ripper','Soldado 11':'Soldier 11','Trafalgar Law':'Trafalgar D. Water Law'}
    cands=lmap.get({"Shuumatsu no Valkyrie":"Record of Ragnarok"}.get(r["universe"],r["universe"]),[])
    best=None;bs=0
    for c in cands:
        a,b=core(ALIAS.get(base,base)),core(c["name"])
        s=difflib.SequenceMatcher(None,a,b).ratio()
        if a and b and (a in b or b in a): s=max(s,.9)
        if s>bs: bs,best=s,c
    tags=[];aest=None;mt=False
    if best and .7<=bs<.85: lowconf.append((base,best["name"],round(bs,2)))
    if best and bs>=.7:
        tags=best["tags"];aest=best.get("aesthetic");matched+=1;mt=True
    else: unmatched.append((r["universe"],base))
    dims={k:[t for t in tags if t in v] for k,v in DIMS.items()}
    dims["aesthetic"]=aest if aest in AEST else None
    legacyTags=[t for t in tags if not any(t in v for v in DIMS.values())]
    stats=[k for w,k in STATMAP if re.search(w,r["good"])]
    ch={"id":i,"name":base,"universe":r["universe"],"stats":stats,"good":r["good"],"req":r["req"],
        "dims":dims,"legacyTags":legacyTags,"portrait":{"wikiTitle":re.sub(r"\s*\(.*?\)","",base).strip(),"url":None}}
    if gen: ch["generation"]=gen;ch["country"]=country
    if "splitFrom" in r: ch["splitFrom"]=r["splitFrom"]
    if not mt: ch["tagsPending"]=True
    final.append(ch)
json.dump(final,open("characters.json","w"),ensure_ascii=False,indent=1)
open("characters.js","w").write("// Crossverse.lab // POOL REAL: %d cartas únicas · 22 universos (generado desde el Códice Maestro)\nconst ROSTER_DATA = "%len(final)+json.dumps(final,ensure_ascii=False,indent=1)+";\n")
cnt=collections.Counter(c["universe"] for c in final)
print(len(final));[print(f"{v:3} {k}") for k,v in cnt.items()]
print("tags migradas:",matched,"| pendientes:",len(unmatched))
print(unmatched)
print("baja confianza:",lowconf)
print("sin stats:",[c["name"] for c in final if not c["stats"]])
print("sin dims (con tags):",sum(1 for c in final if not any(c["dims"][k] for k in DIMS) and not c.get("tagsPending")))
