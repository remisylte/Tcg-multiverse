/* Crossverse.lab // room.js — Bloque 3: capa de datos Firebase (Realtime Database + Auth anónima).
 * No toca la UI. Expone window.CrossverseRoom. Estructura en rooms/{code}:
 *   meta{host,status,order[],createdAt} · players/{uid}{name,n,rr} · scenario · locked/{cardId}=uid (no legible)
 *   sheets/{uid}/{slot}=cardId (solo el dueño hasta 'reveal') · votes/{i-j}/{uid}='A'|'B'
 */
(function () {
  "use strict";
  const cfg = window.FIREBASE_CONFIG;
  const configured = !!(cfg && cfg.apiKey && !/REEMPLAZA/.test(cfg.apiKey + cfg.databaseURL) && window.firebase);
  let db = null, auth = null, uid = null, code = null, offs = [], sheetOffs = [];
  const MAX = 6, ALPHA = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // sin 0/O/1/I/L

  const ref = p => db.ref(`rooms/${code}${p ? "/" + p : ""}`);
  const genCode = () => Array.from({ length: 5 }, () => ALPHA[Math.floor(Math.random() * ALPHA.length)]).join("");
  const val = async p => (await ref(p).get()).val();
  const wrap = (r, ev, cb, list = offs) => { const h = r.on(ev, s => cb(s.val()), () => {}); list.push(() => r.off(ev, h)); };   // el 3.er arg ignora "permission denied" al cambiar de estado

  async function init() {
    if (!configured) throw new Error("NO_CONFIG");
    if (!db) { firebase.initializeApp(cfg); auth = firebase.auth(); db = firebase.database(); }
    if (!auth.currentUser) await auth.signInAnonymously();
    uid = auth.currentUser.uid; return uid;
  }

  async function create(name) {
    await init();
    for (let t = 0; t < 8; t++) {
      code = genCode();
      try {
        await ref("meta").set({ host: uid, status: "lobby", createdAt: firebase.database.ServerValue.TIMESTAMP });
        await ref("players/" + uid).set({ name, n: 0, rr: false, on: true });
        return code;
      } catch (e) { if (e.code !== "PERMISSION_DENIED") throw e; /* código ocupado → reintenta */ }
    }
    throw new Error("No se pudo crear la sala, intenta de nuevo.");
  }

  /** Devuelve {state:'none'|'member'|'joinable'|'started'|'full'} para decidir qué pantalla mostrar. */
  async function probe(c) {
    await init(); code = String(c).toUpperCase().trim();
    const meta = await val("meta"); if (!meta) return { state: "none" };
    if (await val("players/" + uid)) return { state: "member", meta };
    if (meta.status !== "lobby") return { state: "started", meta };
    const ps = (await val("players")) || {};
    return Object.keys(ps).length >= MAX ? { state: "full", meta } : { state: "joinable", meta };
  }
  async function join(name) { await ref("players/" + uid).set({ name, n: 0, rr: false, on: true }); }
  /** Presencia: marca "conectado" y, si se cae la conexión, "desconectado" (para la revancha y la espera del anfitrión). */
  function presence() { const r = ref("players/" + uid + "/on"); r.set(true); r.onDisconnect().set(false); }

  function watch(h) { // h: {meta,players,scenario,votes,mySheet}
    wrap(ref("meta"), "value", h.meta); wrap(ref("players"), "value", h.players);
    wrap(ref("scenario"), "value", h.scenario); wrap(ref("votes"), "value", h.votes);
    wrap(ref("sheets/" + uid), "value", h.mySheet);
  }
  function watchSheets(uids, cb) { uids.forEach(u => wrap(ref("sheets/" + u), "value", v => cb(u, v || {}), sheetOffs)); }
  function unwatchSheets() { sheetOffs.forEach(f => f()); sheetOffs = []; }
  function unwatch() { offs.forEach(f => f()); offs = []; unwatchSheets(); }

  /* ── host ── */
  async function hostStart(order, scenario) { // en orden: cada escritura se valida por separado en las reglas
    await ref("meta/order").set(order); await ref("scenario").set(scenario); await ref("meta/status").set("scenario");
  }
  const setStatus = s => ref("meta/status").set(s);
  /** Revancha en la misma sala (solo anfitrión): vacía fichas, bloqueos, votos y rerolls, sortea escenario nuevo y reabre el draft. */
  async function rematch(order, scenario, round) {
    await ref("meta/status").set("resetting");                                        // los clientes limpian su estado local
    await Promise.all(["locked", "sheets", "votes"].map(p => ref(p).remove()));       // bloqueos de cartas, fichas, votos
    for (const u of order) { await ref("players/" + u + "/r").set(round); await ref("players/" + u + "/n").set(0); await ref("players/" + u + "/rr").set(false); }   // progreso y rerolls
    await ref("meta/order").set(order); await ref("scenario").set(scenario); await ref("meta/round").set(round);        // jugadores conectados + Fase 00 nueva
    await ref("meta/status").set("draft");                                            // todos vuelven al inicio del draft, misma URL
  }
  /* ── jugador ── */
  async function lockCard(id) { // exclusividad silenciosa: set() falla con PERMISSION_DENIED si otro ya la tomó
    try { await ref("locked/" + id).set(uid); return true; }
    catch (e) { if (e.code === "PERMISSION_DENIED" || /permission/i.test(e.message)) return false; throw e; }
  }
  const setSlot = (slot, id) => ref("sheets/" + uid + "/" + slot).set(id);
  const setProgress = async (n, round) => { await ref("players/" + uid + "/r").set(round || 0); await ref("players/" + uid + "/n").set(n); };   // n va marcado con la ronda a la que pertenece
  const useReroll = () => ref("players/" + uid + "/rr").set(true);
  const vote = (key, side) => ref(`votes/${key}/${uid}`).set(side);
  const leave = () => { unwatch(); code = null; };

  window.CrossverseRoom = { configured, init, create, probe, join, presence, watch, watchSheets, unwatchSheets, unwatch, rematch, hostStart, setStatus, lockCard, setSlot, setProgress, useReroll, vote, leave,
    get uid() { return uid; }, get code() { return code; }, MAX };
})();
