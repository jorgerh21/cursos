// Funcionalidad Modal Cursos
document.querySelectorAll('.tarjeta-curso').forEach(tarjeta => {
    tarjeta.addEventListener('click', function(e) {
        // Ignorar clics en botones de cierre o enlaces
        if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.classList.contains('modal-cerrar')) return;
        
        const wrapper = this.closest('.curso-wrapper');
        wrapper.classList.add('modal-abierto');
    });
});

document.querySelectorAll('.modal-cerrar').forEach(boton => {
    boton.addEventListener('click', function(e) {
        e.stopPropagation();
        const wrapper = this.closest('.curso-wrapper');
        wrapper.classList.remove('modal-abierto');
    });
});

// Cerrar modales al hacer clic fuera
window.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-curso')) {
        e.target.closest('.curso-wrapper').classList.remove('modal-abierto');
    }
});

// Funcionalidad FAQ Acordeón
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentNode;
        
        // Cierra los otros abiertos si se desea (opcional)
        document.querySelectorAll('.faq-item').forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });

        // Alternar el actual
        item.classList.toggle('active');
    });
});

// Smooth Scroll para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});