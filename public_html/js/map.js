// Mapa de ubicación de la Unidad Educativa Otavalo.
// Usa Leaflet + OpenStreetMap (gratis, sin clave de API).
//
// Coordenadas del colegio: 0.237410, -78.254993.
// Si alguna página necesitara otra ubicación, se puede indicar en el div:
//   <div id="map" data-lat="..." data-lng="..."></div>

document.addEventListener("DOMContentLoaded", function () {
  var contenedor = document.getElementById("map");

  // Si la página no tiene mapa o Leaflet no cargó (sin internet), no hacer nada.
  if (!contenedor || typeof L === "undefined") {
    return;
  }

  var COORDENADAS_POR_DEFECTO = [0.23741, -78.254993];

  var lat = parseFloat(contenedor.dataset.lat);
  var lng = parseFloat(contenedor.dataset.lng);
  var centro = isNaN(lat) || isNaN(lng) ? COORDENADAS_POR_DEFECTO : [lat, lng];

  var mapa = L.map(contenedor, {
    center: centro,
    zoom: 18, // cerca del colegio (16 = barrio, 18 = cuadra, 19 = máximo)
    scrollWheelZoom: false // evita que la rueda del mouse haga zoom al bajar por la página
  });

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(mapa);

  L.marker(centro)
    .addTo(mapa)
    .bindPopup(
      "<strong>Unidad Educativa Otavalo</strong><br>" +
        "Av. Juan de Albarracín y Panamericana Norte"
    );

  // Activa el zoom con la rueda solo después de hacer clic en el mapa.
  mapa.on("click", function () {
    mapa.scrollWheelZoom.enable();
  });
});
