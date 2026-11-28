export function iniciarNavegacion() {
    const btnMenu = document.getElementById('menu-btn');
    const menuNavegacion = document.getElementById('menu');

    if (!btnMenu || !menuNavegacion) return;

    btnMenu.addEventListener('click', () => {
        menuNavegacion.classList.toggle('hidden');
    });

    // Cierra el menú móvil automáticamente al tocar cualquier enlace
    menuNavegacion.addEventListener('click', (e) => {
        if (e.target.closest('a') && !menuNavegacion.classList.contains('hidden')) {
            menuNavegacion.classList.add('hidden');
        }
    });
}