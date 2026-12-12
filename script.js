const navbar = document.getElementById('navbar');
const logoDefault = document.getElementById('logoDefault');
const logoScrolled = document.getElementById('logoScrolled');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

lucide.createIcons();