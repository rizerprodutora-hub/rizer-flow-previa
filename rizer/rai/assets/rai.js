// Comportamento da área do Raí. Tudo funciona sem isto; aqui só fica mais rápido e mais gostoso:
// busca instantânea, seções aparecendo na rolagem, filtros sem recarregar, barra de ação no celular.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const plain = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const icon = (n, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${n}"/></svg>`;

  // ------------------------------------------------------------ aparecer na rolagem
  root.classList.add('reveal-ok');
  const targets = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !calm) {
    const io = new IntersectionObserver((items) => {
      for (const it of items) if (it.isIntersecting) { it.target.classList.add('seen'); io.unobserve(it.target); }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach((el) => io.observe(el));
  } else targets.forEach((el) => el.classList.add('seen'));

  // ------------------------------------------------------------ rolagem suave no mouse e no trackpad (no toque, a nativa)
  if (window.Lenis && !calm) {
    const lenis = new window.Lenis({ lerp: 0.1, anchors: true });
    const frame = (t) => { lenis.raf(t); requestAnimationFrame(frame); };
    requestAnimationFrame(frame);
    // diálogos abertos rolam sozinhos, sem brigar com a rolagem suave da página
    $$('dialog').forEach((d) => new MutationObserver(() => (d.open ? lenis.stop() : lenis.start())).observe(d, { attributes: true, attributeFilter: ['open'] }));
  }

  // ------------------------------------------------------------ leque de posts: abre quando aparece
  $$('[data-fan]').forEach((fan) => {
    if (!('IntersectionObserver' in window) || calm) { fan.classList.add('open'); return; }
    const io = new IntersectionObserver((items) => { if (items.some((it) => it.isIntersecting)) { fan.classList.add('open'); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(fan);
  });

  // ------------------------------------------------------------ cabeçalho ganha borda ao rolar
  const topbar = $('[data-topbar]');
  if (topbar) {
    const f = () => topbar.classList.toggle('scrolled', scrollY > 4);
    addEventListener('scroll', f, { passive: true });
    f();
  }

  // ------------------------------------------------------------ atalho do teclado no botão de busca
  if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) $$('.search-trigger kbd').forEach((k) => { k.textContent = '⌘K'; });

  // ------------------------------------------------------------ busca instantânea (índice local, sem servidor)
  const box = $('#search');
  const field = box && $('[data-search-field]', box);
  const list = box && $('[data-search-results]', box);
  const index = (() => { try { return JSON.parse(($('#rai-index') || {}).textContent || '[]'); } catch { return []; } })();
  let picked = -1;

  const row = (r, i) => `<a class="result" href="${esc(r.u)}" role="option" id="res-${i}" aria-selected="false">
    <span class="ic"${r.c ? ` style="--c:${esc(r.c)}"` : ''}>${icon(r.i || 'layers')}</span>
    <span style="min-width:0"><b>${esc(r.t)}</b><small>${esc(r.s || '')}</small></span>
    ${icon('right', 'i end')}</a>`;
  const draw = (html) => { list.innerHTML = html; picked = -1; };
  const suggestions = () => draw(`<div class="search-group"><h5>Atalhos</h5>${index.filter((r) => r.shortcut).map(row).join('')}</div>`);
  function search(q) {
    const terms = plain(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return suggestions();
    const hits = index.filter((r) => { const hay = plain(`${r.t} ${r.s} ${r.k || ''}`); return terms.every((t) => hay.includes(t)); });
    draw(hits.length
      ? `<div class="search-group"><h5>Resultados</h5>${hits.map(row).join('')}</div>`
      : `<div class="search-empty">Nada para <b>${esc(q)}</b> ainda.<br><a class="btn btn-tint" style="margin-top:14px" href="recursos.html">Ver todos os recursos</a></div>`);
  }
  function openSearch(e) {
    if (!box || typeof box.showModal !== 'function') return;
    if (e) e.preventDefault();
    if (!box.open) box.showModal();
    field.value = '';
    suggestions();
    requestAnimationFrame(() => field.focus());
  }
  function move(d) {
    const items = $$('.result', list);
    if (!items.length) return;
    picked = (picked + d + items.length) % items.length;
    items.forEach((el, i) => el.setAttribute('aria-selected', String(i === picked)));
    items[picked].scrollIntoView({ block: 'nearest' });
  }
  if (box) {
    $$('[data-search-open]').forEach((el) => el.addEventListener('click', openSearch));
    $('[data-search-close]', box).addEventListener('click', () => box.close());
    box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
    field.addEventListener('input', () => search(field.value.trim()));
    field.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter' && picked >= 0) { e.preventDefault(); $$('.result', list)[picked].click(); }
    });
    addEventListener('keydown', (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement && document.activeElement.tagName);
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) openSearch(e);
    });
  }

  // ------------------------------------------------------------ dicas que trocam no campo de busca
  $$('[data-placeholders]').forEach((input) => {
    const phrases = input.dataset.placeholders.split('|');
    let i = 0;
    if (calm) return;
    setInterval(() => {
      if (document.activeElement === input || input.value) return;
      i = (i + 1) % phrases.length;
      input.setAttribute('placeholder', phrases[i]);
    }, 2600);
  });

  // ------------------------------------------------------------ folhas (filtros no celular)
  $$('[data-sheet-open]').forEach((b) => b.addEventListener('click', () => {
    const s = document.getElementById(b.dataset.sheetOpen);
    if (s && s.showModal) s.showModal();
  }));
  $$('dialog.sheet').forEach((s) => {
    s.addEventListener('click', (e) => { if (e.target === s) s.close(); });
    $$('[data-sheet-close]', s).forEach((b) => b.addEventListener('click', () => s.close()));
  });

  // ------------------------------------------------------------ filtros da biblioteca sem recarregar
  const gridEl = $('[data-library]');
  if (gridEl) {
    const cards = $$('[data-card]', gridEl);
    const empty = $('[data-library-empty]');
    const countEl = $('[data-library-count]');
    const input = $('[data-filter-input]');
    const state = { tipo: '', c: '', q: '', ordem: '' };
    const params = new URLSearchParams(location.search);
    Object.keys(state).forEach((k) => { state[k] = params.get(k) || ''; });
    if (input) input.value = state.q;

    const apply = () => {
      const q = plain(state.q);
      let shown = 0;
      let ordered = cards.slice();
      if (state.ordem === 'novos') ordered.sort((a, b) => Number(a.dataset.new) - Number(b.dataset.new));
      else ordered.sort((a, b) => Number(a.dataset.order) - Number(b.dataset.order));
      ordered.forEach((el) => gridEl.appendChild(el));
      for (const el of cards) {
        const ok = (!state.tipo || el.dataset.tipo === state.tipo) && (!state.c || el.dataset.c === state.c) && (!q || plain(el.dataset.text).includes(q));
        el.hidden = !ok;
        if (ok) shown++;
      }
      if (countEl) countEl.textContent = `${shown} ${shown === 1 ? 'recurso' : 'recursos'}`;
      if (empty) empty.hidden = shown > 0;
      $$('[data-filter]').forEach((a) => a.setAttribute('aria-current', String((state[a.dataset.filter] || '') === (a.dataset.value || ''))));
      const next = new URLSearchParams();
      Object.entries(state).forEach(([k, v]) => { if (v) next.set(k, v); });
      history.replaceState(null, '', next.toString() ? `?${next}` : location.pathname);
    };
    $$('[data-filter]').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      state[a.dataset.filter] = a.dataset.value || '';
      apply();
    }));
    if (input) {
      input.closest('form').addEventListener('submit', (e) => e.preventDefault());
      input.addEventListener('input', () => { state.q = input.value.trim(); apply(); });
    }
    apply();
  }

  // ------------------------------------------------------------ copiar link e copiar prompt
  async function copy(text, button, ok = 'Copiado') {
    try {
      await navigator.clipboard.writeText(text);
      const span = $('span', button) || button;
      const before = span.textContent;
      span.textContent = ok;
      setTimeout(() => { span.textContent = before; }, 1800);
    } catch {}
  }
  $$('[data-copy-link]').forEach((b) => b.addEventListener('click', () => copy(location.href, b, 'Link copiado')));
  $$('.prose pre').forEach((pre) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'copy-code';
    b.innerHTML = `${icon('copy')}<span>Copiar</span>`;
    b.addEventListener('click', () => copy(($('code', pre) || pre).innerText.trim(), b));
    pre.classList.add('has-copy');
    pre.appendChild(b);
  });

  // ------------------------------------------------------------ barra de ação no celular: some quando o cartão principal já está na tela
  const main = $('[data-action-main]');
  const bar = $('[data-action-bar]');
  if (main && bar && 'IntersectionObserver' in window) {
    new IntersectionObserver(([it]) => bar.classList.toggle('show', !it.isIntersecting), { threshold: 0 }).observe(main);
  }

  // ------------------------------------------------------------ avisar no WhatsApp (o site é estático: a mensagem sai pronta)
  $$('[data-notify]').forEach((form) => form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = ($('input', form).value || '').trim();
    const msg = `${form.dataset.msg}${name ? ` Meu nome é ${name}.` : ''}`;
    window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  }));
})();
