const hero = document.querySelector('.regional-hero287');
if (hero) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pause = hero.querySelector('.regional-pause287');
  const lang = document.documentElement.lang.slice(0, 2);
  let paused = false, visible = true;
  function sync() {
    hero.classList.toggle('regional-running287', !paused && visible && !document.hidden && !reduced.matches && !document.body.classList.contains('motion-passive'));
  }
  pause?.addEventListener('click', () => {
    paused = !paused;
    pause.setAttribute('aria-pressed', String(paused));
    pause.setAttribute('aria-label', ({ko: paused ? '메인 애니메이션 재생' : '메인 애니메이션 일시정지', en: paused ? 'Play hero animation' : 'Pause hero animation', zh: paused ? '播放主页动画' : '暂停主页动画'})[lang] || 'Pause hero animation');
    pause.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paused ? 'm9 6 9 6-9 6Z' : 'M9 6v12M15 6v12'}"/></svg>`;
    sync();
  });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, {threshold: .12}).observe(hero);
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('site:motion-owner-change', sync);
  addEventListener('site:motion-owner-change', sync);
  reduced.addEventListener('change', sync);
  sync();
}
