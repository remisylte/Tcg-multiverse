// SYLTR_OS // Retratos automáticos vía API de Fandom (CORS habilitado con origin=*)
// ⚠ Los subdominios de WIKI_BY_UNIVERSE son estimados y NO están verificados: confírmalos con tools/check_portraits.html
const WIKI_BY_UNIVERSE = {
  "My Hero Academia": "myheroacademia", "Jujutsu Kaisen": "jujutsu-kaisen", "Chainsaw Man": "chainsaw-man",
  "Honkai: Star Rail": "honkai-star-rail", "Zenless Zone Zero": "zenless-zone-zero", "Overwatch": "overwatch",
  "Persona 3 & 5": "megamitensei", "Date A Live": "date-a-live", "KonoSuba": "konosuba", "Oshi no Ko": "oshi-no-ko",
  "Re:Zero": "rezero", "Mushoku Tensei": "mushokutensei", "Arknights": "arknights", "Wuthering Waves": "wutheringwaves",
  "Blue Archive": "bluearchive", "Blue Lock": "blue-lock", "Black Clover": "blackclover", "One Piece": "onepiece",
  "Roshidere": null, "Majo Taisen": null, "Shuumatsu no Valkyrie": "recordofragnarok", "Rekkyou Sensen": null, "Kimetsu no Yaiba": "kimetsu-no-yaiba"
};
const PORTRAIT_CACHE_KEY = "syltr_portraits_v1";
const _mem = (() => { try { return JSON.parse(localStorage.getItem(PORTRAIT_CACHE_KEY) || "{}"); } catch { return {}; } })();
const _save = () => { try { localStorage.setItem(PORTRAIT_CACHE_KEY, JSON.stringify(_mem)); } catch {} };

function fallbackAvatar(name, universe) {
  const ini = name.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><rect width='100%' height='100%' fill='#0D1117'/><rect x='6' y='6' width='288' height='288' fill='none' stroke='#A370F7' stroke-width='2'/><text x='50%' y='54%' fill='#00FFFF' font-family='monospace' font-size='96' text-anchor='middle'>${ini}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

async function resolvePortrait(char) {
  if (char.portrait?.url) return char.portrait.url;
  if (_mem[char.id]) return _mem[char.id];
  const wiki = WIKI_BY_UNIVERSE[char.universe];
  if (wiki) {
    try {
      const api = `https://${wiki}.fandom.com/api.php?action=query&titles=${encodeURIComponent(char.portrait.wikiTitle)}&prop=pageimages&format=json&pithumbsize=400&redirects=1&origin=*`;
      const data = await (await fetch(api)).json();
      const page = Object.values(data.query.pages)[0];
      if (page?.thumbnail?.source) { _mem[char.id] = page.thumbnail.source; _save(); return _mem[char.id]; }
    } catch (e) { /* cae al avatar */ }
  }
  return fallbackAvatar(char.name, char.universe);
}
