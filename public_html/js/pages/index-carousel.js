// Configuración del carrusel Slick de la página de inicio.
$(document).ready(function(){
  $('.variable-width').slick({
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    centerMode: true,
    variableWidth: true,
    autoplay: true, // Hace que el carrusel se mueva automáticamente
    autoplaySpeed: 1000, // Establece la velocidad de cambio de diapositivas en milisegundos (1 segundo)
    pauseOnHover: false // Evita que el carrusel se detenga al pasar el cursor sobre él
  });
});