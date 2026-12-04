// script.js — se usa en todas las páginas

// Menú lateral: abrir, cerrar con la X, tocando afuera o con Escape
document.addEventListener("DOMContentLoaded", () => {
  const abrirMenu = document.querySelector(".abrir-menu");
  const cerrarMenu = document.querySelector(".cerrar-menu");
  const menu = document.querySelector(".nav-menu");
  if (!abrirMenu || !cerrarMenu || !menu) return;

  const fondo = document.createElement("div");
  fondo.className = "menu-fondo";
  document.body.appendChild(fondo);

  const abrir = () => {
    menu.classList.add("active");
    fondo.classList.add("active");
    document.body.classList.add("menu-abierto");
  };

  const cerrar = () => {
    menu.classList.remove("active");
    fondo.classList.remove("active");
    document.body.classList.remove("menu-abierto");
  };

  abrirMenu.addEventListener("click", abrir);
  cerrarMenu.addEventListener("click", cerrar);
  fondo.addEventListener("click", cerrar);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrar();
  });
});

// Flechas de la galería "Más Popular"
function scrollGallery(direction) {
  const gallery = document.getElementById("galeria-scroll");
  if (!gallery) return;
  const scrollAmount = gallery.offsetWidth * 0.6;
  gallery.scrollBy({
    left: direction * scrollAmount,
    behavior: "smooth"
  });
}
