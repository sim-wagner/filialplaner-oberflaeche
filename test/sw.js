/* Filialplaner im Browser: macht die Seite ohne Netz startbar.

   · Die Seite selbst kommt immer frisch aus dem Netz — nur ohne Netz aus dem Lager. So ist eine
     freigegebene Fassung beim nächsten Laden da.
   · Bibliotheken, Schriften und Symbole ändern sich fast nie: erst das Lager, dann das Netz.
   · Alles andere (fassung.json, andere Ordner, andere Seiten) geht unberührt durch.
   Die Liste FEST schreibt der Kanal beim Veröffentlichen (kanal-hilfe.sh, web_kopieren). */
const FEST = ["exceljs.min.js", "fonts.css", "highs-wasm.js", "highs.js", "icon-180.png", "icon-192.png", "icon-512.png", "jbm-400-latin.woff2", "jbm-400-latinext.woff2", "jbm-500-latin.woff2", "jbm-500-latinext.woff2", "jbm-700-latin.woff2", "jbm-700-latinext.woff2", "jspdf.plugin.autotable.min.js", "jspdf.umd.min.js", "manifest.webmanifest", "pjs-400-latin.woff2", "pjs-400-latinext.woff2", "pjs-500-latin.woff2", "pjs-500-latinext.woff2", "pjs-600-latin.woff2", "pjs-600-latinext.woff2", "pjs-700-latin.woff2", "pjs-700-latinext.woff2", "pjs-800-latin.woff2", "pjs-800-latinext.woff2"];
const SEITE = "filialplaner.html";
const ORDNER = new URL("./", self.location.href).pathname;                 // der Ordner, in dem dieser Helfer liegt
// Ändert sich eine Bibliothek oder Schrift: die Ziffer am Ende erhöhen (eine Stelle) — dann wird neu geholt
const LAGER = "filialplaner" + ORDNER.replace(/[^a-z0-9]+/gi, "-") + "2";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(LAGER).then(c => c.addAll([SEITE].concat(FEST))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  const meins = LAGER.slice(0, -1);
  e.waitUntil(caches.keys()
    .then(namen => Promise.all(namen.filter(n => n !== LAGER && n.slice(0, -1) === meins).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== self.location.origin || !u.pathname.startsWith(ORDNER)) return;
  const name = u.pathname.slice(ORDNER.length);
  if (name === SEITE){
    e.respondWith(fetch(e.request.url, {cache: "no-store"})
      .then(r => { if (r.ok){ const kopie = r.clone(); caches.open(LAGER).then(c => c.put(SEITE, kopie)); } return r; })
      .catch(() => caches.open(LAGER).then(c => c.match(SEITE)).then(r => r || Response.error())));
    return;
  }
  if (!FEST.includes(name)) return;
  e.respondWith(caches.open(LAGER).then(c => c.match(name).then(da => da || fetch(e.request).then(r => {
    if (r.ok) c.put(name, r.clone());
    return r;
  }))));
});
