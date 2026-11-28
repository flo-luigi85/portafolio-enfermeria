const API_URL = 'https://fakestoreapi.com/products?limit=8';

function crearTarjetaApi(producto) {
    const card = document.createElement('div');
    card.className =
        'bg-white rounded-2xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between relative group';

    const badge = document.createElement('span');
    badge.className = 'badge-disponible';
    badge.textContent = `$${Number(producto.price).toFixed(2)}`;

    const body = document.createElement('div');

    const imgBox = document.createElement('div');
    imgBox.className =
        'h-48 w-full overflow-hidden rounded-xl mb-4 bg-white flex items-center justify-center p-2 cursor-zoom-in relative';

    const img = document.createElement('img');
    img.src = producto.image;
    img.alt = producto.title;
    img.loading = 'lazy';
    img.className =
        'h-full w-full object-contain img-ampliable transition duration-300 group-hover:scale-110';
    imgBox.appendChild(img);

    const titulo = document.createElement('h3');
    titulo.className = 'text-sm font-bold text-slate-800 text-center mb-1 line-clamp-2';
    titulo.textContent = producto.title;

    const desc = document.createElement('p');
    desc.className = 'text-slate-500 text-xs text-center mb-4 line-clamp-2 min-h-[32px]';
    desc.textContent = producto.description;

    body.append(imgBox, titulo, desc);

    const footer = document.createElement('div');
    footer.className = 'flex items-center gap-2 pt-2 border-t border-slate-100';

    const inputCantidad = document.createElement('input');
    inputCantidad.type = 'number';
    inputCantidad.min = '1';
    inputCantidad.value = '1';
    inputCantidad.className =
        'cantidad-input w-12 text-center border border-slate-300 rounded-xl py-2 text-sm font-bold text-slate-700 focus:outline-indigo-500';

    const btnAgregar = document.createElement('button');
    btnAgregar.type = 'button';
    btnAgregar.className = 'btn-agregar agregar-carrito';
    btnAgregar.dataset.nombre = producto.title;
    btnAgregar.textContent = '🛒 Agregar';

    footer.append(inputCantidad, btnAgregar);
    card.append(badge, body, footer);

    return card;
}

export async function iniciarCatalogoApi() {
    const contenedor = document.getElementById('catalogo-api');
    const estadoApi = document.getElementById('estado-api');
    if (!contenedor) return;

    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`Error HTTP ${res.status}`);

        const productos = await res.json();
        if (estadoApi) estadoApi.remove();

        const fragmento = document.createDocumentFragment();
        productos.forEach((producto) => {
            fragmento.appendChild(crearTarjetaApi(producto));
        });

        contenedor.innerHTML = '';
        contenedor.appendChild(fragmento);
    } catch (error) {
        console.error('Error al consumir Fake Store API:', error);
        if (estadoApi) {
            estadoApi.textContent = 'No se pudieron cargar los productos de la API.';
            estadoApi.classList.replace('text-slate-500', 'text-red-600');
        }
    }
}