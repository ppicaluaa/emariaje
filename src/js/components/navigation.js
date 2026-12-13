
/* ============================================================
   EMARIAJES - NAVEGACIÓN RESPONSIVE
   ------------------------------------------------------------
   Funciones:
   1. Abrir y cerrar el menú móvil.
   2. Actualizar el estado aria-expanded.
   3. Cambiar el icono hamburguesa por una X.
   4. Cerrar el menú al seleccionar un enlace.
   5. Cerrar el menú al presionar Escape.
   ============================================================ */

export function initNavigation() {
  const menuToggle = document.querySelector("#menuToggle");
  const mainNav = document.querySelector("#mainNav");

  // Si la página no tiene menú móvil, no hacemos nada.
  if (!menuToggle || !mainNav) {
    return;
  }

  const menuIcon = menuToggle.querySelector("i");

  // Actualizar visualmente el estado del menú.
  function setMenuState(isOpen) {
    mainNav.classList.toggle("nav--open", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú" : "Abrir menú"
    );

    if (menuIcon) {
      menuIcon.classList.toggle("fa-bars", !isOpen);
      menuIcon.classList.toggle("fa-xmark", isOpen);
    }
  }

  // Abrir o cerrar al pulsar el botón.
  menuToggle.addEventListener("click", () => {
    const isOpen = !mainNav.classList.contains("nav--open");
    setMenuState(isOpen);
  });

  // Cerrar al seleccionar una opción del menú.
  mainNav.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", () => {
      setMenuState(false);
    });
  });

  // Cerrar al presionar Escape.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuState(false);
    }
  });
}
