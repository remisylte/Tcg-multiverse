/* Crossverse.lab // online.js — Bloque 3: flujo de sala online (lobby por enlace, sorteo, draft, revelado, votos).
 * Usa CrossverseRoom (room.js) para datos y CrossverseUI (app.js) para helpers de render. Todo se pinta desde el estado de la sala. */
(function () {
  "use strict";
  const R = window.CrossverseRoom, U = window.CrossverseUI, E = window.CrossverseEngine, DB = ROSTER_DATA, SLOTS = E.SLOTS;
  const { esc, img, cleanName, byId, evHtml } = U;
  const O = { meta: null, players: {}, scenario: null, mySheet: {}, sheets: {}, votes: {}, hand: [], denied: new Set(), sel: null, msg: "", busy: false, round: null, banner: "", rematching: false };
  let active = false, joinedUi = false;

  const reset = () => Object.assign(O, { meta: null, players: {}, scenario: null, mySheet: {}, sheets: {}, votes: {}, hand: [], denied: new Set(), sel: null, msg: "", busy: false, round: null, banner: "", rematching: false });
  const link = () => location.origin === "null" || location.protocol === "file:" ? `${location.href.split("?")[0]}?r=${R.code}` : `${location.origin}${location.pathname}?r=${R.code}`;
  const isHost = () => O.meta && O.meta.host === R.uid;
  const order = () => (O.meta && O.meta.order) || [];
  const nameOf = u => (O.players[u] && O.players[u].name) || "?";
  const filled = () => Object.keys(O.mySheet).length;
  const panel = (h) => U.render(h);

  /* ───────────── entrada ───────────── */
  function enter(codeFromUrl) {
    active = true;
    if (!R.configured) return panel(`<section class="panel hero"><h2>Online sin configurar</h2>
      <p>Falta pegar tu <b>firebaseConfig</b> en <code>firebase-config.js</code> y publicar <code>database.rules.json</code>. El modo local sigue disponible.</p>
      <button class="alt" data-o="exit">← Volver</button></section>`);
    if (codeFromUrl) return probe(codeFromUrl);
    entryScreen("");
  }
  function entryScreen(code, msg) {
    panel(`<section class="panel hero"><h2>Sala online</h2>
      <p>Crea una sala y comparte el enlace, o entra con un código. De 2 a 6 jugadores, cada uno en su dispositivo.</p>
      <div class="row" style="justify-content:center"><input id="o-name" placeholder="Tu nombre" maxlength="18" value="${esc(localStorage.getItem("crossverse_name") || "")}"></div>
      <div class="row" style="justify-content:center"><button class="big" data-o="create">+ CREAR SALA</button></div>
      <div class="row" style="justify-content:center"><input id="o-code" placeholder="CÓDIGO" maxlength="5" style="text-transform:uppercase;width:120px;text-align:center" value="${esc(code)}">
        <button class="alt" data-o="probe">ENTRAR</button></div>
      ${msg ? `<p class="note" style="color:var(--bad)">${esc(msg)}</p>` : ""}
      <button class="alt" data-o="exit">← Volver</button></section>`);
  }
  const nameVal = () => { const n = (document.getElementById("o-name")?.value || "").trim() || "Jugador"; localStorage.setItem("crossverse_name", n); return n; };

  async function create() {
    try { await R.create(nameVal()); history.replaceState(null, "", "?r=" + R.code); attach(); }
    catch (e) { entryScreen("", "No se pudo crear la sala: " + e.message); }
  }
  async function probe(c) {
    try {
      const r = await R.probe(c);
      if (r.state === "none") return entryScreen(c, "Esa sala no existe.");
      if (r.state === "started") return entryScreen(c, "Esa partida ya empezó.");
      if (r.state === "full") return entryScreen(c, "Sala llena (máx. 6).");
      if (r.state === "member") { history.replaceState(null, "", "?r=" + R.code); return attach(); }
      // joinable: pedir nombre si no lo dimos aún
      const typed = document.getElementById("o-name");
      if (!typed) return panel(`<section class="panel hero"><h2>Sala ${esc(R.code)}</h2><p>Escribe tu nombre para entrar.</p>
        <div class="row" style="justify-content:center"><input id="o-name" placeholder="Tu nombre" maxlength="18" value="${esc(localStorage.getItem("crossverse_name") || "")}"></div>
        <button class="big" data-o="joinGo">ENTRAR</button></section>`);
      await joinGo();
    } catch (e) { entryScreen(c, "Error de conexión: " + e.message); }
  }
  async function joinGo() { await R.join(nameVal()); history.replaceState(null, "", "?r=" + R.code); attach(); }

  function attach() {
    reset(); joinedUi = true;
    R.watch({
      meta: v => { O.meta = v; if (v) { syncRound(v); hostAuto(); } view(); },
      players: v => { O.players = v || {}; hostAuto(); view(); },
      scenario: v => { O.scenario = v; view(); },
      votes: v => { O.votes = v || {}; view(); },
      mySheet: v => { O.mySheet = v || {}; if (O.meta && O.meta.status === "draft" && !O.hand.length && filled() < SLOTS.length) O.hand = draw(); view(); }
    });
    R.presence();
  }
  /** Revancha: cuando el anfitrión sube el número de ronda, cada cliente limpia su estado local (mano, selección, fichas ajenas). */
  function syncRound(m) { const r = m.round || 0; if (O.round === null) { O.round = r; return; } if (r !== O.round) { O.round = r; newRound(); } }
  function newRound() { O.hand = []; O.denied = new Set(); O.sel = null; O.msg = ""; O.mySheet = {}; O.sheets = {}; O.votes = {}; O.busy = false; watchedSheets = false; R.unwatchSheets(); O.banner = "1"; }

  /* ───────────── host: transiciones automáticas ───────────── */
  function hostAuto() {
    if (!isHost() || !O.meta || O.meta.status !== "draft") return;
    const ids = order().filter(u => !(O.players[u] && O.players[u].on === false));   // no espera a quien se desconectó
    const rd = O.meta.round || 0;   // solo cuenta el progreso de la ronda actual (evita contar fichas de la partida anterior)
    if (ids.length && ids.every(u => O.players[u] && (O.players[u].r || 0) === rd && O.players[u].n >= SLOTS.length)) R.setStatus("reveal");
  }

  /* ───────────── vista por estado ───────────── */
  function view() {
    if (!active || !joinedUi || !O.meta) return;
    U.hud(O.scenario && O.meta.status !== "lobby" ? O.scenario : null);
    const st = O.meta.status;
    if (st === "resetting") return panel(`<section class="panel hero"><h2>Preparando nueva partida…</h2><p>El anfitrión está reiniciando la sala.</p></section>`);
    if (["draft", "reveal", "done"].includes(st) && order().length && !order().includes(R.uid))
      return panel(`<section class="panel hero"><h2>Partida en curso</h2><p>Entraste con la ronda ya iniciada. Podrás jugar en la siguiente partida de esta sala.</p><button class="alt" data-o="exit">Salir de la sala</button></section>`);
    ({ lobby: lobbyView, scenario: scenarioView, draft: draftView, reveal: revealView, done: revealView }[O.meta.status] || lobbyView)();
  }
  function playerList() {
    const ids = Object.keys(O.players);
    return `<div class="names" style="max-width:640px;margin:10px auto">${ids.map(u => `<div class="chip ${u === O.meta.host ? "c" : ""}">${u === O.meta.host ? "★ " : ""}${esc(nameOf(u))}${u === R.uid ? " (tú)" : ""}${O.players[u].on === false ? " · desconectado" : ""}</div>`).join("")}</div>`;
  }
  function lobbyView() {
    const n = Object.keys(O.players).length;
    panel(`<section class="panel hero"><h2>Sala ${esc(R.code)}</h2>
      <p>Comparte este enlace. Entran con su nombre; el anfitrión inicia cuando estén todos (${n}/${R.MAX}).</p>
      <div class="row" style="justify-content:center"><input id="o-link" readonly value="${esc(link())}" style="width:min(420px,90%)"><button class="alt" data-o="copy">Copiar</button></div>
      ${playerList()}
      ${isHost() ? `<button class="big" data-o="start" ${n < 2 ? "disabled" : ""}>▶ INICIAR PARTIDA</button>${n < 2 ? '<p class="note">Faltan jugadores (mínimo 2).</p>' : ""}` : `<p class="note">Esperando al anfitrión…</p>`}
      <div class="row" style="justify-content:center"><button class="alt" data-o="exit">Salir de la sala</button></div></section>`);
  }
  function scenarioView() {
    const sc = O.scenario; if (!sc) return;
    panel(`<section class="panel hero"><h2>Escenario fijado</h2><h1 style="font-size:26px">${esc(sc.arenaLabel)}</h1>
      <p>${sc.timeLabel === "Día" ? "☀ Franja: DÍA — visibilidad alta, demonios expuestos al sol." : "☾ Franja: NOCHE — sigilo y brillos, demonios en su franja natural."}</p>
      ${isHost() ? `<button class="big" data-o="beginDraft">ARMAR FICHAS →</button>` : `<p class="note">Esperando que el anfitrión abra el armado…</p>`}</section>`);
  }

  /* ───────────── draft ───────────── */
  function draw() {
    const mine = new Set(Object.values(O.mySheet));
    const pool = DB.filter(c => !mine.has(c.id) && !O.denied.has(c.id)).map(c => c.id), hand = [];
    while (hand.length < 3 && pool.length) hand.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    O.fresh = true; return hand;
  }
  function draftView() {
    const f = filled(), me = O.players[R.uid] || {};
    if (f >= SLOTS.length) return panel(`<section class="panel hero"><h2>Ficha completa</h2><p>Esperando a los demás…</p>${progress()}</section>`);
    if (!O.hand.length) O.hand = draw();
    const fresh = O.fresh; O.fresh = false;
    const hand = O.hand.map(id => { const c = byId[id];
      return U.pcard(c, O.sel === id, O.busy ? "" : `data-o="card" data-id="${id}"`); }).join("");
    const banner = O.banner && O.scenario ? `<p class="note" style="color:var(--cyan)">⟲ Nueva partida · ${esc(O.scenario.arenaLabel)} · ${O.scenario.timeLabel === "Día" ? "☀ Día" : "☾ Noche"}</p>` : "";
    const board = SLOTS.map(s => { const cid = O.mySheet[s.key];
      if (cid) { const c = byId[cid]; return `<div class="slot filled"><div class="lb">${s.label}</div>${img(c)}<div>${esc(cleanName(c))}</div></div>`; }
      return `<div class="slot empty ${O.sel ? "ready" : ""}" ${O.sel && !O.busy ? `data-o="place" data-slot="${s.key}"` : ""}><div class="lb">${s.label}</div><div class="note">${O.sel ? "colocar aquí" : "vacía"}</div></div>`; }).join("");
    panel(`<section class="panel"><h2>${esc(nameOf(R.uid))} · casilla ${f + 1}/10</h2>
        <div class="row"><span class="note">Elige una carta y luego una casilla vacía. Lo bloqueado no se puede cambiar.</span>
        <button class="alt" data-o="reroll" ${me.rr ? "disabled" : ""} style="margin-left:auto">↻ Reroll ${me.rr ? "(usado)" : "(1)"}</button></div>
        ${banner}<div class="hand ${fresh ? "deal" : ""} ${O.busy ? "busy" : ""}">${hand}</div>${O.msg ? `<p class="note">${esc(O.msg)}</p>` : ""}</section>
      <section class="panel"><h2>Tu ficha</h2><div class="board">${board}</div></section>
      <section class="panel"><h2>Sala</h2>${progress()}</section>`);
    O.msg = "";
  }
  function progress() {
    return `<div class="row">${order().map(u => `<span class="chip ${((O.players[u] || {}).n || 0) >= SLOTS.length ? "c" : ""}">${esc(nameOf(u))} · ${((O.players[u] || {}).r || 0) === (O.meta.round || 0) ? (O.players[u] || {}).n || 0 : 0}/10${(O.players[u] || {}).on === false ? " · desconectado" : ""}</span>`).join("")}</div>
      ${isHost() ? `<div class="row"><button class="alt" data-o="forceReveal">Revelar ya (aunque falte alguien)</button></div>` : ""}`;
  }
  async function place(slot) {
    if (O.busy || !O.sel) return; O.busy = true; O.banner = ""; const id = O.sel; O.sel = null; view();
    try {
      if (!(await R.lockCard(id))) { O.denied.add(id); O.hand = draw(); }   // otro jugador la tenía: mano nueva, sin aviso
      else {
        await R.setSlot(slot, id); O.mySheet[slot] = id; await R.setProgress(filled(), O.round || 0);
        O.hand = filled() < SLOTS.length ? draw() : [];
      }
    } catch (e) { O.msg = "Error de conexión: " + e.message; }
    O.busy = false; view();
  }
  async function reroll() {
    if ((O.players[R.uid] || {}).rr) return;
    await R.useReroll(); O.hand = draw(); O.sel = null; view();
  }

  /* ───────────── revelado, votos y resultado ───────────── */
  let watchedSheets = false;
  function ensureSheets() {
    if (watchedSheets) return; watchedSheets = true;
    R.watchSheets(order(), (u, v) => { O.sheets[u] = v; if (O.meta && (O.meta.status === "reveal" || O.meta.status === "done")) view(); });
  }
  function sheetOf(u) {
    const ids = O.sheets[u] || {}; return E.buildSheet(Object.fromEntries(Object.entries(ids).map(([s, id]) => [s, byId[id]])));
  }
  function revealView() {
    ensureSheets();
    const ids = order(); if (!ids.every(u => O.sheets[u])) return panel(`<section class="panel hero"><h2>Revelando fichas…</h2></section>`);
    const sheets = Object.fromEntries(ids.map(u => [u, sheetOf(u)])), sc = O.scenario, done = O.meta.status === "done";
    const players = ids.map(u => ({ id: u, name: nameOf(u), sheet: sheets[u] }));
    const counts = key => { const v = O.votes[key] || {}, vals = Object.values(v); return { a: vals.filter(x => x === "A").length, b: vals.filter(x => x === "B").length }; };
    const fin = done ? E.runTournament(players, sc, (i, j) => counts(i + "-" + j)) : null;
    const duels = [];
    for (let i = 0; i < players.length; i++) for (let j = i + 1; j < players.length; j++)
      duels.push({ i, j, key: i + "-" + j, res: E.duel(sheets[ids[i]], sheets[ids[j]], sc) });
    const table = p => `<div class="panel"><h2>${esc(p.name)}</h2><table><tr><th>Casilla</th><th>Personaje</th><th>Códice</th></tr>${
      SLOTS.map(s => { const c = p.sheet.chars[s.key]; return c ? `<tr><td>${s.label}</td><td>${esc(cleanName(c))}<br><span class="note">${esc(c.universe)}</span></td><td class="req"><b style="color:var(--text);font-weight:normal">${esc(c.good)}</b><br>${esc(c.req)}</td></tr>` : `<tr><td>${s.label}</td><td colspan="2" class="note">— sin elegir —</td></tr>`; }).join("")}</table></div>`;
    const duelHtml = d => {
      const A = players[d.i], B = players[d.j], r = d.res, pctA = Math.round(r.refereeShareA * 100), mine = (O.votes[d.key] || {})[R.uid];
      const f = fin && fin.duels.find(x => x.a === A.id && x.b === B.id), c = counts(d.key);
      const votes = f ? `<div class="note">Votos: ${esc(A.name)} ${c.a} · ${esc(B.name)} ${c.b}</div>` : `<h3>Tu voto (40%)</h3><div class="row"><button class="${mine === "A" ? "" : "alt"}" data-o="vote" data-k="${d.key}" data-s="A">${esc(A.name)}</button><button class="${mine === "B" ? "" : "alt"}" data-o="vote" data-k="${d.key}" data-s="B">${esc(B.name)}</button><span class="note">Votos emitidos: ${c.a + c.b}/${ids.length}</span></div>`;
      const fh = f ? `<h3>Veredicto final</h3><div class="bar"><i style="width:${Math.round(f.final.finalShareA * 100)}%"></i></div><div class="note">Árbitro ${Math.round(f.final.referee * 100)}% (peso 60) · Votos ${Math.round(f.final.votes * 100)}% (peso 40)</div><p class="winner">🏆 ${esc(f.winnerId === A.id ? A.name : B.name)}</p>` : "";
      return `<div class="duel"><div class="vs"><span class="a">${esc(A.name)}</span><span class="note">árbitro ${pctA}% — ${100 - pctA}%</span><span class="b">${esc(B.name)}</span></div><div class="bar"><i style="width:${pctA}%"></i></div>
        <div class="twocol"><div>${evHtml(r.eventsA, A.name)}</div><div>${evHtml(r.eventsB, B.name)}</div></div>${votes}${fh}</div>`;
    };
    const stand = fin ? `<div class="panel"><h2>Clasificación</h2><table class="stand"><tr><th>#</th><th>Jugador</th><th>Victorias</th><th>Puntos</th></tr>${
      fin.standings.map((s, i) => `<tr><td>${i + 1}</td><td>${esc(s.name)}</td><td>${s.wins}</td><td>${s.pts}</td></tr>`).join("")}</table>
      <div class="row">${isHost()
        ? `<button class="big" data-o="rematch" ${onlineIds().length < 2 ? "disabled" : ""}>↻ NUEVA PARTIDA (MISMA SALA)</button>`
        : `<span class="note">Esperando a que el anfitrión inicie una nueva partida…</span>`}
        <button class="alt" data-o="exit">Salir de la sala</button></div></div>` : "";
    const sy = window.scrollY;
    panel(`${stand}<section class="panel"><h2>Revelado · ${esc(sc.arenaLabel)} · ${sc.timeLabel}</h2><div class="sheetgrid">${players.map(table).join("")}</div></section>
      <section class="panel"><h2>Duelos (Árbitro Contextual F0→F5)</h2>${duels.map(duelHtml).join("")}
      ${done ? "" : isHost() ? `<button class="big" data-o="close">CERRAR VOTACIÓN Y VER RESULTADO</button>` : `<p class="note">El anfitrión cierra la votación cuando todos hayan votado.</p>`}</section>`);
    window.scrollTo(0, sy);
  }

  const onlineIds = () => Object.keys(O.players).filter(u => O.players[u].on !== false);

  /* ───────────── acciones ───────────── */
  function exit() { R.leave(); active = false; joinedUi = false; watchedSheets = false; reset(); history.replaceState(null, "", location.pathname); U.hud(null); U.lobby(); }
  const A = {
    create, exit, joinGo,
    probe: () => probe(document.getElementById("o-code").value),
    copy: () => { const i = document.getElementById("o-link"); i.select(); (navigator.clipboard ? navigator.clipboard.writeText(i.value) : Promise.reject()).catch(() => document.execCommand("copy")); },
    start: () => R.hostStart(Object.keys(O.players), E.rollScenario()),
    beginDraft: () => R.setStatus("draft"),
    forceReveal: () => R.setStatus("reveal"),
    close: () => R.setStatus("done"),
    rematch: async () => {                       // solo anfitrión: reinicia fichas/manos/bloqueos/votos/rerolls y sortea escenario nuevo
      if (!isHost() || O.rematching) return; const ids = onlineIds(); if (ids.length < 2) return;
      O.rematching = true;
      try { await R.rematch(ids, E.rollScenario(), (O.meta.round || 0) + 1); } catch (e) { O.msg = "No se pudo reiniciar: " + e.message; } finally { O.rematching = false; }
    },
    card: d => { O.sel = O.sel === +d.id ? null : +d.id; view(); },
    place: d => place(d.slot), reroll,
    vote: d => R.vote(d.k, d.s)
  };
  U.$app.addEventListener("click", e => { const t = e.target.closest("[data-o]"); if (t && A[t.dataset.o]) A[t.dataset.o](t.dataset); });

  window.CrossverseOnline = { enter };
  const url = new URLSearchParams(location.search).get("r");
  if (url) enter(url);
})();
