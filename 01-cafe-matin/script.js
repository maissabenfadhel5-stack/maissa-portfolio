const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '✕' : '☰';
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

/* Filtres : un bouton data-filter affiche les éléments data-cat correspondants */
document.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  document.querySelectorAll('[data-cat]').forEach((item) => {
    item.hidden = button.dataset.filter !== 'tout' && item.dataset.cat !== button.dataset.filter;
  });
}));

/* Ouvert ou fermé, selon l'heure de Tunis */
const hour = Number(new Intl.DateTimeFormat('fr-FR', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Africa/Tunis' }).format(new Date()).replace(/\D/g, ''));
const badge = document.querySelector('#open');
const isOpen = hour >= 7 && hour < 20;
badge.textContent = isOpen ? 'Ouvert maintenant, jusqu’à 20:00' : 'Fermé, ouverture à 07:00';
badge.classList.toggle('closed', !isOpen);
badge.hidden = false;
