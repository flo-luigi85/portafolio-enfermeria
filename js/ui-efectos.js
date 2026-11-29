export function iniciarEfectosUI() {
    // 1. Aparición suave al hacer scroll (IntersectionObserver)
    const elementos = document.querySelectorAll('.revelar');
    if (elementos.length > 0) {
        const observador = new IntersectionObserver(
            (entradas) => {
                entradas.forEach((entrada) => {
                    if (entrada.isIntersecting) {
                        entrada.target.classList.add('visible');
                        observador.unobserve(entrada.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        elementos.forEach((el) => observador.observe(el));
    }

    // 2. Botón "Ver más / Ver menos" para los cursos en formacion.html
    const btnCursos = document.getElementById('btn-toggle-cursos');
    const cursosExtra = document.querySelectorAll('.curso-extra');
    if (btnCursos && cursosExtra.length > 0) {
        let expandido = false;
        btnCursos.addEventListener('click', () => {
            expandido = !expandido;
            cursosExtra.forEach((curso) => curso.classList.toggle('hidden', !expandido));
            btnCursos.textContent = expandido
                ? 'Mostrar menos certificaciones ▲'
                : 'Ver las 16 certificaciones y cursos ▼';
        });
    }
}