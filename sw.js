// Jarvis : garde la page et la bibliothèque dans l'iPad pour ouvrir hors connexion (les cerveaux sont gardés par la bibliothèque elle-même).
const CACHE = "jarvis-v10";
const FICHIERS = ["./", "./index.html", "./webllm.js", "./manifest.json", "./icone.png", "./jeux/puissance4.html", "./jeux/morpion.html", "./jeux/snake.html", "./jeux/memory.html", "./jeux/devine.html", "./jeux/pfc.html", "./jeux/pendu.html", "./jeux/2048.html"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;           // les téléchargements des cerveaux ne passent pas par ici
  e.respondWith(fetch(r).then((rep) => { if (rep.ok) { const copie = rep.clone(); caches.open(CACHE).then((c) => c.put(r, copie)); } return rep; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then((m) => m || caches.match("./index.html"))));
});
