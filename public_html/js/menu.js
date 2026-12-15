function mostrarMenu() {
  var menu = document.getElementById("menuver1");
  var barras = document.querySelectorAll(".barra");

  menu.classList.toggle("mostrar");
  barras.forEach(barra => {
    barra.classList.toggle("cruz");
  });
}

function mostrarSubmenu(event) {
  event.preventDefault(); // Evitar que el enlace se siga al hacer clic
  var submenu = event.target.nextElementSibling; // Obtener el submenu del elemento clicado
  submenu.classList.toggle("submenu-visible"); // Alternar la visibilidad del submenu
}