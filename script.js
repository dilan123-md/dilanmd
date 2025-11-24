const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar) {
  bar.addEventListener('click', () => {
    nav.classList.toggle('active'); // Open menu
  });
}

if (close) {
  close.addEventListener('click', () => {
    nav.classList.remove('active'); // Close menu
  });
}

