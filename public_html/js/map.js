// Muestra el mapa con la ubicación de la Unidad Educativa Otavalo.
function initMap() {
  var map = new google.maps.Map(document.getElementById('map'), {
    zoom: 15,
    center: {
      lat: 0.238166,
      lng: -78.257968
    },
  });

  var image = 'images/maps-and-flags.png';
  var beachMarker = new google.maps.Marker({
    position: {
      lat: 0.238166,
      lng: -78.257968
    },
    map: map,
    icon: image
  });
}