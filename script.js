document.addEventListener('DOMContentLoaded', () => {
    const cursorGlow = document.getElementById('cursorGlow');
    const cardWrapper = document.getElementById('cardWrapper');

    // 1. Mouse Follower Effect for Background Glow
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let glowX = mouseX;
    let glowY = mouseY;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateGlow() {
        glowX += (mouseX - glowX) * 0.1;
        glowY += (mouseY - glowY) * 0.1;

        if (cursorGlow) {
            cursorGlow.style.left = `${glowX}px`;
            cursorGlow.style.top = `${glowY}px`;
        }

        requestAnimationFrame(animateGlow);
    }
    animateGlow();

    // 2. 3D Tilt Effect on Central Card
    if (cardWrapper) {
        cardWrapper.addEventListener('mousemove', (e) => {
            const rect = cardWrapper.getBoundingClientRect();
            const x = e.clientX - rect.left; // mouse position inside card
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Calculate tilt angle (-10deg to 10deg)
            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;

            cardWrapper.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        cardWrapper.addEventListener('mouseleave', () => {
            cardWrapper.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    }

    // 3. Interactive Sparkle Particles on Click
    document.addEventListener('click', (e) => {
        createSparkles(e.clientX, e.clientY);
    });

    function createSparkles(x, y) {
        const particleCount = 10;
        const colors = ['#38bdf8', '#2563eb', '#60a5fa', '#0284c7', '#ffffff'];

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'click-sparkle';

            const size = Math.random() * 6 + 4;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const angle = (Math.PI * 2 * i) / particleCount;
            const distance = Math.random() * 40 + 30;

            const destinationX = Math.cos(angle) * distance;
            const destinationY = Math.sin(angle) * distance;

            Object.assign(particle.style, {
                position: 'fixed',
                left: `${x}px`,
                top: `${y}px`,
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: color,
                borderRadius: '50%',
                pointerEvents: 'none',
                zIndex: '9999',
                boxShadow: `0 0 10px ${color}`,
                transition: 'all 0.6s cubic-bezier(0.1, 0.8, 0.3, 1)',
                opacity: '1'
            });

            document.body.appendChild(particle);

            requestAnimationFrame(() => {
                particle.style.transform = `translate(${destinationX}px, ${destinationY}px) scale(0)`;
                particle.style.opacity = '0';
            });

            setTimeout(() => {
                particle.remove();
            }, 600);
        }
    }
});
