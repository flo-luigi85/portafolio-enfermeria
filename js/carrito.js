
const TELEFONO_WHATSAPP = '5491153176976';
const CLAVE_STORAGE = 'carrito_cuidado_enfermero';

// 1. Al cargar la página, intentamos leer lo que había guardado en localStorage.
// Si no hay nada todavía (es null), arrancamos con un array vacío [].
let carrito = JSON.parse(localStorage.getItem(CLAVE_STORAGE)) || [];

// Función auxiliar para guardar el estado actual en el disco del navegador
function guardarCarrito() {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(carrito));
}

function actualizarVistaCarrito(carritoFlotante, contadorCarrito) {
    if (!carritoFlotante || !contadorCarrito) return;

    // Si el carrito quedó vacío, ocultamos la barra flotante
    if (carrito.length === 0) {
        carritoFlotante.classList.add('hidden');
        return;
    }

    const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    contadorCarrito.textContent = `${totalItems} producto(s)`;
    carritoFlotante.classList.remove('hidden');
}

function agregarAlCarrito(nombre, cantidad, carritoFlotante, contadorCarrito) {
    const existente = carrito.find((item) => item.nombre === nombre);
    if (existente) {
        existente.cantidad += cantidad;
    } else {
        carrito.push({ nombre, cantidad });
    }

    guardarCarrito(); // Guardamos cada vez que se modifica el array
    actualizarVistaCarrito(carritoFlotante, contadorCarrito);
}

export function iniciarCarrito() {
    const carritoFlotante = document.getElementById('carrito-flotante');
    const contadorCarrito = document.getElementById('contador-carrito');
    const btnEnviarWhatsapp = document.getElementById('btn-enviar-whatsapp');
    const btnVaciarCarrito = document.getElementById('btn-vaciar-carrito');

    // 2. Apenas carga la página, dibujamos el carrito si había productos guardados de otra página
    actualizarVistaCarrito(carritoFlotante, contadorCarrito);

    // 3. Escuchamos los clics en cualquier botón "Agregar"
    document.addEventListener('click', (e) => {
        const btnAgregar = e.target.closest('.agregar-carrito');
        if (!btnAgregar) return;

        const nombre = btnAgregar.dataset.nombre || 'Producto';
        const contenedorAcciones = btnAgregar.parentElement;
        const inputCantidad = contenedorAcciones?.querySelector('.cantidad-input');
        const cantidad = Math.max(1, parseInt(inputCantidad?.value, 10) || 1);

        agregarAlCarrito(nombre, cantidad, carritoFlotante, contadorCarrito);

        if (inputCantidad) inputCantidad.value = '1';
        const textoOriginal = btnAgregar.textContent;
        btnAgregar.textContent = '¡Agregado! ✅';
        btnAgregar.disabled = true;

        setTimeout(() => {
            btnAgregar.textContent = textoOriginal;
            btnAgregar.disabled = false;
        }, 1000);
    });

    // 4. Botón para vaciar el pedido y limpiar localStorage
    if (btnVaciarCarrito) {
        btnVaciarCarrito.addEventListener('click', () => {
            carrito = [];
            localStorage.removeItem(CLAVE_STORAGE);
            actualizarVistaCarrito(carritoFlotante, contadorCarrito);
        });
    }

    // 5. Envío por WhatsApp
    if (btnEnviarWhatsapp) {
        btnEnviarWhatsapp.addEventListener('click', () => {
            if (carrito.length === 0) return;
            const detalle = carrito.map((item) => `- ${item.nombre} (x${item.cantidad})`).join('\n');
            const mensaje = encodeURIComponent(`Hola! Quisiera consultar por el siguiente pedido:\n${detalle}`);
            window.open(`https://wa.me/${TELEFONO_WHATSAPP}?text=${mensaje}`, '_blank');
        });
    }
}