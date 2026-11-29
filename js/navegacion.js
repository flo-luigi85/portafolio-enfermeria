

export function iniciarNavegacion() {
    const menuBtn = document.getElementById('menu-btn');
    const menu = document.getElementById('menu');

    if (!menuBtn || !menu) return;

    menuBtn.addEventListener('click', () => {
        const estaAbierto = menu.classList.contains('nav-menu')
            ? menu.classList.toggle('abierto')
            : !menu.classList.toggle('hidden');

        if (!menu.classList.contains('nav-menu')) {
            menu.classList.toggle('flex', estaAbierto);
        }

        // Resalta el botón hamburguesa en esmeralda mientras el menú está abierto
        menuBtn.classList.toggle('bg-emerald-100', estaAbierto);
        menuBtn.classList.toggle('text-emerald-700', estaAbierto);
    });

    menu.querySelectorAll('a').forEach((enlace) => {
        enlace.addEventListener('click', () => {
            if (window.innerWidth < 1024) {
                menu.classList.remove('abierto', 'flex');
                if (!menu.classList.contains('nav-menu')) {
                    menu.classList.add('hidden');
                }
                menuBtn.classList.remove('bg-emerald-100', 'text-emerald-700');
            }
        });
    });
}