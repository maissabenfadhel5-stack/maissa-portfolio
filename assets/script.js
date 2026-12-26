/* Apparition douce au défilement */
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.remove('hidden'); observer.unobserve(entry.target); }
  }), { rootMargin: '0px 0px -60px' });
  document.querySelectorAll('.reveal').forEach((el) => { el.classList.add('hidden'); observer.observe(el); });
}

/* Copier l'adresse e-mail */
document.querySelector('#copy').addEventListener('click', async (event) => {
  const { mail } = event.currentTarget.dataset;
  const message = document.querySelector('#copied');
  try { await navigator.clipboard.writeText(mail); message.textContent = 'Adresse copiée : ' + mail; }
  catch { message.textContent = mail; }
});
