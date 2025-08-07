// Datos iniciales de productos
const productosDisponibles = [
  { id: 1, nombre: "Camiseta", precio: 15.99 },
  { id: 2, nombre: "Pantalones", precio: 29.99 },
  { id: 3, nombre: "Zapatos", precio: 49.99 },
  { id: 4, nombre: "Gorra", precio: 12.49 },
  { id: 5, nombre: "Mochila", precio: 39.95 }
];

// Estado del carrito
let carrito = [];
let descuentoAplicado = 0;

// Mostrar productos disponibles
function mostrarProductos() {
  const contenedor = document.getElementById("products-list");
  contenedor.innerHTML = "";

  productosDisponibles.forEach(producto => {
    const div = document.createElement("div");
    div.className = "product-item";

    div.innerHTML = `
      <div class="product-info">
        <span class="product-name">${producto.nombre}</span>
        <span class="product-price">$${producto.precio.toFixed(2)}</span>
      </div>
      <div class="product-controls">
        <button class="add-btn" data-id="${producto.id}">Agregar</button>
      </div>
    `;

    contenedor.appendChild(div);
  });

  // Añadir evento a botones agregar
  document.querySelectorAll(".add-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      agregarAlCarrito(parseInt(btn.dataset.id));
    });
  });
}

// Agregar producto al carrito
function agregarAlCarrito(id) {
  const producto = productosDisponibles.find(p => p.id === id);
  if (!producto) return;

  const itemCarrito = carrito.find(item => item.id === id);

  if (itemCarrito) {
    itemCarrito.cantidad++;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  descuentoAplicado = 0; // Resetear descuento si cambia carrito
  mostrarCarrito();
  actualizarTotales();
}

// Eliminar producto del carrito
function eliminarDelCarrito(id) {
  carrito = carrito.filter(item => item.id !== id);
  descuentoAplicado = 0; // Resetear descuento si cambia carrito
  mostrarCarrito();
  actualizarTotales();
}

// Cambiar cantidad producto
function cambiarCantidad(id, cantidad) {
  const item = carrito.find(item => item.id === id);
  if (!item) return;

  if (cantidad <= 0) {
    eliminarDelCarrito(id);
  } else {
    item.cantidad = cantidad;
  }

  descuentoAplicado = 0; // Resetear descuento si cambia carrito
  mostrarCarrito();
  actualizarTotales();
}

// Calcular totales
function calcularTotales() {
  const subtotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const descuento = descuentoAplicado;
  const total = subtotal - descuento >= 0 ? subtotal - descuento : 0;

  return { subtotal, descuento, total };
}

// Mostrar carrito
function mostrarCarrito() {
  const contenedor = document.getElementById("cart-list");
  contenedor.innerHTML = "";

  if (carrito.length === 0) {
    contenedor.innerHTML = '<p class="empty-cart">El carrito está vacío.</p>';
    return;
  }

  carrito.forEach(item => {
    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <div class="cart-info">
        <span class="cart-name">${item.nombre}</span>
        <span class="cart-price">$${item.precio.toFixed(2)} x ${item.cantidad}</span>
      </div>
      <div class="cart-controls">
        <input type="number" min="1" class="qty-input" value="${item.cantidad}" data-id="${item.id}" />
        <button class="remove-btn" data-id="${item.id}">Eliminar</button>
      </div>
    `;

    contenedor.appendChild(div);
  });

  // Agregar eventos
  document.querySelectorAll(".qty-input").forEach(input => {
    input.addEventListener("change", () => {
      const id = parseInt(input.dataset.id);
      let qty = parseInt(input.value);
      if (isNaN(qty) || qty < 1) qty = 1;
      input.value = qty;
      cambiarCantidad(id, qty);
    });
  });

  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      eliminarDelCarrito(parseInt(btn.dataset.id));
    });
  });
}

// Aplicar descuentos
function aplicarDescuento(codigo) {
  // Ejemplo de códigos de descuento:
  // DESCUENTO10 => 10% de descuento
  // DESCUENTO20 => 20% de descuento
  // FIXED5 => $5 de descuento fijo

  codigo = codigo.trim().toUpperCase();

  const { subtotal } = calcularTotales();

  if (!codigo) {
    alert("Introduce un código de descuento.");
    return 0;
  }

  let descuento = 0;

  if (codigo === "DESCUENTO10") {
    descuento = subtotal * 0.10;
  } else if (codigo === "DESCUENTO20") {
    descuento = subtotal * 0.20;
  } else if (codigo === "FIXED5") {
    descuento = 5;
  } else {
    alert("Código de descuento inválido.");
    return 0;
  }

  // No puede ser mayor al subtotal
  if (descuento > subtotal) descuento = subtotal;

  return descuento;
}

// Actualizar totales y mostrar en DOM
function actualizarTotales() {
  const { subtotal, descuento, total } = calcularTotales();

  document.getElementById("subtotalDisplay").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("discountDisplay").textContent = `-$${descuento.toFixed(2)}`;
  document.getElementById("totalDisplay").textContent = `$${total.toFixed(2)}`;
}

// Inicialización
function init() {
  mostrarProductos();
  mostrarCarrito();
  actualizarTotales();

  // Evento botón aplicar descuento
  document.getElementById("applyDiscountBtn").addEventListener("click", () => {
    const codigoInput = document.getElementById("discountCode");
    const codigo = codigoInput.value;

    const descuento = aplicarDescuento(codigo);
    if (descuento > 0) {
      descuentoAplicado = descuento;
      actualizarTotales();
      alert(`Descuento aplicado: -$${descuento.toFixed(2)}`);
    }

    codigoInput.value = "";
  });
}

init();
