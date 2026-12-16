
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

  // Datos del comprador durante el proceso actual de compra.
  // Todavía no se envían ni se almacenan en el navegador.
  let checkoutData = null;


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
    >
        Continuar con los datos de entrega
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

  function renderCheckoutForm() {
  itemsContainer.innerHTML = `
    <section class="checkout-form">
      <h3>Datos para tu pedido</h3>

      <p class="checkout-form__intro">
        Necesitamos estos datos para gestionar tu compra y coordinar la entrega.
      </p>

      <form id="checkoutForm">
        <div class="checkout-field">
          <label for="customerName">Nombre completo *</label>
          <input
            id="customerName"
            name="name"
            type="text"
            autocomplete="name"
            maxlength="100"
            required
          >
        </div>

        <div class="checkout-field">
          <label for="customerEmail">Correo electrónico *</label>
          <input
            id="customerEmail"
            name="email"
            type="email"
            autocomplete="email"
            maxlength="150"
            required
          >
        </div>

        <div class="checkout-field">
          <label for="customerPhone">Teléfono celular *</label>
          <input
            id="customerPhone"
            name="phone"
            type="tel"
            autocomplete="tel"
            inputmode="tel"
            placeholder="+57 300 000 0000"
            maxlength="20"
            required
          >
        </div>

        <div class="checkout-field">
          <label for="customerAddress">Dirección de entrega *</label>
          <input
            id="customerAddress"
            name="address"
            type="text"
            autocomplete="street-address"
            maxlength="180"
            required
          >
        </div>

        <div class="checkout-field">
          <label for="customerCity">Ciudad o municipio *</label>
          <input
            id="customerCity"
            name="city"
            type="text"
            autocomplete="address-level2"
            maxlength="80"
            required
          >
        </div>

        <div class="checkout-field">
          <label for="customerDepartment">Departamento *</label>
          <input
            id="customerDepartment"
            name="department"
            type="text"
            autocomplete="address-level1"
            maxlength="80"
            required
          >
        </div>

        <div class="checkout-field">
          <label for="customerReference">
            Indicaciones adicionales (opcional)
          </label>
          <textarea
            id="customerReference"
            name="reference"
            rows="3"
            maxlength="250"
            placeholder="Barrio, punto de referencia u otra indicación"
          ></textarea>
        </div>

        <div class="checkout-consent">
          <input
            id="dataAuthorization"
            name="dataAuthorization"
            type="checkbox"
            required
          >

          <label for="dataAuthorization">
            Autorizo a Emariajes S.A.S. para tratar mis datos personales
            con el fin de gestionar mi pedido, el pago, la entrega y las
            solicitudes relacionadas con mi compra. Declaro que he leído
            la
            <a href="${import.meta.env.BASE_URL}politica-datos.html" target="_blank" rel="noopener">
              Política de tratamiento de datos personales
            </a>.
          </label>
        </div>

        <p class="checkout-form__required">
          * Campos obligatorios.
        </p>

        <button class="cart-button cart-button--primary" type="submit">
          Guardar datos y continuar
        </button>

        <button
          class="cart-button cart-button--secondary"
          type="button"
          data-checkout-back
        >
          Volver al carrito
        </button>
      </form>
    </section>
  `;

  footer.innerHTML = `
    <div class="cart-total">
      <span>Total de tu pedido</span>
      <strong>${formatCurrency(getCartTotal() + SHIPPING_COST)}</strong>
    </div>
  `;
}

  // Mostrar formulario al pulsar continuar
  drawer.addEventListener("click", (event) => {
  const checkoutButton = event.target.closest("[data-cart-checkout]");
  const backButton = event.target.closest("[data-checkout-back]");

  if (checkoutButton) {
    if (getCart().length === 0) return;

    renderCheckoutForm();
    itemsContainer.querySelector("#customerName").focus();
    return;
  }

  if (backButton) {
    renderCart();
  }
});


  // Validar los datos del comprador e iniciar el pago con Wompi.
  let paymentInProgress = false;

  drawer.addEventListener("submit", async (event) => {
    if (event.target.id !== "checkoutForm") return;

    event.preventDefault();

    const form = event.target;

    if (!form.reportValidity() || paymentInProgress) return;

    const cart = getCart();

    if (cart.length === 0) {
      renderCart();
      return;
    }

    const formData = new FormData(form);

    checkoutData = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      address: String(formData.get("address") || "").trim(),
      city: String(formData.get("city") || "").trim(),
      department: String(formData.get("department") || "").trim(),
      reference: String(formData.get("reference") || "").trim(),
      dataAuthorization:
        formData.get("dataAuthorization") === "on"
    };

    if (!checkoutData.dataAuthorization) {
      form.querySelector("#dataAuthorization").focus();
      return;
    }

    const submitButton = form.querySelector(
      'button[type="submit"]'
    );

    paymentInProgress = true;
    submitButton.disabled = true;
    submitButton.textContent = "Preparando pago...";

    try {
      const response = await fetch(
        "/.netlify/functions/create-payment",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            items: cart.map((item) => ({
              id: item.id,
              quantity: item.quantity
            })),
            customer: checkoutData
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "No fue posible preparar el pago."
        );
      }

      if (!result.checkoutUrl || !result.reference) {
        throw new Error("La respuesta del servidor no es válida.");
      }

      // Conserva temporalmente los datos para recuperarlos
      // cuando el comprador regrese desde Wompi.
      sessionStorage.setItem(
        "emariajes-pending-order",
        JSON.stringify({
          reference: result.reference,
          customer: checkoutData,
          items: cart.map((item) => ({
            id: item.id,
            quantity: item.quantity
          })),
          createdAt: new Date().toISOString()
        })
      );

      window.location.assign(result.checkoutUrl);

    } catch (error) {
      console.error("Error al iniciar el pago:", error);

      paymentInProgress = false;
      submitButton.disabled = false;
      submitButton.textContent = "Guardar datos y continuar";

      const errorMessage = document.createElement("p");
      errorMessage.className = "checkout-form__error";
      errorMessage.setAttribute("role", "alert");
      errorMessage.textContent =
        error.message || "Ocurrió un error al conectar con Wompi.";

      form.querySelector(".checkout-form__error")?.remove();
      submitButton.before(errorMessage);
    }
  });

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
