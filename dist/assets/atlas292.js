(() => {
  const hero = document.querySelector('.atlas-hero');
  const button = hero?.querySelector('.atlas-pause');
  if (!hero || !button) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  let visible = true;
  const sync = () => hero.classList.toggle('atlas-paused', paused || !visible || document.hidden || reduce.matches);
  button.addEventListener('click', () => {
    paused = !paused;
    button.setAttribute('aria-pressed', String(paused));
    button.setAttribute('aria-label', paused ? button.dataset.play : button.dataset.pause);
    button.querySelector('path').setAttribute('d', paused ? 'm7 4 8 6-8 6Z' : 'M7 5v10M13 5v10');
    sync();
  });
  if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, {threshold: .1}).observe(hero);
  document.addEventListener('visibilitychange', sync);
  reduce.addEventListener('change', sync);
  sync();
})();
