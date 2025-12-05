// ==========================================
// CEREBRO DEL CARRITO (js/carrito.js)
// ==========================================

// 1. Cargar el carrito guardado o empezar vacío
let carrito = JSON.parse(localStorage.getItem('carritoHasbun')) || [];
actualizarContador(); // Actualizar el numerito rojo al cargar la página

// 2. Función para AGREGAR un producto
function agregarAlCarrito(id, titulo, precio, imagen) {
    // Revisar si el producto ya está en el carrito
    const productoExistente = carrito.find(item => item.id === id);

    if (productoExistente) {
        // Si ya existe, le sumamos 1 a la cantidad
        productoExistente.cantidad++;
    } else {
        // Si no existe, lo agregamos nuevo
        carrito.push({ id, titulo, precio, imagen, cantidad: 1 });
    }

    guardarCarrito();
    actualizarContador();
    
    // Una pequeña alerta para confirmar
    alert(`✅ ¡${titulo} agregado al carrito!`);
}

// 3. Función para ELIMINAR un producto
function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    guardarCarrito();
    actualizarContador();
    mostrarCarrito(); // Refrescamos la ventana para que desaparezca
}

// 4. Guardar cambios en la memoria del navegador
function guardarCarrito() {
    localStorage.setItem('carritoHasbun', JSON.stringify(carrito));
}

// 5. Actualizar el circulito rojo del menú
function actualizarContador() {
    const contador = document.getElementById('cart-count');
    const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);
    
    if(contador) {
        contador.innerText = totalItems;
        // Si hay 0 productos, ocultamos el circulito
        contador.style.display = totalItems > 0 ? 'inline-block' : 'none';
    }
}

// 6. Dibujar la lista de productos en la ventana (Modal)
function mostrarCarrito() {
    const contenedor = document.getElementById('lista-carrito');
    const precioTotal = document.getElementById('total-carrito');
    
    contenedor.innerHTML = ''; // Limpiar lo que había antes
    let total = 0;

    if (carrito.length === 0) {
        contenedor.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">Tu carrito está vacío 😢</td></tr>';
        precioTotal.innerText = 'S/ 0.00';
        return;
    }

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;

        // Crear la fila de la tabla
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td><img src="${item.imagen}" width="50" class="rounded border"></td>
            <td class="small">${item.titulo}</td>
            <td class="small">S/ ${item.precio}</td>
            <td class="text-center">${item.cantidad}</td>
            <td class="text-end">
                <button class="btn btn-sm btn-outline-danger" onclick="eliminarDelCarrito('${item.id}')">
                    <i class="bx bxs-trash"></i>
                </button>
            </td>
        `;
        contenedor.appendChild(fila);
    });

    precioTotal.innerText = `S/ ${total.toFixed(2)}`;
}

// 7. Enviar el pedido a WhatsApp
function enviarPedidoWhatsApp() {
    if (carrito.length === 0) {
        alert("El carrito está vacío.");
        return;
    }

    let mensaje = "Hola Inversiones Hasbun, quisiera realizar este pedido web: \n\n";
    let total = 0;

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        mensaje += `📦 *${item.cantidad}x* ${item.titulo} - S/ ${subtotal}\n`;
    });

    mensaje += `\n💰 *TOTAL A PAGAR: S/ ${total.toFixed(2)}*`;
    mensaje += `\n\nQuedo a la espera de su confirmación y método de pago.`;

    const telefono = "51975927108"; // TU NÚMERO AQUÍ
    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    
    window.open(url, '_blank');
}