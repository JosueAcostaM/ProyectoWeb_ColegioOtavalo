// Menú móvil (botón hamburguesa) y submenús.
// Los eventos se asignan aquí; los HTML ya no usan onclick="...".

function mostrarMenu() {
  var menu = document.getElementById("menuver1");
  var barras = document.querySelectorAll(".barra");

  menu.classList.toggle("mostrar");
  barras.forEach(function (barra) {
    barra.classList.toggle("cruz");
  });
}

function mostrarSubmenu(event) {
  event.preventDefault(); // Evitar que el enlace se siga al hacer clic
  var submenu = event.currentTarget.nextElementSibling; // El submenú que está justo después del enlace
  submenu.classList.toggle("submenu-visible"); // Alternar la visibilidad del submenú
}

document.addEventListener("DOMContentLoaded", function () {
  var botonMenu = document.querySelector(".menu-hamburguesa");
  if (botonMenu) {
    botonMenu.addEventListener("click", mostrarMenu);
  }

  // Cada enlace del menú móvil que tiene un submenú debajo lo abre/cierra
  document.querySelectorAll("#menuver1 > ul > li > a").forEach(function (enlace) {
    var siguiente = enlace.nextElementSibling;
    if (siguiente && siguiente.classList.contains("submenuh1")) {
      enlace.addEventListener("click", mostrarSubmenu);
    }
  });
});
