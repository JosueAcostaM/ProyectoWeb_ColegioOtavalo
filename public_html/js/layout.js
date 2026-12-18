document.addEventListener("DOMContentLoaded", function () {
  const footerContainer = document.getElementById("footer-placeholder");

  if (footerContainer) {
    fetch("footer.html")
      .then((response) => {
        if (!response.ok) {
          throw new Error("No se pudo cargar footer.html");
        }
        return response.text();
      })
      .then((data) => {
        footerContainer.innerHTML = data;

        // Actualiza el año automáticamente
        const anio = document.getElementById("anio");
        if (anio) {
          anio.textContent = new Date().getFullYear();
        }
      })
      .catch((error) => {
        console.error("Error cargando el footer:", error);
      });
  }
});