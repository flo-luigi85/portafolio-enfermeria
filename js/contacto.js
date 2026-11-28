
const TELEFONO_WHATSAPP = '5491153176976';
const CLAVE_STORAGE = 'carrito_cuidado_enfermero';

export function iniciarContacto() {
    const form = document.getElementById('form-contacto');
    if (!form) return;

    const btnEnviar = document.getElementById('btn-enviar-form');
    const btnConsultaWa = document.getElementById('btn-consulta-wa');
    const estado = document.getElementById('estado-formulario');
    const btnCargarPedido = document.getElementById('btn-cargar-pedido');
    const selectServicio = document.getElementById('servicio');
    const textareaMensaje = document.getElementById('mensaje');

    // 1. Adjuntar carrito guardado desde localStorage si hay productos
    const carritoGuardado = JSON.parse(localStorage.getItem(CLAVE_STORAGE)) || [];
    if (btnCargarPedido && carritoGuardado.length > 0) {
        btnCargarPedido.classList.remove('hidden');

        btnCargarPedido.addEventListener('click', () => {
            const lista = carritoGuardado
                .map((item) => `- ${item.nombre} (x${item.cantidad})`)
                .join('\n');

            if (selectServicio) selectServicio.value = 'Venta de Insumos Hospitalarios';
            if (textareaMensaje) {
                textareaMensaje.value = `Hola, quisiera consultar disponibilidad por los siguientes insumos:\n${lista}`;
            }
            btnCargarPedido.textContent = 'Pedido adjuntado ✓';
            btnCargarPedido.disabled = true;
        });
    }

    // 2. Envío a Netlify Forms sin recargar ni salir de la página
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const textoOriginal = btnEnviar.textContent;
        btnEnviar.textContent = 'Enviando...';
        btnEnviar.disabled = true;

        const formData = new FormData(form);

        try {
            const respuesta = await fetch(form.getAttribute('action') || window.location.pathname, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(formData).toString(),
            });

            if (!respuesta.ok) throw new Error(`Error HTTP ${respuesta.status}`);

            estado.classList.remove('hidden', 'text-red-600');
            estado.classList.add('text-emerald-600');
            estado.textContent = '¡Consulta recibida! Te responderemos a la brevedad.';
            form.reset();
        } catch (error) {
            estado.classList.remove('hidden', 'text-emerald-600');
            estado.classList.add('text-red-600');
            estado.textContent = 'Hubo un problema al enviar. Probá enviando por WhatsApp.';
        } finally {
            btnEnviar.textContent = textoOriginal;
            btnEnviar.disabled = false;
        }
    });

    // 3. Botón alternativo para mandar los mismos datos por WhatsApp
    if (btnConsultaWa) {
        btnConsultaWa.addEventListener('click', () => {
            if (!form.reportValidity()) return;

            const datos = new FormData(form);
            const texto = encodeURIComponent(
                `Hola! Nueva consulta desde la web CuidadoEnfermero:\n\n` +
                `*Nombre:* ${datos.get('nombre')}\n` +
                `*Teléfono:* ${datos.get('telefono')}\n` +
                `*Email:* ${datos.get('email')}\n` +
                `*Motivo:* ${datos.get('servicio')}\n` +
                `*Detalle:* ${datos.get('mensaje')}`
            );
            window.open(`https://wa.me/${TELEFONO_WHATSAPP}?text=${texto}`, '_blank');
        });
    }
}