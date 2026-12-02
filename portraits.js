// Crossverse.lab // Retratos automáticos. Orden: PORTRAIT_MAP (fijo) → caché local → AniList (rostros) → Fandom → iniciales.
// Para fijar TODAS las imágenes de una vez: abre tools/build_portraits.html con internet y descarga portraits_map.js.
const PORTRAIT_OVERRIDES = {};   // opcional: { idCarta: "https://..." } para corregir una imagen a mano
const WIKI_BY_UNIVERSE = {
  "My Hero Academia": "myheroacademia", "Jujutsu Kaisen": "jujutsu-kaisen", "Chainsaw Man": "chainsaw-man",
  "Honkai: Star Rail": "honkai-star-rail", "Zenless Zone Zero": "zenless-zone-zero", "Overwatch": "overwatch",
  "Persona 3 & 5": "megamitensei", "Date A Live": "date-a-live", "KonoSuba": "konosuba", "Oshi no Ko": "oshi-no-ko",
  "Re:Zero": "rezero", "Mushoku Tensei": "mushokutensei", "Arknights": "arknights", "Wuthering Waves": "wutheringwaves",
  "Blue Archive": "bluearchive", "Blue Lock": "blue-lock", "Black Clover": "blackclover", "One Piece": "onepiece",
  "Roshidere": null, "Majo Taisen": null, "Shuumatsu no Valkyrie": "recordofragnarok", "Rekkyou Sensen": null, "Kimetsu no Yaiba": "kimetsu-no-yaiba"
};
// AniList: se acepta el personaje solo si aparece en una obra de este universo (evita retratos equivocados).
const ANILIST_MATCH = {
  "My Hero Academia": /boku no hero|my hero/i, "Jujutsu Kaisen": /jujutsu/i, "Chainsaw Man": /chainsaw/i,
  "Persona 3 & 5": /persona/i, "Date A Live": /date a live/i, "KonoSuba": /konosuba|kono subarashii/i, "Oshi no Ko": /oshi no ko/i,
  "Re:Zero": /re:?\s?zero/i, "Mushoku Tensei": /mushoku/i, "Arknights": /arknights/i, "Blue Archive": /blue archive/i,
  "Blue Lock": /blue lock/i, "Black Clover": /black clover/i, "One Piece": /one piece/i,
  "Roshidere": /alya|roshidere|russia-go/i, "Shuumatsu no Valkyrie": /ragnarok|shuumatsu/i,
  "Rekkyou Sensen": /rekkyou|rekkyo/i, "Kimetsu no Yaiba": /kimetsu|demon slayer/i, "Majo Taisen": /majo taisen|greedy witches/i
};
const NAME_ALIAS = { // nombres del Códice en español → como se escriben en las wikis
  "Demonio Pistola": "Gun Devil", "Demonio de la Oscuridad": "Darkness Devil", "Demonio de la Caída": "Falling Devil",
  "Demonio Eternidad": "Eternity Devil", "Demonio Zorro": "Fox Devil", "Demonio del Futuro": "Future Devil",
  "Trazacaminos": "Trailblazer", "Siete de Marzo": "March 7th", "Barbanegra": "Marshall D. Teach", "Barbablanca": "Edward Newgate",
  "Poseidón": "Poseidon", "Buda": "Buddha", "Jack el Destripador": "Jack the Ripper", "Catalina la Grande": "Catherine the Great",
  "Master Tengen": "Tengen", "Lady Nagant": "Nagant", "Hitogami": "Hitogami"
};
const PORTRAIT_CACHE_KEY = "crossverse_portraits_v2";
const _mem = (() => { try { return JSON.parse(localStorage.getItem(PORTRAIT_CACHE_KEY) || "{}"); } catch { return {}; } })();
const _save = () => { try { localStorage.setItem(PORTRAIT_CACHE_KEY, JSON.stringify(_mem)); } catch {} };
const _inflight = {}, _failed = new Set();

function fallbackAvatar(name, universe) {
  const ini = name.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><rect width='100%' height='100%' fill='#0D1117'/><rect x='6' y='6' width='288' height='288' fill='none' stroke='#A370F7' stroke-width='2'/><text x='50%' y='54%' fill='#00FFFF' font-family='monospace' font-size='96' text-anchor='middle'>${ini}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}
/** URL ya conocida (sin red), o null. Sirve para pintar al instante sin parpadeo. */
function cachedPortrait(c) {
  return PORTRAIT_OVERRIDES[c.id] || (window.PORTRAIT_MAP && window.PORTRAIT_MAP[c.id]) || c.portrait?.url || _mem[c.id] || null;
}
function searchName(c) {
  let n = (c.portrait?.wikiTitle || c.name).split(" / ")[0].replace(/\(.*?\)/g, "").replace(/\s*&.*$/, "").trim();
  return NAME_ALIAS[n] || n;
}
// limitador: AniList permite ~90 peticiones/min
const _lim = gap => { let t = Promise.resolve(); return fn => { const p = t.then(fn); t = p.then(() => new Promise(r => setTimeout(r, gap)), () => new Promise(r => setTimeout(r, gap))); return p; }; };
const _anilist = _lim(750), _fandom = _lim(150);

async function fromAniList(c) {
  const re = ANILIST_MATCH[c.universe]; if (!re) return null;
  const query = `query($s:String){Page(perPage:10){characters(search:$s){name{full} image{large} media(perPage:8){nodes{title{romaji english native}}}}}}`;
  const run = async () => {
    const r = await fetch("https://graphql.anilist.co", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ query, variables: { s: searchName(c) } }) });
    if (r.status === 429) { await new Promise(x => setTimeout(x, (+r.headers.get("Retry-After") || 30) * 1000)); throw new Error("429"); }
    return r.json();
  };
  let data; try { data = await _anilist(run); } catch (e) { try { data = await _anilist(run); } catch { return null; } }
  const list = data?.data?.Page?.characters || [];
  const hit = list.find(ch => ch.image?.large && !/default|nopic/i.test(ch.image.large) && (ch.media?.nodes || []).some(m => re.test(Object.values(m.title || {}).join(" "))));
  return hit ? hit.image.large : null;
}
async function fromFandom(c) {
  const wiki = WIKI_BY_UNIVERSE[c.universe]; if (!wiki) return null;
  const base = `https://${wiki}.fandom.com/api.php?action=query&prop=pageimages&format=json&pithumbsize=500&origin=*`;
  const get = async u => { try { const d = await _fandom(async () => (await fetch(u)).json()); const p = Object.values(d.query?.pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0)).find(x => x.thumbnail?.source); return p ? p.thumbnail.source : null; } catch { return null; } };
  const n = searchName(c);
  return (await get(`${base}&titles=${encodeURIComponent(n)}&redirects=1`)) || (await get(`${base}&generator=search&gsrsearch=${encodeURIComponent(n)}&gsrlimit=3`));
}
async function resolvePortrait(c) {
  const known = cachedPortrait(c); if (known) return known;
  if (_failed.has(c.id)) return fallbackAvatar(c.name, c.universe);
  if (!_inflight[c.id]) _inflight[c.id] = (async () => {
    let u = null;
    try { u = await fromAniList(c); } catch {}
    if (!u) { try { u = await fromFandom(c); } catch {} }
    if (u) { _mem[c.id] = u; _save(); } else _failed.add(c.id);
    delete _inflight[c.id]; return u;
  })();
  return (await _inflight[c.id]) || fallbackAvatar(c.name, c.universe);
}
