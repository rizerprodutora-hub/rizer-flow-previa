// Página de venda do curso: rolagem suave (Lenis) e animações discretas, sempre como melhoria.
// Sem JS, ou para quem pede menos movimento, tudo aparece no lugar. Também: a galeria dos posts
// (toque num post abre o carrossel inteiro) e a barra de compra que some quando outro botão está na tela.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  root.classList.add('reveal-ok');

  // ---------------------------------------------------------------- textos e blocos sobem ao aparecer
  const ups = $$('[data-up]');
  if ('IntersectionObserver' in window && !calm) {
    const io = new IntersectionObserver((items) => items.forEach((it) => { if (it.isIntersecting) { it.target.classList.add('seen'); io.unobserve(it.target); } }), { rootMargin: '0px 0px -8% 0px' });
    ups.forEach((el) => io.observe(el));
  } else ups.forEach((el) => el.classList.add('seen'));

  // ---------------------------------------------------------------- rolagem suave (no toque do celular fica a nativa)
  let lenis = null;
  if (window.Lenis && !calm) {
    lenis = new window.Lenis({ lerp: 0.1, anchors: true });
    const frame = (t) => { lenis.raf(t); requestAnimationFrame(frame); };
    requestAnimationFrame(frame);
  }

  // ---------------------------------------------------------------- profundidade: o leque sobe mais devagar; a parede gira de leve
  const fan = $('.c-fan');
  const hero = $('.c-hero');
  const wall = $('.c-wall');
  if (!calm) {
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = innerHeight;
      if (fan && hero) {
        const r = hero.getBoundingClientRect();
        const p = clamp(-r.top / Math.max(1, r.height), 0, 1);
        fan.style.translate = `0 ${(-40 * p).toFixed(1)}px`;
      }
      if (wall) {
        const r = wall.getBoundingClientRect();
        const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
        wall.style.setProperty('--tilt', `${(8 - 12 * p).toFixed(2)}deg`);
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    update();
  }

  // ---------------------------------------------------------------- galeria: o toque num post abre o carrossel inteiro
  const styles = (() => { try { return JSON.parse(($('[data-styles]') || {}).textContent || '[]'); } catch { return []; } })();
  const gallery = $('[data-gallery]');
  const photos = $('[data-gallery-photos]');
  const foot = $('[data-gallery-foot]');
  const count = () => {
    if (!photos || !foot || !photos.children.length) return;
    const w = photos.firstElementChild.offsetWidth + 12;
    const i = Math.round(photos.scrollLeft / Math.max(1, w));
    foot.textContent = `${Math.min(i + 1, photos.children.length)} de ${photos.children.length} · arraste para o lado`;
  };
  if (gallery && gallery.showModal && styles.length) {
    photos.addEventListener('scroll', count, { passive: true });
    $('[data-gallery-close]').addEventListener('click', () => gallery.close());
    gallery.addEventListener('click', (e) => { if (e.target === gallery || e.target === photos) gallery.close(); });
    gallery.addEventListener('close', () => lenis && lenis.start());
    $$('[data-style]').forEach((a) => a.addEventListener('click', (e) => {
      const x = styles[+a.dataset.style];
      if (!x) return;
      e.preventDefault();
      $('[data-gallery-name]').textContent = `${x.nome}${x.nicho ? ` · ${x.nicho}` : ''}`;
      photos.innerHTML = x.imagens.map((u, i) => `<img src="${u}" alt="Post ${i + 1} do exemplo ${x.nome}" decoding="async">`).join('');
      gallery.showModal();
      if (lenis) lenis.stop();
      const j = +a.dataset.slide || 0;
      requestAnimationFrame(() => { const t = photos.children[j]; photos.scrollLeft = t ? t.offsetLeft - (photos.clientWidth - t.clientWidth) / 2 : 0; count(); });
    }));
  }

  // ---------------------------------------------------------------- barra de compra: some quando outro botão de compra está na tela
  const bar = $('[data-bar]');
  const watch = $$('[data-cta-top], [data-offer], .c-final');
  if (bar && watch.length && 'IntersectionObserver' in window) {
    const seen = new Set();
    bar.classList.add('out');
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      bar.classList.toggle('out', seen.size > 0);
    });
    watch.forEach((el) => io.observe(el));
  }
})();
