// splash screen
const splash = document.getElementById('splash');

function dismissSplash() {
    splash.classList.add('hide');
    splash.addEventListener('transitionend', () => {
        splash.style.display = 'none';
    }, { once: true });
}

setTimeout(dismissSplash, 2000);
splash.addEventListener('click', dismissSplash, { once: true });

// navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');

navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
});

document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    });
});