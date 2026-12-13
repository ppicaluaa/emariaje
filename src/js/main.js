import { products } from "./data/productos-data.js";
import { addToCart } from "./components/carrito.js";
import { initCartUI } from "./components/carrito-ui.js";
import { initNavigation } from "./components/navigation.js";


/* ============================================================
   EMARIAJE - JAVASCRIPT PRINCIPAL
   ------------------------------------------------------------
   Funcionalidades:
   1. Menú responsive para celulares.
   2. Cierre automático del menú.
   3. Resaltado de la sección activa.
   4. Año automático en el footer.
   5. Interacción inicial de los botones de productos.
   ============================================================ */


/* ============================================================
   INICIALIZAR CARRITO DE COMPRAS
   ============================================================ */

initCartUI();


// Inicializar navegación responsive.
initNavigation();

// Obtener los enlaces de navegación.
const navLinks = document.querySelectorAll(".nav__link");


/* ============================================================
   3. RESALTAR LA SECCIÓN ACTIVA
   ============================================================ */

const sections = document.querySelectorAll("main section[id]");

const observerOptions = {
    root: null,
    rootMargin: "-30% 0px -60% 0px",
    threshold: 0
};

const sectionObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const sectionId = entry.target.getAttribute("id");

                navLinks.forEach((link) => {

                    link.classList.remove("active");

                    const linkTarget = link.getAttribute("href");

                    if (linkTarget === `#${sectionId}`) {
                        link.classList.add("active");
                    }
                });
            }

        });

    },
    observerOptions
);

sections.forEach((section) => {
    sectionObserver.observe(section);
});


/* ============================================================
   4. AÑO AUTOMÁTICO DEL FOOTER
   ============================================================ */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}



/* ============================================================
   5. AGREGAR PRODUCTOS DESTACADOS AL CARRITO
   ============================================================ */

const cartButtons = document.querySelectorAll("[data-product-id]");

cartButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const productId = button.dataset.productId;

        const product = products.find(
            (item) => item.id === productId
        );

        if (!product) {
            console.error(
                `No se encontró el producto con ID: ${productId}`
            );
            return;
        }

        addToCart(product);
    });
});



/* ============================================================
   FIN DEL ARCHIVO JAVASCRIPT
   ============================================================ */
