const btn = document.querySelector('.hamburger');
const close_btn = document.querySelector('.overlay-close');
const overlay = document.querySelector('#tab-overlay');

btn.addEventListener('click', () => {
  const isOpen = overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
});
close_btn.addEventListener('click', () => {
  const isOpen = overlay.classList.remove('open');
  document.body.style.overflow = '';
});

const mediaQuery = window.matchMedia('(max-width: 600px)');

mediaQuery.addEventListener('change', (e) => {
  if (!e.matches) {
    overlay.classList.remove('open');
  }
});
