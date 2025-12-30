// Mobile menu toggle
const burger = document.querySelector('.burger');
const menu = document.getElementById('mobileMenu');

if (burger && menu) {
  burger.addEventListener('click', () => {
    const isOpen = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!isOpen));
    menu.hidden = isOpen;
  });
}