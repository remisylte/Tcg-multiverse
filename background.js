/* Crossverse.lab // background.js — fondos rotativos con crossfade (dos capas) desde ./assets/backgrounds/bg_NN.webp */
(function () {
  "use strict";
  const DIR = "./assets/backgrounds/", EXT = "webp", MAX = 40, MS = window.BG_INTERVAL_MS || 60000;
  const layers = [...document.querySelectorAll("#bg .bg-layer")];
  if (layers.length < 2) return;
  const probe = n => new Promise(res => {
    const im = new Image(); im.onload = () => res(im.src); im.onerror = () => res(null);
    im.src = DIR + "bg_" + String(n).padStart(2, "0") + "." + EXT;
  });
  (async () => {
    const urls = [];
    for (let n = 1; n <= MAX; n++) { const u = await probe(n); if (!u) break; urls.push(u); }   // se detiene en la primera que falte
    if (!urls.length) return;                                                                   // sin imágenes: fondo liso
    let i = Math.floor(Math.random() * urls.length), top = 1;
    const show = () => {
      const next = layers[top ^ 1], prev = layers[top];
      next.style.backgroundImage = `url("${urls[i]}")`;
      next.classList.add("on"); prev.classList.remove("on"); top ^= 1;                          // crossfade por opacity
    };
    show();
    if (urls.length > 1) setInterval(() => { i = (i + 1) % urls.length; show(); }, MS);
  })();
})();
