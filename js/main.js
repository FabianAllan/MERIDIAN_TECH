// Mark that JavaScript is running, so scroll-reveal styles only apply when
// they can be undone. Without JS, all content stays visible.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
    // ---------- Mobile navigation ----------
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (navToggle && mainNav) {
        const closeNav = () => {
            mainNav.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        };

        navToggle.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') closeNav();
        });
    }

    // ---------- Header shadow once the page scrolls ----------
    const header = document.querySelector('.site-header');
    if (header) {
        const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // ---------- Scroll reveal ----------
    const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -5% 0px', threshold: 0.05 });

        revealEls.forEach(el => revealObserver.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('in-view'));
    }

    // ---------- Highlight the nav link for the section in view ----------
    const navLinks = document.querySelectorAll('.main-nav a[href^="/#"], .main-nav a[href^="#"]');
    const sections = [...navLinks]
        .map(link => document.getElementById(link.getAttribute('href').split('#')[1]))
        .filter(Boolean);

    if (sections.length && 'IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href').endsWith('#' + entry.target.id));
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });

        sections.forEach(section => sectionObserver.observe(section));
    }

    // ---------- Current year in the footer ----------
    document.querySelectorAll('[data-year]').forEach(el => {
        el.textContent = new Date().getFullYear();
    });
});

// When a case study is collapsed, scroll back to its title if it is now
// above the screen, so readers on phones aren't left far down the page.
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.case-study-more').forEach(details => {
        details.addEventListener('toggle', () => {
            if (details.open) return;
            const article = details.closest('.case-study');
            if (article && article.getBoundingClientRect().top < 0) {
                article.scrollIntoView({ block: 'start' });
            }
        });
    });
});
