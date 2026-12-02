/* Crossverse.lab // app.js — Bloque 2: interfaz + Modo Local (pase de dispositivo / bots)
 * Depende de: ROSTER_DATA (data/characters.js), CrossverseEngine (engine.js), resolvePortrait/fallbackAvatar (portraits.js)
 * El Bloque 3 (Firebase) sustituye `Room` por una sala sincronizada; la UI no cambia.
 */
(function () {
  "use strict";
  const E = window.CrossverseEngine, DB = ROSTER_DATA, SLOTS = E.SLOTS;
  const byId = Object.fromEntries(DB.map(c => [c.id, c]));
  const $app = document.getElementById("app"), $hud = document.getElementById("hud-info");
  const esc = s => String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const slotLabel = k => SLOTS.find(s => s.key === k).label;
  const cleanName = c => c.name.replace(/\s*\(.*?\)/g, "");

  /* ───────────── estado (modo local) ───────────── */
  const S = { players: [], scenario: null, rd: null, turn: 0, sel: null, msg: "", duels: [], votes: {}, final: null };

  /* ───────────── helpers de render ───────────── */
  function render(html) { $app.innerHTML = html; hydratePortraits(); }
  function hud(sc = S.scenario) {
    $hud.innerHTML = sc
      ? `<span class="chip c">${esc(sc.arenaLabel)}</span><span class="chip p">${sc.timeLabel === "Día" ? "☀ Día" : "☾ Noche"}</span>`
      : "";
  }
  function hydratePortraits() {
    $app.querySelectorAll("img[data-cid]").forEach(img => {
      const c = byId[img.dataset.cid]; if (!c) return;
      img.onerror = () => { img.onerror = null; img.src = fallbackAvatar(c.name, c.universe); };
      const k = cachedPortrait(c);
      if (k) { img.src = k; return; }                       // ya conocida: sin parpadeo
      img.src = fallbackAvatar(c.name, c.universe);
      resolvePortrait(c).then(u => { if (img.isConnected) img.src = u; });
    });
  }
  const img = c => `<img data-cid="${c.id}" alt="" referrerpolicy="no-referrer">`;

  /* ───────────── 1. LOBBY ───────────── */
  function lobby(mode = "local", n = 2, bots = 1) {
    S.scenario = null; hud();
    const humans = mode === "online" ? 0 : mode === "solo" ? 1 : n;
    const names = Array.from({ length: humans }, (_, i) => `<input data-name placeholder="Jugador ${i + 1}" maxlength="18">`).join("");
    render(`
      <section class="panel hero">
        <h1>Crossverse<span>.lab</span></h1>
        <div class="tagline">Draft Táctico Multiversal · 23 Universos · 466 Cartas</div>
        <p>Laboratorio táctico competitivo: arma una ficha de 10 casillas eligiendo a ciegas entre 3 cartas —solo retrato, nombre y universo— y deja que el árbitro contextual resuelva el choque en la arena sorteada.</p>
        <div class="row" style="justify-content:center">
          <label><input type="radio" name="mode" value="local" ${mode === "local" ? "checked" : ""} data-chg="mode"> Local (2–6 en un dispositivo)</label>
          <label><input type="radio" name="mode" value="solo" ${mode === "solo" ? "checked" : ""} data-chg="mode"> Modo prueba (tú + bots)</label>
          <label><input type="radio" name="mode" value="online" ${mode === "online" ? "checked" : ""} data-chg="mode"> 🌐 Online por enlace (2–6)</label>
        </div>
        <div class="row" style="justify-content:center">
          ${mode === "online" ? `<span class="note">Cada quien juega desde su propio dispositivo. Creas la sala y compartes el enlace.</span>` : mode === "local"
            ? `<label>Jugadores <select id="n" data-chg="n">${[2, 3, 4, 5, 6].map(k => `<option ${k === n ? "selected" : ""}>${k}</option>`).join("")}</select></label>`
            : `<label>Bots rivales <select id="bots">${[1, 2, 3, 4, 5].map(k => `<option ${k === bots ? "selected" : ""}>${k}</option>`).join("")}</select></label>`}
        </div>
        <div class="names" style="max-width:640px;margin:10px auto">${names}</div>
        <button class="big" data-act="start">▶ ENTRAR A LA SALA</button>
        
      </section>`);
  }

  function startRoom() {
    const mode = document.querySelector('input[name="mode"]:checked').value;
    if (mode === "online") return window.CrossverseOnline.enter();
    const typed = [...document.querySelectorAll("[data-name]")].map(i => i.value.trim());
    S.players = typed.map((nm, i) => ({ id: "p" + i, name: nm || `Jugador ${i + 1}`, bot: false }));
    if (mode === "solo") {
      const b = +document.getElementById("bots").value;
      for (let i = 0; i < b; i++) S.players.push({ id: "b" + i, name: `BOT-${i + 1}`, bot: true });
    }
    S.scenario = null; S.duels = []; S.votes = {}; S.final = null; S.turn = 0;
    scenarioScreen();
  }

  /* ───────────── 2. SORTEO DE ESCENARIO (F0) ───────────── */
  function scenarioScreen() {
    if (!S.scenario) {
      render(`<section class="panel hero"><h2>Fase 00 · Sorteo previo</h2>
        <p>Antes de armar las 10 casillas, la sala sortea una arena abierta y la hora del día. Nunca pasillos ni encierros.</p>
        <button class="big alt" data-act="roll">🎲 SORTEAR ESCENARIO</button></section>`);
      return;
    }
    hud();
    render(`<section class="panel hero"><h2>Escenario fijado</h2>
      <h1 style="font-size:26px">${esc(S.scenario.arenaLabel)}</h1>
      <p>${S.scenario.timeLabel === "Día" ? "☀ Franja: DÍA — visibilidad alta, demonios expuestos al sol." : "☾ Franja: NOCHE — sigilo y brillos, demonios en su franja natural."}</p>
      <button class="big" data-act="beginDraft">ARMAR FICHAS →</button></section>`);
  }

  /* ───────────── 3. DRAFT ───────────── */
  function beginDraft() {
    S.rd = new E.RoomDraft(DB, S.players.map(p => p.id), Date.now());
    S.players.filter(p => p.bot).forEach(botDraft);
    S.turn = S.players.findIndex(p => !p.bot);
    coverScreen();
  }
  function botDraft(p) {
    const rd = S.rd; let hand = rd.draw(p.id), guard = 60;
    while (Object.keys(rd.players[p.id].sheet).length < SLOTS.length && guard--) {
      const empty = SLOTS.map(s => s.key).filter(k => !rd.players[p.id].sheet[k]);
      let best = null;
      hand.forEach(id => empty.forEach(k => { const f = E.slotFit(byId[id], k) + Math.random() * 0.4; if (!best || f > best.f) best = { id, k, f }; }));
      const r = rd.lock(p.id, best.id, best.k);
      hand = r.hand || rd.draw(p.id);
    }
  }
  function nextHuman() {
    const i = S.players.findIndex((p, k) => k > S.turn && !p.bot);
    if (i === -1) return revealScreen();
    S.turn = i; coverScreen();
  }
  function coverScreen() {
    const p = S.players[S.turn];
    render(`<section class="panel cover"><h2>Turno de ${esc(p.name)}</h2>
      <p class="note">Pasa el dispositivo. Nadie más debe ver tu ficha ni tus cartas.</p>
      <button class="big" data-act="ready">LISTO — VER MIS CARTAS</button></section>`);
  }
  function draftScreen() {
    const p = S.players[S.turn], pl = S.rd.players[p.id], filled = Object.keys(pl.sheet).length;
    if (!pl.hand.length && filled < SLOTS.length) S.rd.draw(p.id);
    const sel = S.sel, fresh = S.fresh; S.fresh = false;
    const hand = pl.hand.map((id, i) => { const c = byId[id];
      return pcard(c, sel === id, `data-act="card" data-id="${id}"`); }).join("");
    const board = SLOTS.map(s => { const cid = pl.sheet[s.key];
      if (cid) { const c = byId[cid]; return `<div class="slot filled"><div class="lb">${s.label}</div>${img(c)}<div>${esc(cleanName(c))}</div></div>`; }
      return `<div class="slot empty ${sel ? "ready" : ""}" ${sel ? `data-act="place" data-slot="${s.key}"` : ""}><div class="lb">${s.label}</div><div class="note">${sel ? "colocar aquí" : "vacía"}</div></div>`; }).join("");
    render(`
      <section class="panel"><h2>${esc(p.name)} · casilla ${filled + 1}/10</h2>
        <div class="row"><span class="note">Elige una carta y luego una casilla vacía. Quien queda bloqueado no puede cambiarse.</span>
          <button class="alt" data-act="reroll" ${pl.rerollUsed ? "disabled" : ""} style="margin-left:auto">↻ Reroll ${pl.rerollUsed ? "(usado)" : "(1)"}</button></div>
        <div class="hand ${fresh ? "deal" : ""}">${hand}</div>
        ${S.msg ? `<p class="note">${esc(S.msg)}</p>` : ""}</section>
      <section class="panel"><h2>Tu ficha</h2><div class="board">${board}</div></section>`);
    S.msg = "";
  }
  function place(slot) {
    const p = S.players[S.turn], r = S.rd.lock(p.id, S.sel, slot); S.sel = null; S.fresh = true;
    if (!r.ok && r.reason === "taken") { /* exclusividad silenciosa: solo cambia la mano */ }
    if (r.ok && r.done) return nextHuman();
    draftScreen();
  }

  /* ───────────── 4. REVELADO + VEREDICTO ───────────── */
  function revealScreen() {
    S.sheets = Object.fromEntries(S.players.map(p => [p.id, S.rd.sheetFor(p.id)]));
    S.duels = [];
    for (let i = 0; i < S.players.length; i++) for (let j = i + 1; j < S.players.length; j++)
      S.duels.push({ i, j, key: i + "-" + j, res: E.duel(S.sheets[S.players[i].id], S.sheets[S.players[j].id], S.scenario) });
    S.final = null; S.votes = {};
    drawReveal();
  }
  const sheetTable = (p) => {
    const sh = S.sheets[p.id];
    return `<div class="panel"><h2>${esc(p.name)}</h2><table><tr><th>Casilla</th><th>Personaje</th><th>Códice</th></tr>${
      SLOTS.map(s => { const c = sh.chars[s.key]; return c ? `<tr><td>${s.label}</td><td>${esc(cleanName(c))}<br><span class="note">${esc(c.universe)}</span></td><td class="req"><b style="color:var(--text);font-weight:normal">${esc(c.good)}</b><br>${esc(c.req)}</td></tr>` : ""; }).join("")}</table></div>`;
  };
  const evHtml = (evs, who) => evs.length ? `<h3>${esc(who)}</h3>` + [...evs].sort((a, b) => a.phase.localeCompare(b.phase))
    .map(e => `<div class="ev ${e.kind === "1MORE" ? "\\31MORE" : e.kind}"><b>${e.phase} · ${e.kind === "1MORE" ? "ELEMENTAL" : e.kind}</b>${esc(e.text)}</div>`).join("") : `<h3>${esc(who)}</h3><div class="note">Sin eventos.</div>`;

  function duelHtml(d) {
    const A = S.players[d.i], B = S.players[d.j], r = d.res, pctA = Math.round(r.refereeShareA * 100);
    const fin = S.final?.duels.find(x => x.a === A.id && x.b === B.id);
    const humans = S.players.filter(p => !p.bot), v = S.votes[d.key] || {};
    const votesHtml = fin ? "" : `<h3>Votación de jugadores (40%)</h3>` + humans.map(h => {
      const cur = v[h.id]; return `<div class="row">${esc(h.name)}: <button class="${cur === "A" ? "" : "alt"}" data-act="vote" data-k="${d.key}" data-v="${h.id}" data-s="A">${esc(A.name)}</button><button class="${cur === "B" ? "" : "alt"}" data-act="vote" data-k="${d.key}" data-v="${h.id}" data-s="B">${esc(B.name)}</button></div>`; }).join("");
    const fHtml = fin ? `<h3>Veredicto final</h3><div class="bar"><i style="width:${Math.round(fin.final.finalShareA * 100)}%"></i></div>
      <div class="note">Árbitro ${Math.round(fin.final.referee * 100)}% (peso 60) · Votos ${Math.round(fin.final.votes * 100)}% (peso 40)</div>
      <p class="winner">🏆 ${esc(fin.winnerId === A.id ? A.name : B.name)}</p>` : "";
    return `<div class="duel"><div class="vs"><span class="a">${esc(A.name)}</span><span class="note">árbitro ${pctA}% — ${100 - pctA}%</span><span class="b">${esc(B.name)}</span></div>
      <div class="bar"><i style="width:${pctA}%"></i></div>
      <div class="twocol"><div>${evHtml(r.eventsA, A.name)}</div><div>${evHtml(r.eventsB, B.name)}</div></div>${votesHtml}${fHtml}</div>`;
  }
  function drawReveal() {
    hud();
    const stand = S.final ? `<div class="panel"><h2>Clasificación</h2><table class="stand"><tr><th>#</th><th>Jugador</th><th>Victorias</th><th>Puntos</th></tr>${
      S.final.standings.map((s, i) => `<tr><td>${i + 1}</td><td>${esc(s.name)}</td><td>${s.wins}</td><td>${s.pts}</td></tr>`).join("")}</table>
      <div class="row"><button class="big" data-act="again">↺ NUEVA PARTIDA</button></div></div>` : "";
    render(`${stand}
      <section class="panel"><h2>Revelado · ${esc(S.scenario.arenaLabel)} · ${S.scenario.timeLabel}</h2>
        <div class="sheetgrid">${S.players.map(sheetTable).join("")}</div></section>
      <section class="panel"><h2>Duelos (Árbitro Contextual F0→F5)</h2>${S.duels.map(duelHtml).join("")}
        ${S.final ? "" : `<button class="big" data-act="close">CERRAR VOTACIÓN Y VER RESULTADO</button>`}</section>`);
  }
  function closeVotes() {
    const players = S.players.map(p => ({ id: p.id, name: p.name, sheet: S.sheets[p.id] }));
    S.final = E.runTournament(players, S.scenario, (i, j) => {
      const v = S.votes[i + "-" + j] || {}, vals = Object.values(v);
      return { a: vals.filter(x => x === "A").length, b: vals.filter(x => x === "B").length };
    });
    drawReveal();
  }

  /* ───────────── eventos (delegación) ───────────── */
  const H = {
    start: startRoom,
    roll: () => { S.scenario = E.rollScenario(); scenarioScreen(); },
    beginDraft,
    ready: () => { S.sel = null; S.fresh = true; draftScreen(); },
    card: d => { S.sel = S.sel === +d.id ? null : +d.id; draftScreen(); },
    place: d => S.sel && place(d.slot),
    reroll: () => { const p = S.players[S.turn]; S.rd.reroll(p.id); S.sel = null; S.fresh = true; draftScreen(); },
    vote: d => { (S.votes[d.k] = S.votes[d.k] || {})[d.v] = d.s; drawReveal(); },
    close: closeVotes,
    again: () => lobby()
  };
  $app.addEventListener("click", e => { const t = e.target.closest("[data-act]"); if (t && H[t.dataset.act]) H[t.dataset.act](t.dataset); });
  $app.addEventListener("change", e => {
    const t = e.target; if (!t.dataset.chg) return;
    const mode = document.querySelector('input[name="mode"]:checked').value, n = +(document.getElementById("n")?.value || 2);
    lobby(mode, n, +(document.getElementById("bots")?.value || 1));
  });

  /** Carta de la ruleta (estilo Persona): solo retrato, universo y nombre — cero pistas de stats/etiquetas. */
  const pcard = (c, sel, attrs) => `<div class="card pcard ${sel ? "sel" : ""}" ${attrs}><div class="pc-in">${img(c)}<span class="pc-tab">${esc(c.universe)}</span><div class="pc-band"><span class="pc-name">${esc(cleanName(c))}</span></div></div></div>`;
  window.CrossverseUI = { render, hud, esc, img, pcard, cleanName, evHtml, byId, lobby: () => lobby(), $app };
  lobby();
})();
