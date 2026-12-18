// Guarda la app en el iPhone para que funcione sin conexión.
// Siempre responde con la copia guardada y, si hay internet, la actualiza
// por detrás: los cambios se ven la siguiente vez que se abre.

const CACHE = "locales-v3";
const ARCHIVOS = [
  "./",
  "index.html",
  "estilos.css",
  "buscador.js",
  "app.js",
  "locales.json",
  "manifest.webmanifest",
  "icono-180.png",
  "icono-192.png",
  "icono-512.png",
  // Logos de los restaurantes, para verlos sin conexión
  "logos/bcn-sushi-bar.jpg",
  "logos/belros.svg",
  "logos/bertos-milanesa.svg",
  "logos/boali.svg",
  "logos/brasaylena.svg",
  "logos/bravo.svg",
  "logos/burger-king.svg",
  "logos/canas-y-tapas.svg",
  "logos/casa-carmen.svg",
  "logos/coffee-company.svg",
  "logos/dunkin-coffee.svg",
  "logos/espai-cafe.svg",
  "logos/five-guys.svg",
  "logos/ginos.svg",
  "logos/giovanni.svg",
  "logos/goiko.svg",
  "logos/gonzalez-co.svg",
  "logos/grill-corner.svg",
  "logos/haagen-dazs.svg",
  "logos/himari.svg",
  "logos/ibericus.svg",
  "logos/kfc.svg",
  "logos/khenyan-cafe.svg",
  "logos/la-burguesa.svg",
  "logos/la-famiglia.svg",
  "logos/la-pecera.png",
  "logos/llaollao.svg",
  "logos/manolo-bakes.svg",
  "logos/mas-que-dulce.svg",
  "logos/mc-donalds.svg",
  "logos/natural-kebab.svg",
  "logos/padthaiwok.svg",
  "logos/popeyes.svg",
  "logos/pure-cuisine.svg",
  "logos/que-pasta.png",
  "logos/quesazo.svg",
  "logos/ramen-shifu.svg",
  "logos/smudy.svg",
  "logos/starbucks-coffee.svg",
  "logos/subway.svg",
  "logos/taberna-etxea.svg",
  "logos/taco-bell.svg",
  "logos/tagliatella.svg",
  "logos/tastea.svg",
  "logos/udon.svg",
  "logos/vioko.svg",
  "logos/vivari.svg",
  "logos/wok-street.png",
  "logos/zenzoo.svg",
];

self.addEventListener("install", evento => {
  evento.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", evento => {
  evento.waitUntil(
    caches.keys()
      .then(nombres => Promise.all(nombres.filter(n => n !== CACHE).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", evento => {
  const peticion = evento.request;
  if (peticion.method !== "GET" || new URL(peticion.url).origin !== location.origin) return;

  const deRed = fetch(peticion).then(respuesta => {
    if (respuesta.ok) {
      const copia = respuesta.clone();
      caches.open(CACHE).then(cache => cache.put(peticion, copia));
    }
    return respuesta;
  });

  evento.respondWith(
    caches.match(peticion, { ignoreSearch: true }).then(guardada => {
      if (guardada) {
        evento.waitUntil(deRed.catch(() => {}));
        return guardada;
      }
      return deRed;
    })
  );
});
