/* Comportamento comum dos modelos: entrada ao rolar, botões magnéticos e posição do mouse em variáveis CSS. */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = 'IntersectionObserver' in window && !calm
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' })
    : null;
  $$('.rv').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));
  if (!calm && matchMedia('(hover: hover)').matches) {
    addEventListener('pointermove', (e) => { document.documentElement.style.setProperty('--mx', e.clientX + 'px'); document.documentElement.style.setProperty('--my', e.clientY + 'px'); }, { passive: true });
    $$('[data-mag]').forEach((b) => {
      b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.translate = ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.22).toFixed(1) + 'px'; });
      b.addEventListener('pointerleave', () => { b.style.translate = '0 0'; });
    });
  }
})();
