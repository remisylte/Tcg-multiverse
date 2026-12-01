# SYLTR_OS

Juego de armado de fichas de 10 casillas con 466 personajes de 23 universos. Sitio estático (HTML/JS) listo para GitHub Pages.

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

## Herramientas
`tools/merge_v2.py` (fusionar Códice), `tools/infer_tags.py` (etiquetas inferidas), `tools/test_engine.js` (pruebas del motor: `node tools/test_engine.js`), `tools/build_portraits.html` (genera `portraits_map.js` con todos los retratos fijos: ábrelo con internet, pulsa Empezar y descarga el archivo).
