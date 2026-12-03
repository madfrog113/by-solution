/* Give the site's illustrative icons the same softly extruded motion language. */
const selector431 = '.topic429-icon svg,svg.workflow-art252,.workshop-stage>svg,svg.process368-icon,svg.adoption-art262';
const icons431 = new Set();
const reduced431 = matchMedia('(prefers-reduced-motion: reduce)');
function paused431() {
  if (document.hidden || reduced431.matches || document.body.classList.contains('motion-passive')) return true;
  return [...document.querySelectorAll('button[aria-pressed="true"]')].some(button => button.hasAttribute('data-pause-label') || /pause|motion|animation|일시정지|움직임|애니메이션|暂停/i.test(button.getAttribute('aria-label') || ''));
}
function sync431() { const paused = paused431(); icons431.forEach(icon => icon.classList.toggle('icon431-paused', paused)); }
const observer431 = 'IntersectionObserver' in window ? new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('icon431-active', entry.isIntersecting)), { threshold: 0 }) : null;
function enhance431() {
  for (const icon of icons431) if (!icon.isConnected) { observer431?.unobserve(icon); icons431.delete(icon); }
  document.querySelectorAll(selector431).forEach(icon => {
    if (icons431.has(icon)) return;
    icons431.add(icon);
    icon.classList.add('icon431-dimensional');
    icon.parentElement.classList.add('icon431-perspective');
    if (observer431) observer431.observe(icon); else icon.classList.add('icon431-active');
  });
  sync431();
}
enhance431();
document.addEventListener('topic:icon-change431', enhance431);
document.addEventListener('materials:category-change', () => queueMicrotask(enhance431));
document.addEventListener('visibilitychange', sync431);
reduced431.addEventListener('change', sync431);
const stateObserver431 = new MutationObserver(sync431);
stateObserver431.observe(document.body, { attributes: true, attributeFilter: ['class'] });
document.querySelectorAll('button[aria-pressed]').forEach(button => stateObserver431.observe(button, { attributes: true, attributeFilter: ['aria-pressed'] }));
const symbol431 = document.querySelector('.material-symbol301');
if (symbol431) new MutationObserver(enhance431).observe(symbol431, { childList: true });
addEventListener('pagehide', event => { if (!event.persisted) { observer431?.disconnect(); stateObserver431.disconnect(); } });
