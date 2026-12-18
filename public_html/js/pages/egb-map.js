// Muestra el mapa de la página de Educación General Básica (EGB).
function initMap() {
  var map = new google.maps.Map(document.getElementById('map'), {
    zoom: 15,
    center: {
      lat: 0.236481,
      lng: -78.255512
    },
  });

  var image = 'images/maps-and-flags.png';
  var beachMarker = new google.maps.Marker({
    position: {
      lat: 0.236481,
      lng: -78.255512
    },
    map: map,
    icon: image
  });
}