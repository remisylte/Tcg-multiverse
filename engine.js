/* Crossverse.lab // engine.js — Motor Emergente F0→F5 (sin dependencias, funciona en navegador y Node)
 * Entrada: ROSTER_DATA (data/characters.js). Salida: veredicto del Árbitro Contextual + log de eventos.
 * Uso:  const sheet = CrossverseEngine.buildSheet({fuerza: charObj, ...});  CrossverseEngine.duel(sheetA, sheetB, scenario)
 */
(function (root) {
  "use strict";

  // Las etiquetas heredadas del borrador (dims.concepts) aún no están auditadas contra el Códice: apagadas hasta revisarlas.
  const USE_LEGACY_CONCEPT_TAGS = false;

  /* ───────────── utilidades ───────────── */
  const N = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const mulberry32 = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];

  const SLOTS = [
    { key: "fuerza", stat: "STR", label: "Fuerza", w: 1.0 },
    { key: "velocidad", stat: "SPD", label: "Velocidad", w: 1.0 },
    { key: "habilidades", stat: "ABL", label: "Habilidades", w: 1.2 },
    { key: "iq", stat: "IQ", label: "IQ", w: 0.9 },
    { key: "durabilidad", stat: "DUR", label: "Durabilidad", w: 1.0 },
    { key: "arma", stat: "WPN", label: "Arma / Objeto", w: 0.9 },
    { key: "voluntad", stat: "WIL", label: "Voluntad", w: 0.8 },
    { key: "debilidad", stat: null, label: "Debilidad", w: 0 },
    { key: "estetica", stat: "EST", label: "Estética", w: 0 },
    { key: "mentalidad", stat: "MND", label: "Mentalidad", w: 0 }
  ];
  const POWER = SLOTS.filter(s => s.w > 0).map(s => s.key);

  /* ───────────── listas de reglas (claves normalizadas; "=x" = nombre exacto) ───────────── */
  const L = {
    timeRewind: ["tracer", "kurumi", "julius", "cyrene", "fu xuan"],
    selfBreak: ["izuku", "megumin", "camellya", "kashimo", "shiva"],
    manaBattery: ["charmy", "kazuma", "wiz", "hakari"],
    manaHungry: ["megumin", "beatrice", "rudeus"],
    regen: ["denji", "blade", "hakari", "garfiel", "badigadi", "nezuko", "muzan", "mydei", "kalman"],
    emp: ["sombra", "silver wolf", "futaba"],
    techBody: ["firefly", "d va", "genji", "aigis", "aris", "boothill", "billy kid", "qingyi", "echo", "sojourn", "ramattra", "orisa", "zenyatta", "hazard", "doomfist", "wrecking ball", "von lycaon"],
    robots: ["firefly", "d va", "aigis", "mon3tr", "orisa", "ramattra", "wrecking ball", "aris", "billy kid", "qingyi", "echo"],
    charmers: ["cleopatra", "yang guifei", "ann takamaki", "ai hoshino", "boa hancock", "aquamarine", "makima", "kafka", "alisa", "masha", "miku", "midnight"],
    simp: ["sanji", "denji", "mineta", "kazuma", "kana arima", "ruby", "junpei", "rudeus", "paul greyrat", "charlotte roselei"],
    stoic: ["kishibe", "nanami", "orsted", "nonoa", "giyu", "mikhail"],
    antimagic: ["asta"], zeroEnergy: ["toji", "maki zenin"], erase: ["eraser head", "aizawa"],
    holy: ["aqua", "kiriko", "ken amada"], undead: ["wiz", "vanir", "reaper", "castorice"],
    concept: ["sukuna", "acheron", "amiya", "mon3tr", "mio takamiya", "silver wolf", "mukuro", "beelzebub", "toji", "pochita"],
    barrier: ["gojo", "regulus", "bartolomeo", "darkness"],
    devilFruit: ["luffy", "nico robin", "trafalgar", "kaido", "katakuri", "portgas", "sabo", "kizaru", "aokiji", "akainu", "barbanegra", "boa hancock", "buggy", "uta", "eustass", "bartolomeo", "barbablanca"],
    fire: ["endeavor", "burnice", "jogo", "akainu", "portgas", "talulah", "surtr", "rengoku", "mereoleona", "changli", "kotori", "ann takamaki", "junpei", "lighter", "barem"],
    ice: ["shoto", "emilia", "jingliu", "siete de marzo", "=mei", "frostnova", "aokiji", "yoshino", "mitsuru", "gepard", "ellen joe", "yusuke"],
    lightning: ["kaminari", "kashimo", "anby", "jing yuan", "calcharo", "yinlin", "luck voltia", "akihiko", "ryuji", "ken amada", "roxy"],
    water: ["dagon", "tsuyu", "noelle", "roxy", "dan heng", "rem"],
    wind: ["yukari", "feixiao", "morgana", "ram", "yuno", "nejire"],
    sound: ["present mic", "jiro", "astra yao", "lucio", "miku", "phrolova", "beelzebub"],
    flyers: ["amelia", "hawks", "pharah", "aiden", "kaguya", "yuzuru", "nejire", "echo", "uraraka", "vivian"],
    stealth: ["mata hari", "lyudmila", "charlotte corday", "hagakure", "simo", "sombra", "jane doe", "ayano"],
    ranged: ["lyudmila", "simo", "widowmaker", "trigger", "lady nagant", "hanzo", "ana", "ashe"],
    sunLethal: ["muzan", "nezuko", "akaza", "kokushibo"],
    shadowCover: ["nacht", "tokoyami", "santa claus", "demonio de la oscuridad"],
    phobiaTriggers: ["mahito", "reaper", "himeno", "wiz", "huohuo", "castorice"],
    lazy: ["takanashi", "vanir", "nagi"],
    chaos: ["sparkle", "aha", "takaba", "yuzuha", "natsumi"],
    lowIQ: ["aqua", "beam"],
    cowardGenius: ["kobeni", "corin", "huohuo", "mineta"],
    lostNav: ["zoro", "acheron"],
    translators: ["catalina", "anna pavlova", "lyudmila", "masachika", "mikhail", "otto", "silver wolf", "futaba", "black swan", "akane"],
    resurrect: ["aqua", "mercy", "baptiste", "pandora"],
    antiHeal: ["ana"], soul: ["nobara", "yuji", "sukuna", "mahito"],
    telepathy: ["kafka", "makima", "black swan", "hitogami", "sunday", "akane"],
    grace: ["grace howard"], russianLeak: ["alisa"]
  };
  const WEAK = { // debilidades elementales / de entorno expuestas en el Códice
    hasuichi: ["fire", "ice"], hawks: ["fire"], "kamui woods": ["fire", "ice"], hanami: ["fire"], mitsuru: ["fire"],
    akihiko: ["ice"], yukari: ["lightning"], junpei: ["wind"], ryuji: ["wind"], "ann takamaki": ["ice"],
    morgana: ["lightning"], yusuke: ["fire"], tsuyu: ["ice"], albie: ["wind", "fire"], "gang orca": ["fire"],
    luong: ["sound"], namir: ["sound"], "santa claus": ["fire"]
  };

  /* ───────────── búsqueda de personajes por clave ───────────── */
  const matches = (c, key) => {
    const n = N(c.name);
    if (key[0] === "=") return n === key.slice(1);
    return (" " + n + " ").includes(" " + key + " ");
  };
  const slotsOf = (sh, keys) => Object.keys(sh.chars).filter(s => keys.some(k => matches(sh.chars[s], k)));
  const has = (sh, keys) => slotsOf(sh, keys).length > 0;
  /* ── Slot-Gating: las habilidades activas (técnicas, magias, elementos, dones y sus costes) solo se ejecutan si el
   *    personaje está en la casilla Habilidades, o en Arma/Objeto cuando trae equipo propio (stat WPN en su carta).
   *    En cualquier otra casilla aporta solo el stat/tier de esa casilla y sus rasgos pasivos (cuerpo, psicología, estética). */
  const abilitySlot = (sh, s) => s === "habilidades" || (s === "arma" && !!sh.chars[s] && (sh.chars[s].stats || []).includes("WPN"));
  const actSlots = (sh, keys) => slotsOf(sh, keys).filter(s => abilitySlot(sh, s));
  const actHas = (sh, keys) => actSlots(sh, keys).length > 0;
  const charmSlots = sh => slotsOf(sh, L.charmers).filter(s => abilitySlot(sh, s) || (s === "estetica" && (sh.chars[s].dims?.aesthetic === "IDOL_GLAMOUR")));
  const barrierSlots = sh => [...actSlots(sh, L.barrier), ...slotsOf(sh, ["darkness"]).filter(s => s === "durabilidad")]; // Darkness: tanque pasivo
  const hasTag = (sh, dim, tag) => Object.values(sh.chars).some(c => (c.dims?.[dim] || []).includes(tag));

  /* ───────────── F0: sorteo de escenario ───────────── */
  const ARENAS = [
    { id: "ARENA_SEA", label: "Plataforma / Costa sobre el Mar" },
    { id: "ARENA_FOREST", label: "Claro / Bosque Abierto" },
    { id: "ARENA_PLAIN", label: "Planicie / Arena Despejada" },
    { id: "ARENA_ROCKS", label: "Ruinas / Campo Rocoso Abierto" },
    { id: "ARENA_FOG_COAST", label: "Costa con Niebla Marina" },
    { id: "ARENA_SNOW", label: "Páramo Nevado / Tundra Abierta" }
  ];
  function rollScenario(rng = Math.random) {
    const arena = pick(ARENAS, rng);
    const time = rng() < 0.5 ? "TIME_OF_DAY_DAY" : "TIME_OF_DAY_NIGHT";
    return { rule: "ALWAYS_OPEN_ARENA", arena: arena.id, arenaLabel: arena.label, time, timeLabel: time.endsWith("DAY") ? "Día" : "Noche" };
  }

  /* ───────────── ficha ───────────── */
  function slotFit(char, slot) {
    const s = SLOTS.find(x => x.key === slot);
    if (!s || !s.stat) return 0;
    return (char.stats || []).includes(s.stat) ? 1 : 0.35;
  }
  function buildSheet(chars) {
    const sh = { chars: {}, power: {}, mult: 1, flat: 0, slotMult: {}, flags: {}, events: [] };
    SLOTS.forEach(s => { if (chars[s.key]) sh.chars[s.key] = chars[s.key]; });
    POWER.forEach(k => { sh.slotMult[k] = 1; sh.power[k] = sh.chars[k] ? 10 * slotFit(sh.chars[k], k) : 0; });
    return sh;
  }
  const clone = sh => ({ ...sh, power: { ...sh.power }, slotMult: { ...sh.slotMult }, flags: {}, events: [], mult: 1, flat: 0 });
  const ev = (sh, phase, kind, code, text) => { // eventos repetidos del mismo código se agrupan
    const x = sh.events.find(e => e.phase === phase && e.code === code);
    if (x) { x.count = (x.count || 1) + 1; x.text += " · " + text; } else sh.events.push({ phase, kind, code, text, count: 1 });
  };
  const nerf = (sh, slot, f) => { if (sh.slotMult[slot] !== undefined) sh.slotMult[slot] = Math.min(sh.slotMult[slot], f); };
  const buff = (sh, slot, f) => { if (sh.slotMult[slot] !== undefined) sh.slotMult[slot] = Math.max(sh.slotMult[slot], f); };
  const nm = (sh, slot) => sh.chars[slot]?.name?.replace(/\s*\(.*?\)/g, "") || "—";

  function elementsOf(sh) {
    const e = new Set();
    ["fire", "ice", "lightning", "water", "wind", "sound"].forEach(k => { if (actHas(sh, L[k])) e.add(k); });
    if (USE_LEGACY_CONCEPT_TAGS) ["FIRE", "ICE", "LIGHTNING", "WATER", "WIND", "SOUND"].forEach(t => { if (hasTag(sh, "concepts", t)) e.add(t.toLowerCase()); });
    return e;
  }

  /* ───────────── F0: escenario y hora ───────────── */
  function phase0(sh, sc) {
    const sun = slotsOf(sh, L.sunLethal), cover = actHas(sh, L.shadowCover);
    if (sc.time === "TIME_OF_DAY_DAY") {
      sun.forEach(s => { nerf(sh, s, cover ? 0.7 : 0.4); ev(sh, "F0", "FAIL", "SUN", `${nm(sh, s)} en Día abierto${cover ? " (con sombra de apoyo)" : " sin sombra"}: penalización solar crítica.`); });
    } else if (sun.length) { sh.mult *= 1.05; ev(sh, "F0", "VENTAJA", "NIGHT", "Noche: los demonios operan en su franja natural."); }
    const fr = slotsOf(sh, L.devilFruit), dia = actSlots(sh, ["diana"]), fl = slotsOf(sh, L.flyers);
    switch (sc.arena) {
      case "ARENA_SEA":
        fr.forEach(s => { nerf(sh, s, 0.5); ev(sh, "F0", "FAIL", "SEA_FRUIT", `${nm(sh, s)} (Fruta del Diablo) sobre agua abierta: penalizado de entrada.`); });
        dia.forEach(s => { nerf(sh, s, 0.4); ev(sh, "F0", "FAIL", "SEA_LAND", "Diana sin contacto terrestre en arena acuática."); });
        fl.forEach(s => buff(sh, s, 1.1));
        actSlots(sh, ["mary read"]).forEach(s => { buff(sh, s, 1.3); ev(sh, "F0", "VENTAJA", "SEA_MARY", "Mary Read domina el mar abierto."); }); break;
      case "ARENA_FOREST":
        actSlots(sh, ["hasuichi"]).forEach(s => { buff(sh, s, 1.3); ev(sh, "F0", "VENTAJA", "FOREST", "Hasuichi destaca en Bosque Abierto."); }); break;
      case "ARENA_PLAIN":
        buff(sh, "velocidad", 1.08);
        slotsOf(sh, L.stealth).forEach(s => { nerf(sh, s, 0.7); ev(sh, "F0", "FAIL", "PLAIN_STEALTH", `${nm(sh, s)} sin cobertura natural en planicie.`); }); break;
      case "ARENA_ROCKS":
        dia.forEach(s => { buff(sh, s, 1.25); ev(sh, "F0", "VENTAJA", "ROCKS", "Diana se ancla en terreno rocoso."); }); break;
      case "ARENA_SNOW": { // usa las etiquetas del Códice: COLD_VULNERABLE / SNOW_SPECIALIST
        const tagged = t => Object.keys(sh.chars).filter(s => (sh.chars[s].dims?.costs || []).includes(t));
        const spec = tagged("SNOW_SPECIALIST");
        tagged("COLD_VULNERABLE").forEach(s => { if (spec.length || actHas(sh, L.fire)) return; nerf(sh, s, 0.6); ev(sh, "F0", "FAIL", "SNOW_COLD", `${nm(sh, s)} sufre hipotermia/frío extremo en el páramo nevado.`); });
        spec.forEach(s => { buff(sh, s, 1.25); ev(sh, "F0", "VENTAJA", "SNOW_SPEC", `${nm(sh, s)} (especialista de nieve) domina el páramo nevado.`); });
        actSlots(sh, ["reze"]).forEach(s => { nerf(sh, s, 0.7); ev(sh, "F0", "FAIL", "SNOW_REZE", "Reze: el aguanieve humedece sus detonaciones."); }); break;
      }
      case "ARENA_FOG_COAST": {
        const al = actSlots(sh, ["albie"]);
        if (al.length) {
          const disp = actHas(sh, L.wind) || actHas(sh, L.fire);
          if (disp) ev(sh, "F0", "FAIL", "FOG_SELF", "Viento/fuego propio disipa la niebla de Albie.");
          else { buff(sh, al[0], 1.3); ev(sh, "F0", "VENTAJA", "FOG", "Albie domina la Costa con Niebla."); }
        } break;
      }
    }
  }

  /* ───────────── F1: auditoría interna ───────────── */
  function phase1(sh) {
    const c = sh.chars, E = (k, t, tx) => ev(sh, "F1", k, t, tx);
    const sl = k => slotsOf(sh, k);
    const mind = c.mentalidad, isStoic = m => m && (L.stoic.some(k => matches(m, k)) || (m.dims?.psyche || []).some(t => ["STOIC_IMMUNE", "APATHETIC_VOID"].includes(t)));

    // Alya / Fuga rusa
    const alya = sl(L.russianLeak)[0];
    if (alya === "debilidad") {
      if (isStoic(mind)) E("SUPRESIÓN", "ALYA_STOIC", `Debilidad neutralizada por sí misma: la Mentalidad de ${nm(sh, "mentalidad")} reprime la fuga en ruso de Alya.`);
      else { sh.flags.tsundereLeak = true; E("FAIL", "ALYA_LEAK", "Alya suelta sus planes en ruso: expuesta a quien entienda el idioma."); }
    } else if (alya === "mentalidad") {
      const echo = sl(["mikhail", "masachika"]).filter(s => s === "iq" || s === "mentalidad");
      if (echo.length) { sh.mult *= 0.8; E("FAIL", "ECO_RUSO", "Eco Ruso: la ficha entiende lo que Alya confiesa y pierde compostura sin intervención rival."); }
      else sh.flags.tsundereLeak = true;
    }
    // Autodaño / drenaje: Rebobinado, Durabilidad o batería de maná lo curan
    const rewind = actHas(sh, L.timeRewind), regen = has(sh, L.regen) || (c.durabilidad && slotFit(c.durabilidad, "durabilidad") === 1 && !has(sh, ["=mei"]));
    actSlots(sh, L.selfBreak).forEach(s => {
      const mana = ["megumin"].some(k => matches(c[s], k)) || false;
      const cured = rewind || (mana ? actHas(sh, L.manaBattery) : regen);
      if (cured) E("SINERGIA", "SELF_CURED", `${nm(sh, s)}: ${rewind ? "Rebobinado Temporal" : mana ? "batería de maná" : "Durabilidad/regeneración"} anula su coste (huesos rotos/parálisis/Overclock).`);
      else { sh.mult *= 0.88; E("FAIL", "SELF_DESTRUCT", `${nm(sh, s)} se rompe a sí mismo: sin Durabilidad ni Rebobinado.`); }
    });
    actSlots(sh, L.manaHungry).filter(s => !matches(c[s], "megumin")).forEach(s => {
      if (actHas(sh, L.manaBattery)) E("SINERGIA", "MANA_BATT", `${nm(sh, s)} recarga con batería de maná: munición mágica infinita.`);
      else { nerf(sh, s, 0.75); E("FAIL", "MANA_DRAIN", `${nm(sh, s)} entra en modo ahorro sin batería de maná.`); }
    });
    // Perdidos / bajo IQ / genio cobarde
    sl(L.lostNav).filter(s => s === "iq").forEach(s => {
      if (has(sh, ["nami"])) E("SINERGIA", "NAV_FIX", "Nami corrige la desorientación.");
      else { nerf(sh, "iq", 0.2); E("FAIL", "LOST", `${nm(sh, s)} en IQ se pierde camino al duelo.`); }
    });
    sl(L.lowIQ).filter(s => s === "iq" || s === "mentalidad").forEach(s => { nerf(sh, "iq", 0.25); E("FAIL", "LOW_IQ", `${nm(sh, s)} sabotea los planes de la ficha.`); });
    if (c.iq && slotFit(c.iq, "iq") === 1 && has(sh, L.cowardGenius)) { nerf(sh, "iq", 0.5); E("FAIL", "GENIUS_COWARD", "Genio cobarde: llora y huye pese a saber cómo ganar."); }
    // Antimagia / Restricción
    [...actSlots(sh, L.antimagic), ...sl(L.zeroEnergy)].forEach(s => {   // Asta: solo si su antimagia está activa; Toji/Maki: rasgo pasivo
      const abl = c.habilidades;
      if (abl && abl !== c[s] && (matches(c[s], "asta") || abl.universe === "Jujutsu Kaisen")) { nerf(sh, "habilidades", 0.3); E("FAIL", "ANTIMAGIC_SELF", `${nm(sh, s)} apaga la técnica/magia de ${nm(sh, "habilidades")} dentro de la propia ficha.`); }
    });
    // Orgullo, pacifismo, dolor
    if (has(sh, ["poseidon", "zeus"]) && has(sh, L.stealth)) { sh.mult *= 0.93; E("FAIL", "PRIDE_STEALTH", "Orgullo Divino: se niega a ocultarse o retirarse."); }
    if (has(sh, ["masha"])) { sh.mult *= 0.95; sh.flags.noFinisher = true; E("FAIL", "MATERNAL", "Masha desarma hostilidad pero frena el remate letal."); }
    if (has(sh, ["qin shi huang"]) && (actHas(sh, L.selfBreak) || !c.durabilidad)) { sh.mult *= 0.9; E("FAIL", "SYMPATHETIC_PAIN", "Qin siente el daño que inflige: sin aguante se expone."); }
    // Ayano sin líder, Chisaki fobia, Grace, Masachika
    sl(["ayano"]).forEach(s => {
      const leader = (c.iq && c.iq !== c[s] && slotFit(c.iq, "iq") === 1) || (c.mentalidad && c.mentalidad !== c[s] && slotFit(c.mentalidad, "mentalidad") === 1 && (c.mentalidad.stats || []).includes("IQ"));
      if (!leader) { nerf(sh, s, 0.4); E("FAIL", "NO_INITIATIVE", "Ayano no actúa sin un líder que dé órdenes en IQ/Mentalidad."); }
    });
    sl(["chisaki"]).forEach(s => { if (has(sh, L.phobiaTriggers)) { nerf(sh, s, 0.3); E("FAIL", "PHOBIA", "Chisaki entra en pánico ante fantasmas/maldiciones de su propia ficha."); } });
    sl(L.grace).forEach(s => { if (has(sh, L.robots)) { nerf(sh, s, 0.1); E("FAIL", "GRACE", "Grace abandona el duelo para desarmar tus máquinas."); } });
    sl(["masachika"]).forEach(s => {
      const lazyMind = [c.mentalidad, c.debilidad].some(m => m && L.lazy.some(k => matches(m, k)));
      const bond = Object.values(c).some(x => x.universe === "Roshidere" && !matches(x, "masachika"));
      if (lazyMind && !bond) { nerf(sh, s, 0.2); E("FAIL", "LAZY", "Modo Vago: el IQ de Masachika se apaga sin vínculo que proteger."); }
    });
    // Elementos y materiales propios incompatibles
    const e = elementsOf(sh);
    const selfFire = e.has("fire") || e.has("ice");
    actSlots(sh, ["hasuichi", "kamui woods"]).forEach(s => { if (selfFire) { nerf(sh, s, 0.4); E("FAIL", "SELF_ELEMENT", `${nm(sh, s)}: fuego/hielo propio quema o congela su madera/flora.`); } });
    actSlots(sh, ["hawks"]).forEach(s => { if (e.has("fire")) { nerf(sh, s, 0.5); E("FAIL", "SELF_FIRE", "Fuego propio quema las plumas de Hawks."); } });
    if (e.has("water")) sl([...L.devilFruit, "reze"]).forEach(s => { if (!L.water.some(k => matches(c[s], k))) { nerf(sh, s, 0.6); E("FAIL", "SELF_WATER", `${nm(sh, s)}: el agua propia lo sabotea (Fruta del Diablo / chispas).`); } });
    if (actHas(sh, L.emp) && has(sh, L.techBody)) sl(L.techBody).forEach(s => { if (!has(sh, ["mon3tr"])) { nerf(sh, s, 0.5); E("FAIL", "SELF_EMP", `Self-EMP: ${nm(sh, actSlots(sh, L.emp)[0])} apaga a ${nm(sh, s)} dentro de la ficha.`); } });
    // Subaru
    const subaruActive = actHas(sh, ["subaru"]);
    sl(["subaru"]).forEach(() => {
      if (actHas(sh, L.telepathy)) { sh.mult *= 0.8; E("FAIL", "SUBARU_SATELLA", `Telepatía (${nm(sh, actSlots(sh, L.telepathy)[0])}) activa la Mano de Satella: aplasta el corazón de Subaru.`); }
      else if (has(sh, L.cowardGenius) || (c.mentalidad && (c.mentalidad.dims?.psyche || []).includes("COWARD_PANIC"))) { sh.mult *= 0.85; E("FAIL", "SUBARU_COLLAPSE", "Subaru con mentalidad cobarde colapsa."); }
      else if (subaruActive && c.iq && slotFit(c.iq, "iq") === 1 && c.voluntad && slotFit(c.voluntad, "voluntad") === 1) { sh.mult *= 1.15; E("SINERGIA", "SUBARU_LOOP", "Bucle perfecto: memorizas y ganas el duelo tras morir."); }
    });
    // Debilidad: la casilla carga con los fallos del personaje elegido
    if (c.debilidad && !sh.events.some(x => x.code === "ALYA_STOIC")) {
      const costs = (c.debilidad.dims?.costs || []).length + (c.debilidad.dims?.psyche || []).filter(t => /PANIC|SIMP|PRIDE|GLUTTON|LOUD/.test(t)).length;
      sh.flat -= 1.5 * (1 + costs);
    }
    // Estética: Aura / Drip Absoluto
    const aes = {}; Object.values(c).forEach(x => { const a = x.dims?.aesthetic; if (a) aes[a] = (aes[a] || 0) + 1; });
    const top = Object.entries(aes).sort((a, b) => b[1] - a[1])[0];
    if (top && top[1] >= 3) { sh.mult *= 1.06; E("SINERGIA", "DRIP", `Aura / Drip Absoluto: ${top[1]} casillas comparten estética ${top[0]}.`); }
  }

  /* ───────────── F2–F5: choque contra el rival (X ataca a Y, se llama en ambos sentidos) ───────────── */
  function phasePair(X, Y, sc) {
    // F2 — Guerra psicológica / Encanto bidireccional
    if (charmSlots(X).length) {
      const ym = Y.chars.mentalidad, ydb = Y.chars.debilidad;
      const stoic = ym && (L.stoic.some(k => matches(ym, k)) || (ym.dims?.psyche || []).some(t => ["STOIC_IMMUNE", "APATHETIC_VOID"].includes(t)));
      const simps = slotsOf(Y, L.simp);
      if (stoic) ev(Y, "F2", "SUPRESIÓN", "STOIC", `${nm(Y, "mentalidad")} es inmune al Encanto de ${nm(X, charmSlots(X)[0])}.`);
      else if (simps.length) { Y.mult *= 1 - Math.min(0.28, 0.1 * simps.length + (ydb && simps.includes("debilidad") ? 0.05 : 0)); ev(Y, "F2", "FAIL", "CHARM", `${simps.map(s => nm(Y, s)).join(", ")} cae(n) encantado(s) por ${nm(X, charmSlots(X)[0])}.`); }
    }
    if (has(Y, ["subaru"]) && actHas(X, L.telepathy) && !actHas(Y, L.telepathy)) { Y.mult *= 0.85; ev(Y, "F2", "FAIL", "SATELLA_RIVAL", `Telepatía rival (${nm(X, actSlots(X, L.telepathy)[0])}): la Mano de Satella aplasta a Subaru.`); }
    if (Y.flags.tsundereLeak && has(X, L.translators)) { Y.mult *= 0.8; ev(Y, "F2", "FAIL", "LEAK", `${nm(X, slotsOf(X, L.translators)[0])} entiende el ruso: Alya se paraliza de vergüenza.`); }
    // F3 — Hackeo / Antimagia / Robo
    if (actHas(X, L.emp)) slotsOf(Y, L.techBody).forEach(s => { if (!has(Y, ["mon3tr"])) { nerf(Y, s, 0.4); ev(Y, "F3", "FAIL", "EMP", `${nm(Y, s)} apagado por PEM/hackeo.`); } });
    if (actHas(X, ["eustass"]) && Y.chars.arma) { nerf(Y, "arma", 0.5); ev(Y, "F3", "FAIL", "MAGNET", "Kid arranca el arma/armadura metálica del rival."); }
    if (actHas(X, ["kazuma"]) && Y.chars.arma && slotFit(Y.chars.arma, "arma") === 1) {
      if (!charmSlots(X).length && !(Y.flags.charmsKazuma)) { X.flat += 0.5 * Y.power.arma; nerf(Y, "arma", 0.3); ev(Y, "F3", "FAIL", "STEAL", `Kazuma roba ${nm(Y, "arma")} (Steal).`); }
    }
    if (actHas(X, L.antimagic) && Y.chars.habilidades && !L.concept.some(k => matches(Y.chars.habilidades, k))) { nerf(Y, "habilidades", 0.35); Y.flags.barriersDown = true; ev(Y, "F3", "FAIL", "ANTIMAGIC", "Antimagia: borra la magia y barreras del rival."); }
    if (actHas(X, L.erase) && Y.chars.habilidades) { nerf(Y, "habilidades", 0.5); ev(Y, "F3", "FAIL", "ERASURE", "Erasure borra el poder del rival (mientras no parpadee)."); }
    if (actHas(X, L.antiHeal)) slotsOf(Y, L.regen).forEach(s => { nerf(Y, "durabilidad", 0.6); Y.flags.noRes = true; ev(Y, "F3", "FAIL", "ANTIHEAL", `Anticuración anula la regeneración de ${nm(Y, s)}.`); });
    if (actHas(X, L.soul)) slotsOf(Y, L.regen).forEach(s => { nerf(Y, "durabilidad", 0.7); ev(Y, "F3", "FAIL", "SOUL", `Daño al alma esquiva la inmortalidad de ${nm(Y, s)}.`); });
    // F4 — Choque elemental, barreras, inmunidades
    const ex = elementsOf(X); let more = 0;
    Object.entries(WEAK).forEach(([k, els]) => slotsOf(Y, [k]).forEach(s => { const hit = els.filter(el => ex.has(el)); if (hit.length && more < 2) { more++; X.mult *= 1.12; ev(X, "F4", "1MORE", "ONEMORE", `¡1 MORE! ${hit[0].toUpperCase()} contra ${nm(Y, s)}.`); } }));
    if (ex.has("water")) slotsOf(Y, L.devilFruit).forEach(s => { nerf(Y, s, 0.35); ev(Y, "F4", "1MORE", "WATER_FRUIT", `El agua anula a ${nm(Y, s)} (Fruta del Diablo).`); });
    if (actHas(X, L.holy)) slotsOf(Y, L.undead).forEach(s => { nerf(Y, s, 0.4); ev(Y, "F4", "1MORE", "HOLY", `Magia sagrada purifica a ${nm(Y, s)}.`); });
    const ey = elementsOf(Y);
    if (ex.has("lightning") && has(Y, ["luffy"])) { X.mult *= 0.88; ev(X, "F4", "FAIL", "RUBBER", "La electricidad es inútil contra el cuerpo de goma de Luffy."); }
    if (barrierSlots(Y).length && !Y.flags.barriersDown) {
      if (actHas(X, L.concept)) { X.mult *= 1.06; ev(X, "F4", "VENTAJA", "BREAK", "Ruptura conceptual: Daño Verdadero/cortes/edición atraviesan la barrera."); }
      else { X.mult *= 0.9; ev(X, "F4", "FAIL", "BARRIER", `La barrera de ${nm(Y, barrierSlots(Y)[0])} frena tu ofensiva.`); }
    }
    // Rekkyou Sensen
    actSlots(Y, ["diana"]).forEach(s => { if (has(X, L.flyers) || has(X, ["uraraka"])) { nerf(Y, s, 0.4); ev(Y, "F4", "FAIL", "NO_GROUND", "Diana pierde control sin contacto terrestre."); } });
    slotsOf(Y, ["luong", "namir"]).forEach(s => { if (ex.has("sound")) { nerf(Y, s, 0.4); ev(Y, "F4", "FAIL", "VIBRATION", `Vibraciones quiebran la defensa de ${nm(Y, s)}.`); } });
    if (actHas(X, ["narshidurghu"]) && !actHas(Y, L.chaos)) { X.mult *= 1.05; ev(X, "F4", "VENTAJA", "EFFICIENT", "Narshidurghu predice y ahorra energía (sin caos que sature su vista)."); }
    if (has(X, ["mikhail"])) { X.mult *= 1.05; ev(X, "F4", "VENTAJA", "PREDATOR", "Instinto depredador: presión física sostenida."); }
    actSlots(X, ["akaza"]).forEach(s => { if (has(Y, L.ranged) || has(Y, ["nonoa"])) { nerf(X, s, 0.8); ev(X, "F4", "FAIL", "COMPASS", "Akaza pierde la Brújula contra rival a distancia/apático."); } });
    // F5 — Resurrección / bucles
    if (actHas(X, L.resurrect) && !Y.flags.noRes && !actHas(Y, L.antiHeal)) { X.mult *= 1.1; ev(X, "F5", "SINERGIA", "RES", `${nm(X, actSlots(X, L.resurrect)[0])}: segunda vida (resurrección).`); }
    else if (actHas(X, L.resurrect) && (Y.flags.noRes || actHas(Y, L.antiHeal))) ev(X, "F5", "FAIL", "RES_CUT", "Anticuración corta la resurrección.");
    if (actHas(X, L.timeRewind) && !X.events.some(e => e.code === "SELF_CURED")) { X.mult *= 1.04; ev(X, "F5", "SINERGIA", "LOOP", "Rebobinado Temporal: bucle de recuperación."); }
  }

  /* ───────────── puntaje y duelo ───────────── */
  function score(sh) {
    const base = SLOTS.filter(s => s.w).reduce((t, s) => t + sh.power[s.key] * sh.slotMult[s.key] * s.w, 0);
    return Math.max(1, base * sh.mult + sh.flat);
  }
  /** F4 — Escala de Velocidad: compara el tier del personaje en la casilla Velocidad (sin tier explícito = TIER_1). */
  const tierOf = sh => (sh.chars.velocidad && sh.chars.velocidad.speedTier) || 1;
  function tierClash(A, B) {
    const ta = tierOf(A), tb = tierOf(B), d = ta - tb; if (!d) return;
    const [W, L_, tw, tl] = d > 0 ? [A, B, ta, tb] : [B, A, tb, ta], gap = Math.abs(d);
    if (gap >= 2) {
      W.mult *= 1.2; nerf(L_, "habilidades", 0.75);
      ev(W, "F4", "VENTAJA", "BLITZ", `Blitz / Superioridad Absoluta: TIER_${tw} contra TIER_${tl} golpea antes de que el rival prepare habilidades.`);
      ev(L_, "F4", "FAIL", "BLITZED", `Superado por ${gap} tiers de velocidad (TIER_${tl} vs TIER_${tw}): no alcanza a preparar habilidades.`);
    } else { W.mult *= 1.07; ev(W, "F4", "VENTAJA", "TIER", `Iniciativa limpia: TIER_${tw} supera a TIER_${tl} y gana ventaja de esquiva.`); }
  }
  function duel(sheetA, sheetB, scenario) {
    const A = clone(sheetA), B = clone(sheetB);
    [A, B].forEach(s => { phase0(s, scenario); phase1(s); });
    phasePair(A, B, scenario); phasePair(B, A, scenario); tierClash(A, B);
    const sa = score(A), sb = score(B), shareA = sa / (sa + sb);
    return { scoreA: sa, scoreB: sb, refereeShareA: shareA, winnerReferee: shareA >= 0.5 ? "A" : "B", eventsA: A.events, eventsB: B.events, scenario };
  }
  /** Resolución final: 60% Árbitro + 40% voto de jugadores. votesA/votesB = cantidad de votos. */
  function resolveFinal(res, votesA = 0, votesB = 0) {
    const tot = votesA + votesB, vShare = tot ? votesA / tot : 0.5;
    const finalA = tot ? 0.6 * res.refereeShareA + 0.4 * vShare : res.refereeShareA;
    return { finalShareA: finalA, winner: finalA >= 0.5 ? "A" : "B", referee: res.refereeShareA, votes: vShare };
  }
  /** Torneo todos contra todos (2–6 jugadores). players = [{id,name,sheet}], votesFn(i,j)->{a,b} opcional. */
  function runTournament(players, scenario, votesFn) {
    const table = Object.fromEntries(players.map(p => [p.id, { id: p.id, name: p.name, pts: 0, wins: 0, share: 0 }]));
    const duels = [];
    for (let i = 0; i < players.length; i++) for (let j = i + 1; j < players.length; j++) {
      const r = duel(players[i].sheet, players[j].sheet, scenario), v = votesFn ? votesFn(i, j) : { a: 0, b: 0 };
      const f = resolveFinal(r, v.a, v.b), W = f.winner === "A" ? players[i] : players[j];
      table[W.id].pts += 3; table[W.id].wins++; table[players[i].id].share += f.finalShareA; table[players[j].id].share += 1 - f.finalShareA;
      duels.push({ a: players[i].id, b: players[j].id, result: r, final: f, winnerId: W.id });
    }
    return { standings: Object.values(table).sort((x, y) => y.pts - x.pts || y.share - x.share), duels };
  }

  /* ───────────── Draft: ruleta de 3 cartas, exclusividad silenciosa y +1 reroll ───────────── */
  class RoomDraft {
    constructor(db, playerIds, seed = Date.now()) {
      this.db = db; this.rng = mulberry32(seed); this.locked = new Set();
      this.players = Object.fromEntries(playerIds.map(id => [id, { sheet: {}, rerollUsed: false, hand: [] }]));
    }
    free(playerId) { // bloqueadas por cualquiera (silencioso) y fuera de las que el jugador ya tiene en mano
      return this.db.filter(c => !this.locked.has(c.id));
    }
    draw(playerId) {
      const pool = this.free(playerId), hand = [];
      while (hand.length < 3 && pool.length) hand.push(pool.splice(Math.floor(this.rng() * pool.length), 1)[0].id);
      this.players[playerId].hand = hand; return hand;
    }
    reroll(playerId) {
      const p = this.players[playerId]; if (p.rerollUsed) return { ok: false, reason: "reroll_used" };
      p.rerollUsed = true; return { ok: true, hand: this.draw(playerId) };
    }
    /** Bloquea una carta en una casilla vacía. Si otro jugador ya la bloqueó, redibuja en silencio. */
    lock(playerId, charId, slot) {
      const p = this.players[playerId];
      if (p.sheet[slot]) return { ok: false, reason: "slot_filled" };
      if (!p.hand.includes(charId)) return { ok: false, reason: "not_in_hand" };
      if (this.locked.has(charId)) return { ok: false, reason: "taken", hand: this.draw(playerId) };
      this.locked.add(charId); p.sheet[slot] = charId; p.hand = [];
      const done = SLOTS.every(s => p.sheet[s.key]);
      return { ok: true, done, hand: done ? [] : this.draw(playerId) };
    }
    sheetFor(playerId) { const o = {}; Object.entries(this.players[playerId].sheet).forEach(([s, id]) => o[s] = this.db.find(c => c.id === id)); return buildSheet(o); }
  }

  root.CrossverseEngine = { SLOTS, ARENAS, L, WEAK, rollScenario, buildSheet, slotFit, duel, resolveFinal, runTournament, RoomDraft, mulberry32, _N: N, _matches: matches };
  if (typeof module !== "undefined") module.exports = root.CrossverseEngine;
})(typeof window !== "undefined" ? window : globalThis);
