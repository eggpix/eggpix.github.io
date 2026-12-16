const btn = document.querySelector('.hamburger');
const close_btn = document.querySelector('.overlay-close');
const overlay = document.getElementById('tab-overlay');

btn.addEventListener('click', () => {
  overlay.showModal();
});
close_btn.addEventListener('click', () => {
  overlay.close();
});

const mediaQuery = window.matchMedia('(max-width: 600px)');

mediaQuery.addEventListener('change', (e) => {
  if (!e.matches) {
    overlay.close();
  }
});
