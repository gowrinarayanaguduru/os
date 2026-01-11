document.addEventListener('DOMContentLoaded', () => {
    // 1. Mouse Glow
    const glow = document.querySelector('.cursor-glow');
    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });

    // 2. Parallax Disc
    const disc = document.querySelector('.iso-disc');
    document.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth / 2 - e.clientX) / 30;
        const y = (window.innerHeight / 2 - e.clientY) / 30;

        disc.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
    });

    // 3. Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 4. Glitch Text Effect (Simple)
    const glitch = document.querySelector('.glitch-text');
    setInterval(() => {
        glitch.style.textShadow = `2px 2px #ff0055, -2px -2px #7000ff`;
        setTimeout(() => {
            glitch.style.textShadow = 'none';
        }, 100);
    }, 3000);
});
