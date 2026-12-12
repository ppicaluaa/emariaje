
import {
  getCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  getCartTotal,
  formatCurrency,
  getCartImageUrl
} from "./carrito.js";

import "../../css/components/carrito-ui.css";

const SHIPPING_COST = 15000; // Valor provisional en COP

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

export function initCartUI() {
  const cartButton = document.querySelector(".header__cart");

  if (!cartButton || document.querySelector("#cartDrawer")) {
    return;
  }

  cartButton.setAttribute("aria-controls", "cartDrawer");
  cartButton.setAttribute("aria-expanded", "false");

  document.body.insertAdjacentHTML("beforeend", `
    <div class="cart-overlay" id="cartOverlay" hidden></div>

    <aside
      class="cart-drawer"
      id="cartDrawer"
      aria-label="Carrito de compras"
      aria-hidden="true"
      inert
    >
      <header class="cart-drawer__header">
        <div>
          <p class="cart-drawer__eyebrow">EMARIAJES</p>
          <h2>Tu carrito</h2>
        </div>

        <button
          class="cart-drawer__close"
          type="button"
          aria-label="Cerrar carrito"
          data-cart-close
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      </header>

      <div class="cart-drawer__body" id="cartItems"></div>

      <footer class="cart-drawer__footer" id="cartFooter"></footer>
    </aside>

    <!-- Modal de confirmación del carrito -->
    <div class="cart-confirm-modal" id="cartConfirmModal" hidden>
      <div
        class="cart-confirm-modal__content"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="cartConfirmTitle"
        aria-describedby="cartConfirmMessage"
      >
        <div class="cart-confirm-modal__icon">
          <i class="fa-solid fa-bag-shopping"></i>
        </div>

        <h2 id="cartConfirmTitle">¿Estás segura?</h2>

        <p id="cartConfirmMessage">
          Confirma esta operación.
        </p>

        <div class="cart-confirm-modal__actions">
          <button
            type="button"
            class="cart-confirm-modal__cancel"
            data-confirm-cancel
          >
            Cancelar
          </button>

          <button
            type="button"
            class="cart-confirm-modal__accept"
            data-confirm-accept
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  `);

  const drawer = document.querySelector("#cartDrawer");
  const overlay = document.querySelector("#cartOverlay");
  const itemsContainer = document.querySelector("#cartItems");
  const footer = document.querySelector("#cartFooter");

  // Referencias del modal de confirmación
  const confirmModal = document.querySelector("#cartConfirmModal");
  const confirmTitle = document.querySelector("#cartConfirmTitle");
  const confirmMessage = document.querySelector("#cartConfirmMessage");
  const confirmAccept = confirmModal.querySelector("[data-confirm-accept]");

  let pendingCartAction = null;
  let previousFocus = null;


  // Abrir el modal de confirmación
  function openConfirm({
    title,
    message,
    confirmText,
    onConfirm
  }) {
    previousFocus = document.activeElement;
    pendingCartAction = onConfirm;

    confirmTitle.textContent = title;
    confirmMessage.textContent = message;
    confirmAccept.textContent = confirmText;

    confirmModal.hidden = false;

    requestAnimationFrame(() => {
      confirmModal.classList.add("is-visible");
      confirmAccept.focus();
    });
  }


  // Cerrar el modal
  function closeConfirm(restoreFocus = true) {
    confirmModal.classList.remove("is-visible");

    confirmModal.hidden = true;
    pendingCartAction = null;

    if (restoreFocus && previousFocus?.isConnected) {
      previousFocus.focus();
    }
  }

  function openCart() {
    renderCart();

    overlay.hidden = false;
    drawer.inert = false;
    drawer.setAttribute("aria-hidden", "false");
    cartButton.setAttribute("aria-expanded", "true");

    requestAnimationFrame(() => {
      drawer.classList.add("is-open");
      overlay.classList.add("is-visible");
    });

    document.body.classList.add("cart-open");
    drawer.querySelector("[data-cart-close]").focus();
  }

  function closeCart() {
    drawer.classList.remove("is-open");
    overlay.classList.remove("is-visible");
    drawer.setAttribute("aria-hidden", "true");
    drawer.inert = true;
    cartButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("cart-open");
    cartButton.focus();

    window.setTimeout(() => {
      if (drawer.getAttribute("aria-hidden") === "true") {
        overlay.hidden = true;
      }
    }, 250);
  }

  function renderCart() {
    const cart = getCart();

    if (cart.length === 0) {
      itemsContainer.innerHTML = `
        <div class="cart-empty">
          <i class="fa-solid fa-bag-shopping"></i>
          <h3>Tu carrito está vacío</h3>
          <p>Explora nuestras mochilas artesanales y encuentra tu favorita.</p>
          <button class="cart-button cart-button--primary"
            type="button" data-cart-close>
            Seguir comprando
          </button>
        </div>
      `;

      footer.innerHTML = "";
      return;
    }

    itemsContainer.innerHTML = cart.map((item) => {
      const imageUrl = getCartImageUrl(item.image);

      return `
        <article class="cart-item" data-cart-item="${escapeHtml(item.id)}">
          <img
            class="cart-item__image"
            src="${escapeHtml(imageUrl)}"
            alt="${escapeHtml(item.name)}"
          >

          <div class="cart-item__info">
            <h3>${escapeHtml(item.name)}</h3>
            <p class="cart-item__price">${formatCurrency(item.price)}</p>

            <div class="cart-item__actions">
              <div class="cart-quantity" aria-label="Cantidad">
                <button
                  type="button"
                  data-quantity-minus="${escapeHtml(item.id)}"
                  aria-label="Disminuir cantidad"
                  ${item.quantity <= 1 ? "disabled" : ""}
                >−</button>

                <span>${item.quantity}</span>

                <button
                  type="button"
                  data-quantity-plus="${escapeHtml(item.id)}"
                  aria-label="Aumentar cantidad"
                >+</button>
              </div>

              <button
                class="cart-item__remove"
                type="button"
                data-remove="${escapeHtml(item.id)}"
              >
                Eliminar
              </button>
            </div>
          </div>

          <strong class="cart-item__subtotal">
            ${formatCurrency(item.price * item.quantity)}
          </strong>
        </article>
      `;
    }).join("");

    
    const subtotal = getCartTotal();
    const total = subtotal + SHIPPING_COST;

    footer.innerHTML = `
    <div class="cart-cost-row">
        <span>Subtotal de las mochilas</span>
        <strong>${formatCurrency(subtotal)}</strong>
    </div>

    <div class="cart-cost-row">
        <span>Envío</span>
        <strong>${formatCurrency(SHIPPING_COST)}</strong>
    </div>

    <div class="cart-total">
        <span>Total a pagar</span>
        <strong>${formatCurrency(total)}</strong>
    </div>

    <p class="cart-shipping-note">
        El precio de las mochilas incluye los costos comerciales.
        El envío se muestra por separado.
    </p>

    <button
        class="cart-button cart-button--primary"
        type="button"
        data-cart-checkout
        disabled
        title="Próximamente"
    >
        Continuar al pago
    </button>

    <button
        class="cart-button cart-button--secondary"
        type="button"
        data-cart-clear
    >
        Vaciar carrito
    </button>
    `;
  }

  cartButton.addEventListener("click", openCart);

  drawer.addEventListener("click", (event) => {
    if (event.target.closest("[data-cart-close]")) {
      closeCart();
      return;
    }

    const removeButton = event.target.closest("[data-remove]");

    if (removeButton) {
      const productId = removeButton.dataset.remove;

      const product = getCart().find(
        (item) => item.id === productId
      );

      if (!product) return;

      openConfirm({
        title: "¿Eliminar este producto?",
        message: `¿Deseas retirar "${product.name}" de tu carrito?`,
        confirmText: "Sí, eliminar",

        onConfirm: () => {
          removeFromCart(productId);
          renderCart();
        }
      });

      return;
    }

    const minusButton = event.target.closest("[data-quantity-minus]");
    if (minusButton) {
      const item = getCart().find(
        (product) => product.id === minusButton.dataset.quantityMinus
      );

      if (item && item.quantity > 1) {
        updateQuantity(item.id, item.quantity - 1);
        renderCart();
      }
      return;
    }

    const plusButton = event.target.closest("[data-quantity-plus]");
    if (plusButton) {
      const item = getCart().find(
        (product) => product.id === plusButton.dataset.quantityPlus
      );

      if (item) {
        updateQuantity(item.id, item.quantity + 1);
        renderCart();
      }
      return;
    }

   const clearButton = event.target.closest("[data-cart-clear]");

    if (clearButton) {
      openConfirm({
        title: "¿Vaciar tu carrito?",
        message: "¿Estás segura de que deseas eliminar todos los productos de tu carrito?",
        confirmText: "Sí, vaciar carrito",

        onConfirm: () => {
          clearCart();
          renderCart();
        }
      });

      return;
    }
  });

  // Acciones del modal de confirmación
  confirmModal.addEventListener("click", (event) => {

    // Cerrar al pulsar fuera de la ventana
    if (event.target === confirmModal) {
      closeConfirm();
      return;
    }

    // Cancelar operación
    if (event.target.closest("[data-confirm-cancel]")) {
      closeConfirm();
      return;
    }

    // Confirmar operación
    if (event.target.closest("[data-confirm-accept]")) {
      const action = pendingCartAction;

      closeConfirm(false);

      if (action) {
        action();
      }
    }
  });

  overlay.addEventListener("click", closeCart);

  document.addEventListener("keydown", (event) => {

  if (event.key === "Escape" && !confirmModal.hidden) {
    closeConfirm();
    return;
  }

  if (
    event.key === "Escape" &&
    drawer.getAttribute("aria-hidden") === "false"
  ) {
    closeCart();
  }
});

  window.addEventListener("cartUpdated", renderCart);
}
