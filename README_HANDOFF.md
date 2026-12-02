# Crossverse.lab — estado del proyecto (handoff)

## Cómo probar ahora mismo
Abre `index.html` en el navegador (doble clic, no necesita servidor). Elige "Modo prueba (tú + bots)" o "Local" (2–6 en un dispositivo).
Los retratos se piden a Fandom en vivo: sin internet o con subdominio erróneo verás avatares con iniciales (comportamiento esperado).

## Hecho
- Bloque 1: `data/characters.js|json` (466 cartas / 23 universos tras `tools/merge_v2.py`), `engine.js` (F0→F5, 60% árbitro + 40% votos, torneo 2–6,
  `RoomDraft` con exclusividad silenciosa y +1 reroll), `portraits.js`, `tools/` (parser, build, test_engine.js).
- Bloque 2: `index.html`, `style.css`, `app.js`: lobby sin filtro de universos, sorteo de arena y hora, draft con pase de
  dispositivo, ficha de 10 casillas, revelado con texto del Códice, eventos por fase, votación por jugador y clasificación.
  Probado con Chromium (modo solo con 2 bots y modo local de 3 jugadores, sin errores de consola).

- Bloque 3 (código listo, FALTA conectar a tu proyecto Firebase): `firebase-config.js` (pega tu config), `room.js` (capa de datos),
  `online.js` (lobby por enlace, sorteo único, draft, revelado, votos, resultado), `database.rules.json` (reglas de seguridad).
  Exclusividad silenciosa = regla de escritura única en `locked/{carta}` (no legible). Fichas ocultas hasta `reveal`. Host = quien crea la sala.
  Probado con un Firebase SIMULADO (3 jugadores, colisión de carta, votos, resultado idéntico). NO probado contra Firebase real.

## Para activar el Bloque 3 (pasos tuyos)
1. Consola Firebase → proyecto nuevo → app web → copia `firebaseConfig` en `firebase-config.js`.
2. Build → Realtime Database → Crear base de datos → pestaña Reglas → pega `database.rules.json` → Publicar.
3. Build → Authentication → Sign-in method → habilita **Anónimo**.
4. Authentication → Settings → Authorized domains → añade tu dominio de GitHub Pages (`usuario.github.io`).
5. Prueba con 2–3 pestañas/dispositivos: crear sala, copiar enlace, entrar, iniciar.

## Hecho en la pasada previa a GitHub
- Las 35 cartas sin etiquetas ahora tienen etiquetas INFERIDAS (`tagsInferred:true`, tabla editable en `tools/infer_tags.py`); 8 quedan sin tags por criterio.
- Motor: SPEED_TIER en F4 (+1 = iniciativa, +2 = Blitz), telepatía vs Subaru (en ficha y del rival), ARENA_SNOW, Majo Taisen.
- UI: animación de reparto de cartas, ajustes móviles, `tools/check_portraits.html`, `README.md`, `.nojekyll`, tests v3 en `tools/test_engine.js`.

## Hecho (rebranding + 5 cambios)
- Rebranding a Crossverse.lab en todo el proyecto (sin referencias personales; globals `Crossverse*`, claves `crossverse_*`).
- Fondos: `background.js` + `assets/backgrounds/` (dos capas, crossfade 60 s, saturate 35 % / brightness .45 / blur 2px + viñeta #0D1117).
- Cartas estilo Persona solo en la ruleta (`pcard` en app.js, `.pc-*` en style.css); tablero y revelado intactos.
- Revancha: `rematch()` en room.js + botón del anfitrión en online.js; presencia (`players/*/on`) y progreso marcado por ronda (`players/*/r`, `meta/round`). Reglas nuevas en database.rules.json.
- Motor: Slot-Gating (`abilitySlot`, `actSlots`, `actHas` en engine.js): técnicas, magias, elementos y sus costes solo se activan en Habilidades (o Arma/Objeto si la carta tiene stat WPN). Rasgos pasivos (cuerpo, psicología, estética, tier de velocidad) siguen aplicando en cualquier casilla.

## Pendiente
1. Conectar Firebase real (README.md) y probar con 2–3 dispositivos; ajustar reglas si la consola marca algo.
2. Retratos: ahora AniList (rostros) → Fandom → iniciales, recorte superior. Para fijarlos todos: abrir `tools/build_portraits.html` con internet, descargar `portraits_map.js` y reemplazar el de la raíz. Los que salgan sin imagen se pueden fijar a mano en `PORTRAIT_OVERRIDES` (portraits.js).
3. Motor: reglas por nombre (`L`, `WEAK`) → migrar a tags cuando `dims` esté auditado; `legacyTags` sin auditar.
4. Online: si el anfitrión se desconecta la partida se detiene (hay botón "Revelar ya"); salas viejas no se borran.
