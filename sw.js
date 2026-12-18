// Guarda la app en el iPhone para que funcione sin conexión.
// Siempre responde con la copia guardada y, si hay internet, la actualiza
// por detrás: los cambios se ven la siguiente vez que se abre.

const CACHE = "locales-v5";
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
  // Logos de las tiendas y restaurantes, para verlos sin conexión
  "logos/acium.svg",
  "logos/alain-afflelou.svg",
  "logos/alcampo.svg",
  "logos/alvaro-moreno.svg",
  "logos/bcn-sushi-bar.jpg",
  "logos/belros.svg",
  "logos/bershka.svg",
  "logos/bertos-milanesa.svg",
  "logos/bijou-brigitte.svg",
  "logos/boali.svg",
  "logos/bob-profesionales-del-cabello.svg",
  "logos/bosanova.svg",
  "logos/brasaylena.svg",
  "logos/bravo.svg",
  "logos/burger-king.svg",
  "logos/calzedonia.svg",
  "logos/canas-y-tapas.svg",
  "logos/carcasas-store.svg",
  "logos/casa-carmen.svg",
  "logos/casas.svg",
  "logos/cinesa-diagonal-mar.svg",
  "logos/coffee-company.svg",
  "logos/courir.svg",
  "logos/decathlon.svg",
  "logos/decimas.svg",
  "logos/deichmann.svg",
  "logos/digi.svg",
  "logos/dreamawakes.png",
  "logos/drim.svg",
  "logos/druni.svg",
  "logos/dunkin-coffee.svg",
  "logos/equivalenza.svg",
  "logos/espai-cafe.svg",
  "logos/fina-garcia.svg",
  "logos/fitness-park.svg",
  "logos/five-guys.svg",
  "logos/flying-tiger.svg",
  "logos/foot-locker.svg",
  "logos/forum-sport.svg",
  "logos/futbol-emotion.svg",
  "logos/game.svg",
  "logos/ginos.svg",
  "logos/giovanni.svg",
  "logos/goiko.svg",
  "logos/golden-park.svg",
  "logos/gonzalez-co.svg",
  "logos/grill-corner.svg",
  "logos/haagen-dazs.svg",
  "logos/himari.svg",
  "logos/hunkemoller.svg",
  "logos/ibericus.svg",
  "logos/intimissimi.svg",
  "logos/iuman-intimissimi-uomo.svg",
  "logos/jack-jones.svg",
  "logos/jd-sports.svg",
  "logos/jose-luis-joyerias.svg",
  "logos/joyeria-siglo-xxi.svg",
  "logos/juguettos.svg",
  "logos/kfc.svg",
  "logos/khenyan-cafe.svg",
  "logos/kiko-milano.svg",
  "logos/kiwoko.svg",
  "logos/koroshi.svg",
  "logos/la-burguesa.svg",
  "logos/la-casa-de-las-carcasas.svg",
  "logos/la-famiglia.svg",
  "logos/la-pecera.png",
  "logos/lacoste.svg",
  "logos/lefties.svg",
  "logos/legami.svg",
  "logos/levis.svg",
  "logos/llaollao.svg",
  "logos/loteria-1x2.svg",
  "logos/lovisa.svg",
  "logos/macho.svg",
  "logos/macson.svg",
  "logos/manolo-bakes.svg",
  "logos/mas-que-dulce.svg",
  "logos/mayoral.svg",
  "logos/mc-donalds.svg",
  "logos/media-markt.svg",
  "logos/megacalzado.svg",
  "logos/misako.svg",
  "logos/mister-minit.svg",
  "logos/mondo-convenienza.svg",
  "logos/movistar.svg",
  "logos/mr-diy.svg",
  "logos/my-hair-barcelona.svg",
  "logos/mymoments.svg",
  "logos/nails-factory.svg",
  "logos/natura.svg",
  "logos/natural-kebab.svg",
  "logos/neksus.svg",
  "logos/nespresso.svg",
  "logos/new-yorker.svg",
  "logos/orange.svg",
  "logos/oro-vivo.svg",
  "logos/pacomartinez.svg",
  "logos/padthaiwok.svg",
  "logos/pampling.svg",
  "logos/pandora.svg",
  "logos/parfois.svg",
  "logos/parfums-eternels.svg",
  "logos/pepco.svg",
  "logos/pikolinos.svg",
  "logos/popeyes.svg",
  "logos/primark.svg",
  "logos/primor.svg",
  "logos/pull-bear.svg",
  "logos/pure-cuisine.svg",
  "logos/que-pasta.png",
  "logos/quesazo.svg",
  "logos/ramen-shifu.svg",
  "logos/regal-nails.svg",
  "logos/rituals.svg",
  "logos/rossellimac.svg",
  "logos/sephora.svg",
  "logos/skechers.svg",
  "logos/smudy.svg",
  "logos/snipes.svg",
  "logos/soloptical.svg",
  "logos/space-ilusiona.svg",
  "logos/springfield.svg",
  "logos/starbucks-coffee.svg",
  "logos/stradivarius.svg",
  "logos/subway.svg",
  "logos/sundara.svg",
  "logos/swarovski-boutique.svg",
  "logos/taberna-etxea.svg",
  "logos/taco-bell.svg",
  "logos/tagliatella.svg",
  "logos/tailorco.svg",
  "logos/tastea.svg",
  "logos/tea-shop.svg",
  "logos/tezenis-underwear.svg",
  "logos/time-road.svg",
  "logos/tk-maxx.svg",
  "logos/tous.svg",
  "logos/tramas.svg",
  "logos/udon.svg",
  "logos/usafitness-sport-nutrition.svg",
  "logos/vioko.svg",
  "logos/visionlab.svg",
  "logos/vivari.svg",
  "logos/vodafone.svg",
  "logos/wok-street.png",
  "logos/women-secret.svg",
  "logos/zara-kids.svg",
  "logos/zara.svg",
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

  const deRed = fetch(peticion.url, { cache: "no-cache" }).then(respuesta => {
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
