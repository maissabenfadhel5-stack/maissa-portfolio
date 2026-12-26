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

/* Total en direct et demande de rendez-vous (simulée : rien n'est envoyé) */
const form = document.querySelector('#booking');
const chosen = () => [...form.querySelectorAll('input[name="service"]:checked')];
const result = document.querySelector('#result');
form.date.min = new Date().toLocaleDateString('en-CA');
form.addEventListener('change', () => {
  const list = chosen();
  const total = (key) => list.reduce((sum, input) => sum + Number(input.dataset[key]), 0);
  document.querySelector('#summary').textContent = list.length
    ? `${list.map((i) => i.value).join(', ')} · ${total('min')} min · ${total('price')} DT`
    : 'Aucune prestation choisie.';
  result.textContent = '';
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  result.textContent = chosen().length
    ? `Merci ${form.prenom.value} ! Démonstration : aucune demande n'est réellement envoyée.`
    : 'Choisissez au moins une prestation.';
});
