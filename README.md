# Crossverse.lab

**Draft Táctico Multiversal · 23 Universos · 466 Cartas.** Laboratorio táctico competitivo: arma una ficha de 10 casillas eligiendo a ciegas entre 3 cartas y deja que el árbitro contextual (60 %) y el voto de los jugadores (40 %) resuelvan los duelos. Sitio estático (HTML/JS) listo para GitHub Pages.

## Modos
- **Local** (2–6 en un dispositivo) y **Modo prueba** (tú + bots): funcionan sin configurar nada.
- **Online por enlace** (2–6 en dispositivos distintos): requiere Firebase.

## Publicar en GitHub Pages
1. Sube el contenido de esta carpeta a un repositorio (la raíz debe contener `index.html`).
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
3. Tu juego queda en `https://USUARIO.github.io/REPO/`.

## Activar el modo online (Firebase)
1. [Consola de Firebase](https://console.firebase.google.com) → nuevo proyecto → app web → copia `firebaseConfig` en `firebase-config.js`.
2. Build → Realtime Database → Crear base de datos → pestaña **Reglas** → pega `database.rules.json` → Publicar.
3. Build → Authentication → Sign-in method → habilita **Anónimo**.
4. Authentication → Settings → **Authorized domains** → añade `USUARIO.github.io`.
5. (Recomendado) Google Cloud → Credenciales → restringe la API key a tu dominio de GitHub Pages.

> El `firebaseConfig` es público por diseño; la seguridad la dan las reglas. No subas claves privadas ni cuentas de servicio.

## Fondos animados
Coloca tus imágenes en `assets/backgrounds/` como `bg_01.webp`, `bg_02.webp`, `bg_03.webp`… (numeración correlativa, sin saltos; máx. 40). Rotan cada 60 s con crossfade, desaturadas y con viñeta. Sin imágenes, el fondo es liso.

## Salas persistentes
Al terminar una partida online, el anfitrión puede pulsar **Nueva partida (misma sala)**: se reinician fichas, bloqueos, votos y rerolls, se sortea arena y hora nuevas y todos los conectados vuelven al draft sin cambiar de URL. **Tras actualizar el proyecto, vuelve a publicar `database.rules.json`** (las reglas nuevas permiten esa revancha).

## Herramientas
`tools/merge_v2.py` (fusionar Códice), `tools/infer_tags.py` (etiquetas inferidas), `tools/test_engine.js` (pruebas del motor: `node tools/test_engine.js`), `tools/build_portraits.html` (genera `portraits_map.js` con todos los retratos fijos: ábrelo con internet, pulsa Empezar y descarga el archivo).
