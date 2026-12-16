
import { createHash, randomUUID } from "node:crypto";
import { products } from "../../src/js/data/productos-data.js";

const SHIPPING_COST = 15000;

function jsonResponse(statusCode, data) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    },
    body: JSON.stringify(data)
  };
}

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, {
      error: "Método no permitido."
    });
  }

  try {
    const publicKey = process.env.WOMPI_PUBLIC_KEY;
    const integritySecret = process.env.WOMPI_INTEGRITY_SECRET;

    if (!publicKey || !integritySecret) {
      console.error("Faltan variables de entorno de Wompi.");

      return jsonResponse(500, {
        error: "La configuración de pagos no está disponible."
      });
    }

    const body = JSON.parse(event.body || "{}");
    const { items, customer } = body;

    if (!Array.isArray(items) || items.length === 0) {
      return jsonResponse(400, {
        error: "El carrito está vacío."
      });
    }

    if (items.length > 50) {
      return jsonResponse(400, {
        error: "Cantidad de productos no válida."
      });
    }

    const requiredFields = [
      "name",
      "email",
      "phone",
      "address",
      "city",
      "department"
    ];

    if (
      !customer ||
      requiredFields.some(
        (field) =>
          typeof customer[field] !== "string" ||
          !customer[field].trim()
      ) ||
      customer.dataAuthorization !== true
    ) {
      return jsonResponse(400, {
        error: "Los datos del comprador están incompletos."
      });
    }

    let subtotal = 0;

    for (const item of items) {
      if (
        typeof item.id !== "string" ||
        !Number.isSafeInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 20
      ) {
        return jsonResponse(400, {
          error: "Producto o cantidad no válidos."
        });
      }

      const product = products.find(
        (product) => product.id === item.id
      );

      if (!product || product.available !== true) {
        return jsonResponse(400, {
          error: `El producto ${item.id} no está disponible.`
        });
      }

      if (
        !Number.isSafeInteger(product.price) ||
        product.price <= 0
      ) {
        return jsonResponse(400, {
          error: "El precio de un producto no es válido."
        });
      }

      subtotal += product.price * item.quantity;

      if (!Number.isSafeInteger(subtotal)) {
        return jsonResponse(400, {
          error: "El total del pedido no es válido."
        });
      }
    }

    const total = subtotal + SHIPPING_COST;
    const amountInCents = total * 100;

    if (!Number.isSafeInteger(amountInCents)) {
      return jsonResponse(400, {
        error: "El importe del pago no es válido."
      });
    }

    const reference = `EM-${randomUUID()}`;

    const signature = createHash("sha256")
      .update(`${reference}${amountInCents}COP${integritySecret}`)
      .digest("hex");

    console.log("DIAGNÓSTICO WOMPI:", {
        reference,
        amountInCents,
        currency: "COP",
        publicKeyPrefix: publicKey.slice(0, 8),
        signature,
        signatureLength: signature.length
    });

    const checkoutUrl = new URL("https://checkout.wompi.co/p/");

    checkoutUrl.searchParams.set("public-key", publicKey);
    checkoutUrl.searchParams.set("currency", "COP");
    checkoutUrl.searchParams.set(
      "amount-in-cents",
      String(amountInCents)
    );
    checkoutUrl.searchParams.set("reference", reference);
    checkoutUrl.searchParams.set(
      "signature:integrity",
      signature
    );
    checkoutUrl.searchParams.set(
      "customer-data:email",
      customer.email.trim()
    );
    checkoutUrl.searchParams.set(
      "customer-data:full-name",
      customer.name.trim()
    );
    
    // Prefijo telefónico de Colombia.
    const phoneNumber = customer.phone.replace(/\D/g, "");
    const normalizedPhone = phoneNumber.startsWith("57")
      ? phoneNumber.slice(2)
      : phoneNumber;

    if (normalizedPhone.length !== 10) {
      return jsonResponse(400, {
        error: "El teléfono debe tener 10 dígitos."
      });
    }

    // Datos del teléfono del comprador.
    checkoutUrl.searchParams.set(
      "customer-data:phone-number",
      normalizedPhone
    );

    checkoutUrl.searchParams.set(
      "customer-data:phone-number-prefix",
      "+57"
    );

    // Datos de la dirección de entrega.
    checkoutUrl.searchParams.set(
      "shipping-address:address-line-1",
      customer.address.trim()
    );

    if (customer.reference?.trim()) {
      checkoutUrl.searchParams.set(
        "shipping-address:address-line-2",
        customer.reference.trim()
      );
    }

    checkoutUrl.searchParams.set(
      "shipping-address:country",
      "CO"
    );

    checkoutUrl.searchParams.set(
      "shipping-address:city",
      customer.city.trim()
    );

    checkoutUrl.searchParams.set(
      "shipping-address:region",
      customer.department.trim()
    );

    checkoutUrl.searchParams.set(
      "shipping-address:phone-number",
      normalizedPhone
    );

    checkoutUrl.searchParams.set(
      "shipping-address:name",
      customer.name.trim()
    );

    // URL de retorno de la rama de pruebas.
    checkoutUrl.searchParams.set(
      "redirect-url",
      "https://feature-integracion-wompi-sandbox--emariajes.netlify.app/"
    );

    return jsonResponse(200, {
      checkoutUrl: checkoutUrl.toString(),
      reference,
      amountInCents,
      currency: "COP"
    });

  } catch (error) {
    console.error("Error creando el pago:", error);

    return jsonResponse(500, {
      error: "No fue posible preparar el pago."
    });
  }
};
