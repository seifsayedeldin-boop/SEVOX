particlesJS("particles-js", {
    "particles": {
        "number": { "value": 60 },
        "color": { "value": "#00f0ff" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.4 },
        "size": { "value": 3, "random": true },
        "line_linked": { "enable": true, "distance": 150, "color": "#ff0055", "opacity": 0.3, "width": 1 },
        "move": { "enable": true, "speed": 1.5 }
    },
    "interactivity": { "events": { "onhover": { "enable": true, "mode": "grab" } } }
});

// تبديل الثيم
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    document.body.classList.toggle('dark-theme');
});

// تبديل اللغة (AR / EN)
const langBtn = document.getElementById('lang-toggle');
let currentLang = 'AR';

langBtn.addEventListener('click', () => {
    if (currentLang === 'AR') {
        currentLang = 'EN';
        langBtn.innerText = 'AR';
        document.documentElement.dir = 'ltr';
        document.documentElement.lang = 'en';
        updateLanguage('en');
    } else {
        currentLang = 'AR';
        langBtn.innerText = 'EN';
        document.documentElement.dir = 'rtl';
        document.documentElement.lang = 'ar';
        updateLanguage('ar');
    }
});

function updateLanguage(lang) {
    const elements = document.querySelectorAll('[data-ar]');
    elements.forEach(el => {
        if (lang === 'en') {
            el.innerText = el.getAttribute('data-en');
        } else {
            el.innerText = el.getAttribute('data-ar');
        }
    });
}

// تأثير 3D للكروت
const cards = document.querySelectorAll('.cyber-card');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = (y - rect.height / 2) / 12;
        const rotateY = (rect.width / 2 - x) / 12;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
});