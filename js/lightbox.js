export function iniciarLightbox() {
    const modalImagen = document.getElementById('modal-imagen');
    const imagenModalSrc = document.getElementById('imagen-modal-src');
    const cerrarModal = document.getElementById('cerrar-modal');

    if (!modalImagen || !imagenModalSrc) return;

    document.addEventListener('click', (e) => {
        const img = e.target.closest('.img-ampliable');
        if (img) {
            imagenModalSrc.src = img.src;
            imagenModalSrc.alt = img.alt || 'Vista ampliada';
            modalImagen.classList.remove('hidden');
        }
    });

    if (cerrarModal) {
        cerrarModal.addEventListener('click', () => modalImagen.classList.add('hidden'));
    }

    modalImagen.addEventListener('click', (e) => {
        if (e.target === modalImagen) modalImagen.classList.add('hidden');
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modalImagen.classList.contains('hidden')) {
            modalImagen.classList.add('hidden');
        }
    });
}