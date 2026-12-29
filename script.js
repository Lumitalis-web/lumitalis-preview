// File previews need an explicit filename; hosted navigation keeps clean URLs.
if (window.location.protocol === 'file:') {
  document.querySelectorAll('a[href]').forEach(link => {
    const target = new URL(link.getAttribute('href'), document.baseURI);
    if (target.protocol === 'file:' && target.pathname.endsWith('/')) {
      target.pathname += 'index.html';
      link.href = target.href;
    }
  });
}

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Menü öffnen');
  navigation?.classList.remove('is-open');
}
menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Menü öffnen' : 'Menü schließen');
  navigation.classList.toggle('is-open', !isOpen);
});
navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => { if (!event.target.closest('.nav-inner')) closeMenu(); });
window.matchMedia('(min-width: 961px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

const jobDialog = document.querySelector('#job-dialog');
document.querySelector('[data-open-job]')?.addEventListener('click', () => jobDialog.showModal());
document.querySelector('.close-dialog')?.addEventListener('click', () => jobDialog.close());
jobDialog?.addEventListener('click', event => { if (event.target === jobDialog) {
  const rect = jobDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) jobDialog.close();
}});
jobDialog?.addEventListener('close', () => { document.querySelector('[data-open-job]')?.focus(); });
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// Keep image failures readable without hiding text or actions.
document.querySelectorAll('.hero-image, .about-visual > img').forEach(image => {
  image.addEventListener('error', () => image.parentElement.classList.add('image-unavailable'));
});
