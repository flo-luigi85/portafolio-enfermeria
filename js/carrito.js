const TELEFONO_WHATSAPP = '5491153176976';
const CLAVE_STORAGE = 'carrito_cuidado_enfermero';

let carrito = JSON.parse(localStorage.getItem(CLAVE_STORAGE)) || [];

function guardarCarrito() {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(carrito));
}

// Dibuja cada producto dentro del resumen desplegable
function renderizarListaDetalle(listaCarrito) {
    if (!listaCarrito) return;

    listaCarrito.innerHTML = '';
    const fragmento = document.createDocumentFragment();

    carrito.forEach((item, index) => {
        const li = document.createElement('li');
        li.className = 'flex items-center justify-between gap-2 rounded-lg bg-slate-800/70 px-3 py-2';

        const info = document.createElement('span');
        info.className = 'truncate text-slate-200';
        info.textContent = `${item.nombre} `;

        const cant = document.createElement('strong');
        cant.className = 'text-emerald-400';
        cant.textContent = `(x${item.cantidad})`;
        info.appendChild(cant);

        const btnEliminar = document.createElement('button');
        btnEliminar.type = 'button';
        btnEliminar.dataset.index = index;
        btnEliminar.title = 'Quitar producto';
        btnEliminar.className = 'btn-quitar-item cursor-pointer px-1.5 text-slate-400 transition hover:text-red-400';
        btnEliminar.textContent = '✕';

        li.append(info, btnEliminar);
        fragmento.appendChild(li);
    });

    listaCarrito.appendChild(fragmento);
}

function actualizarVistaCarrito(elementos) {
    const { carritoFlotante, contadorCarrito, panelDetalle, btnToggleDetalle, listaCarrito } = elementos;
    if (!carritoFlotante || !contadorCarrito) return;

    if (carrito.length === 0) {
        carritoFlotante.classList.add('hidden');
        if (panelDetalle) panelDetalle.classList.add('hidden');
        if (btnToggleDetalle) btnToggleDetalle.textContent = 'Ver detalle ▲';
        return;
    }

    const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    contadorCarrito.textContent = `${totalItems} producto(s)`;
    carritoFlotante.classList.remove('hidden');
    renderizarListaDetalle(listaCarrito);
}

function agregarAlCarrito(nombre, cantidad, elementos) {
    const existente = carrito.find((item) => item.nombre === nombre);
    if (existente) {
        existente.cantidad += cantidad;
    } else {
        carrito.push({ nombre, cantidad });
    }

    guardarCarrito();
    actualizarVistaCarrito(elementos);
}

export function iniciarCarrito() {
    const elementos = {
        carritoFlotante: document.getElementById('carrito-flotante'),
        contadorCarrito: document.getElementById('contador-carrito'),
        panelDetalle: document.getElementById('panel-detalle-carrito'),
        btnToggleDetalle: document.getElementById('btn-toggle-detalle'),
        btnCerrarDetalle: document.getElementById('btn-cerrar-detalle'),
        listaCarrito: document.getElementById('lista-carrito'),
        btnEnviarWhatsapp: document.getElementById('btn-enviar-whatsapp'),
        btnVaciarCarrito: document.getElementById('btn-vaciar-carrito'),
    };

    actualizarVistaCarrito(elementos);

    // Abrir / cerrar el resumen desplegable
    if (elementos.btnToggleDetalle && elementos.panelDetalle) {
        elementos.btnToggleDetalle.addEventListener('click', () => {
            const estaOculto = elementos.panelDetalle.classList.toggle('hidden');
            elementos.btnToggleDetalle.textContent = estaOculto ? 'Ver detalle ▲' : 'Ocultar ▼';
        });
    }

    if (elementos.btnCerrarDetalle && elementos.panelDetalle) {
        elementos.btnCerrarDetalle.addEventListener('click', () => {
            elementos.panelDetalle.classList.add('hidden');
            if (elementos.btnToggleDetalle) elementos.btnToggleDetalle.textContent = 'Ver detalle ▲';
        });
    }

    // Quitar un ítem individual desde la lista del resumen
    if (elementos.listaCarrito) {
        elementos.listaCarrito.addEventListener('click', (e) => {
            const btnQuitar = e.target.closest('.btn-quitar-item');
            if (!btnQuitar) return;

            const indice = parseInt(btnQuitar.dataset.index, 10);
            carrito.splice(indice, 1); // Elimina 1 elemento en esa posición
            guardarCarrito();
            actualizarVistaCarrito(elementos);
        });
    }

    // Agregar productos desde las tarjetas
    document.addEventListener('click', (e) => {
        const btnAgregar = e.target.closest('.agregar-carrito');
        if (!btnAgregar) return;

        const nombre = btnAgregar.dataset.nombre || 'Producto';
        const contenedorAcciones = btnAgregar.parentElement;
        const inputCantidad = contenedorAcciones?.querySelector('.cantidad-input');
        const cantidad = Math.max(1, parseInt(inputCantidad?.value, 10) || 1);

        agregarAlCarrito(nombre, cantidad, elementos);

        if (inputCantidad) inputCantidad.value = '1';
        const textoOriginal = btnAgregar.textContent;
        btnAgregar.textContent = '¡Agregado! ✅';
        btnAgregar.disabled = true;

        setTimeout(() => {
            btnAgregar.textContent = textoOriginal;
            btnAgregar.disabled = false;
        }, 1000);
    });

    // Vaciar todo el carrito
    if (elementos.btnVaciarCarrito) {
        elementos.btnVaciarCarrito.addEventListener('click', () => {
            carrito = [];
            localStorage.removeItem(CLAVE_STORAGE);
            actualizarVistaCarrito(elementos);
        });
    }

    // Enviar pedido por WhatsApp
    if (elementos.btnEnviarWhatsapp) {
        elementos.btnEnviarWhatsapp.addEventListener('click', () => {
            if (carrito.length === 0) return;
            const detalle = carrito.map((item) => `- ${item.nombre} (x${item.cantidad})`).join('\n');
            const mensaje = encodeURIComponent(`Hola! Quisiera consultar por el siguiente pedido:\n${detalle}`);
            window.open(`https://wa.me/${TELEFONO_WHATSAPP}?text=${mensaje}`, '_blank');
        });
    }
}