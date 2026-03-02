document.addEventListener("DOMContentLoaded", () => {
    createStarryBackground();

    // Escuchar toques en la pantalla (mobile) y clicks del ratón (desktop)
    document.body.addEventListener('click', handleInteraction);
    document.body.addEventListener('touchstart', handleTouch, { passive: false });

    // Lógica para el Modal
    setupModal();
});

function setupModal() {
    const modal = document.getElementById('letter-modal');
    const btn = document.getElementById('letter-btn');
    const closeBtn = document.querySelector('.close-btn');

    // Evitar que hacer clic en los botones genere flores detrás de ellos
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        modal.classList.add('show');
    });

    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        modal.classList.remove('show');
    });

    // Cerrar el modal tocando fuera de la carta
    modal.addEventListener('click', (e) => {
        e.stopPropagation();
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });

    // Evitar generar flores al interactuar con el interior del modal
    modal.querySelector('.modal-content').addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

function handleTouch(e) {
    // Para no bloquear completamente si necesitan scrollear (aunque está desactivado el scroll), no usamos e.preventDefault()
    // Generamos flores para cada dedo que toque la pantalla simultáneamente
    for (let i = 0; i < e.changedTouches.length; i++) {
        const touch = e.changedTouches[i];
        spawnFlower(touch.clientX, touch.clientY);
    }
}

function handleInteraction(e) {
    // Si fue tocado por ratón, generamos en las coordenadas exactas
    spawnFlower(e.clientX, e.clientY);
}

const flowerPalettes = [
    { start: '#ffb8c6', end: '#e86ba4' }, // Rosa
    { start: '#e2b8ff', end: '#a46be8' }, // Morado
    { start: '#b8e8ff', end: '#6bcbea' }, // Azul claro
    { start: '#ffe8b8', end: '#e8b76b' }, // Dorado
    { start: '#ffb8b8', end: '#e86b6b' }, // Rojo/Coral
    { start: '#ffffff', end: '#d4d4d4' }  // Blanco
];

const flowerShapes = [
    // Loto (8 pétalos)
    (gradientId) => `
        <g transform="translate(50, 50) scale(0.9)">
            <!-- Pétalos de atrás -->
            <path d="M0,0 C-20,-40 -40,-20 0,-60 C40,-20 20,-40 0,0" fill="url(#${gradientId})" transform="rotate(45)" opacity="0.8" />
            <path d="M0,0 C-20,-40 -40,-20 0,-60 C40,-20 20,-40 0,0" fill="url(#${gradientId})" transform="rotate(135)" opacity="0.8" />
            <path d="M0,0 C-20,-40 -40,-20 0,-60 C40,-20 20,-40 0,0" fill="url(#${gradientId})" transform="rotate(225)" opacity="0.8" />
            <path d="M0,0 C-20,-40 -40,-20 0,-60 C40,-20 20,-40 0,0" fill="url(#${gradientId})" transform="rotate(315)" opacity="0.8" />
            <!-- Pétalos frontales -->
            <path d="M0,0 C-15,-30 -30,-15 0,-50 C30,-15 15,-30 0,0" fill="url(#${gradientId})" transform="rotate(0)" />
            <path d="M0,0 C-15,-30 -30,-15 0,-50 C30,-15 15,-30 0,0" fill="url(#${gradientId})" transform="rotate(90)" />
            <path d="M0,0 C-15,-30 -30,-15 0,-50 C30,-15 15,-30 0,0" fill="url(#${gradientId})" transform="rotate(180)" />
            <path d="M0,0 C-15,-30 -30,-15 0,-50 C30,-15 15,-30 0,0" fill="url(#${gradientId})" transform="rotate(270)" />
            <!-- Centro brillante -->
            <circle cx="0" cy="0" r="8" fill="#ffebd6" />
        </g>
    `,
    // Margarita (12 pétalos finos)
    (gradientId) => {
        let petals = '';
        for (let i = 0; i < 12; i++) {
            petals += `<path d="M0,0 C-10,-20 -10,-40 0,-55 C10,-40 10,-20 0,0" fill="url(#${gradientId})" transform="rotate(${i * 30})" />`;
        }
        return `
        <g transform="translate(50, 50) scale(0.9)">
            ${petals}
            <circle cx="0" cy="0" r="12" fill="#ffebd6" />
            <circle cx="0" cy="0" r="8" fill="#e8b76b" />
        </g>
        `;
    },
    // Lirio (6 pétalos puntiagudos)
    (gradientId) => {
        let petals = '';
        for (let i = 0; i < 6; i++) {
            petals += `<path d="M0,0 Q-15,-25 0,-60 Q15,-25 0,0" fill="url(#${gradientId})" transform="rotate(${i * 60})" />`;
        }
        return `
        <g transform="translate(50, 50) scale(0.9)">
            ${petals}
            <circle cx="0" cy="0" r="6" fill="#ffffff" />
        </g>
        `;
    },
    // Corazón
    (gradientId) => `
        <g transform="translate(50, 25) scale(0.65)">
            <path d="M0,15 C-20,-15 -60,5 -60,35 C-60,65 0,110 0,110 C0,110 60,65 60,35 C60,5 20,-15 0,15 Z" fill="url(#${gradientId})" filter="drop-shadow(0 0 5px rgba(255,184,198,0.5))" />
            <circle cx="-20" cy="25" r="8" fill="#ffffff" opacity="0.4" />
        </g>
    `
];

