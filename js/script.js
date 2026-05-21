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

// Funcionalidad del Carrusel de Cursos
document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.carousel-track');
    const container = document.querySelector('.carousel-track-container');
    if (!track || !container) return;

    const cards = Array.from(track.children);
    const nextButton = document.querySelector('.next-btn');
    const prevButton = document.querySelector('.prev-btn');
    const dotsContainer = document.querySelector('.carousel-dots');

    let currentIndex = 0;

    // Calcular cuántas tarjetas son visibles a la vez según el ancho de pantalla
    function getVisibleCardsCount() {
        const width = window.innerWidth;
        if (width <= 768) return 1;
        if (width <= 992) return 2;
        return 3;
    }

    // Crear puntos indicadores
    function setupDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        const visibleCards = getVisibleCardsCount();
        const dotsCount = Math.max(1, cards.length - visibleCards + 1);

        for (let i = 0; i < dotsCount; i++) {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            if (i === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Ir a slide ${i + 1}`);
            dot.addEventListener('click', () => {
                moveToSlide(i);
            });
            dotsContainer.appendChild(dot);
        }
    }

    // Mover carrusel a un índice específico
    function moveToSlide(index) {
        if (cards.length === 0) return;
        const visibleCards = getVisibleCardsCount();
        const maxIndex = Math.max(0, cards.length - visibleCards);
        currentIndex = Math.min(Math.max(0, index), maxIndex);

        // Calcular el desplazamiento
        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
        const amountToMove = currentIndex * (cardWidth + gap);

        track.style.transform = `translateX(-${amountToMove}px)`;

        // Actualizar puntos activos
        if (dotsContainer) {
            const dots = Array.from(dotsContainer.children);
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });
        }

        // Habilitar/Deshabilitar botones
        if (prevButton) prevButton.disabled = currentIndex === 0;
        if (nextButton) nextButton.disabled = currentIndex === maxIndex;
    }

    // Navegar con flechas
    if (nextButton) {
        nextButton.addEventListener('click', () => {
            moveToSlide(currentIndex + 1);
        });
    }

    if (prevButton) {
        prevButton.addEventListener('click', () => {
            moveToSlide(currentIndex - 1);
        });
    }

    // Inicializar carrusel
    setupDots();
    moveToSlide(0);

    // Reajustar en cambio de tamaño de pantalla
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            setupDots();
            moveToSlide(currentIndex);
        }, 100);
    });
});