const btn = document.querySelector('.hamburger');
const close_btn = document.querySelector('.overlay-close');
const overlay = document.querySelector('#tab-overlay');

btn.addEventListener('click', () => {
  const isOpen = overlay.classList.toggle('open');
});
close_btn.addEventListener('click', () => {
  const isOpen = overlay.classList.toggle('open');
});