let flowerCounter = 0;

function spawnFlower(x, y) {
    const container = document.getElementById('flower-container');
    const flower = document.createElement('div');
    flower.classList.add('flower');

    // Propiedades aleatorias para hacerlo más orgánico y natural
    const size = Math.random() * 50 + 70; // Tamaño entre 70px y 120px
    const duration = Math.random() * 2.5 + 3.5; // Duración anim entre 3.5s y 6s
    const startRot = Math.random() * 360;
    const finalRot = (Math.random() - 0.5) * 180; // Rotará entre -90 y 90 grados al flotar
    const moveX = (Math.random() - 0.5) * 150; // Se moverá hacia los lados entre -75px y 75px
    const moveY = Math.random() * 150 + 150; // Subirá entre 150px y 300px

    flower.style.width = `${size}px`;
    flower.style.height = `${size}px`;
    flower.style.left = `${x}px`;
    flower.style.top = `${y}px`;

    // Custom properties para el @keyframes
    flower.style.setProperty('--duration', `${duration}s`);
    flower.style.setProperty('--start-rot', `${startRot}deg`);
    flower.style.setProperty('--rot', `${finalRot}deg`);
    flower.style.setProperty('--move-x', `${moveX}px`);
    flower.style.setProperty('--move-y', `${moveY}px`);

    // Selección aleatoria de color y forma
    const palette = flowerPalettes[Math.floor(Math.random() * flowerPalettes.length)];
    const shapeRender = flowerShapes[Math.floor(Math.random() * flowerShapes.length)];

    flowerCounter++;
    const gradientId = `flowerGrad${flowerCounter}`;

    // SVG dinámico
    flower.innerHTML = `
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="${gradientId}" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="${palette.start}" />
                    <stop offset="100%" stop-color="${palette.end}" />
                </linearGradient>
            </defs>
            ${shapeRender(gradientId)}
        </svg>
    `;

    container.appendChild(flower);

    // Eliminar la flor del DOM después de que termine la animación para mejorar el rendimiento
    setTimeout(() => {
        if (container.contains(flower)) {
            flower.remove();
        }
    }, duration * 1000);
}

// Crear fondo de estrellas suaves
function createStarryBackground() {
    const starCount = 60;
    const body = document.body;
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');

        // Propiedades aleatorias para estrellas
        const size = Math.random() * 2.5 + 0.5;
        const x = Math.random() * 100; // Porcentaje vw
        const y = Math.random() * 100; // Porcentaje vh
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 5;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${x}vw`;
        star.style.top = `${y}vh`;
        star.style.animationDuration = `${duration}s`;
        star.style.animationDelay = `${delay}s`;

        body.appendChild(star);
    }
}
