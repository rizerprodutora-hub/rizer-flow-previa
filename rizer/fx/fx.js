/* Camada de fluidez e vida do site. Rolagem suave (Lenis), fundo aurora que reage ao mouse, brilho e anel no cursor,
   títulos que entram palavra por palavra, bolinhas dos creators com física, faixa de palavras que acelera com a rolagem,
   uma linha que liga as seções, o Método que enche ao rolar, cartões com luz e tilt, botões magnéticos, nome gigante no rodapé.
   Tudo é melhoria: sem JS a página funciona; com "reduzir movimento" nada disso anima; no toque ficam só os efeitos de rolagem. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  window.RIZER_FX_READY = true;
  root.classList.add('fx-ready');

  // ponteiro compartilhado (px e -1..1)
  const ptr = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0, in: false };
  addEventListener('pointermove', (e) => {
    ptr.x = e.clientX; ptr.y = e.clientY;
    ptr.nx = (e.clientX / innerWidth) * 2 - 1; ptr.ny = (e.clientY / innerHeight) * 2 - 1; ptr.in = true;
  }, { passive: true });
  document.addEventListener('pointerleave', () => { ptr.in = false; });

  // ------------------------------------------------------------ rolagem suave (mouse e trackpad; no toque fica a nativa)
  let lenis = null;
  if (window.Lenis && !calm) {
    lenis = new window.Lenis({
      lerp: 0.1,
      anchors: { offset: -84 },
      prevent: (node) => !!(node.closest && node.closest('[data-lenis-prevent], .chat-app, .chat-log, .main-nav.open, dialog')),
    });
    const sync = () => {
      const lock = document.body.classList.contains('nav-open') || !!$('dialog[open]');
      lock ? lenis.stop() : lenis.start();
    };
    new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    $$('dialog').forEach((d) => new MutationObserver(sync).observe(d, { attributes: true, attributeFilter: ['open'] }));
  }

  // ------------------------------------------------------------ progresso de rolagem (barra no topo + botão de voltar ao topo)
  const bar = document.createElement('div');
  bar.className = 'fx-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  const dock = document.createElement('button');
  dock.type = 'button';
  dock.className = 'fx-dock';
  dock.setAttribute('aria-label', 'Voltar ao topo');
  dock.innerHTML = '<svg viewBox="0 0 52 52" aria-hidden="true"><circle class="track" cx="26" cy="26" r="23"/><circle class="bar" cx="26" cy="26" r="23"/></svg><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>';
  document.body.appendChild(dock);
  dock.addEventListener('click', () => (lenis ? lenis.scrollTo(0, { duration: 1.4 }) : window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' })));

  // ------------------------------------------------------------ revelar em sequência (a classe in-view continua vindo do script.js)
  const groups = new Map();
  $$('.reveal').forEach((el) => {
    const p = el.parentElement;
    if (!groups.has(p)) groups.set(p, []);
    groups.get(p).push(el);
  });
  groups.forEach((els) => { if (els.length > 1) els.forEach((el, i) => el.style.setProperty('--rv', Math.min(i, 4))); });

  // ------------------------------------------------------------ títulos: entram palavra por palavra
  function splitTitle(el) {
    if (el.dataset.kin) return;
    el.dataset.kin = '1';
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    let i = 0;
    const out = document.createDocumentFragment();
    const word = (node) => {
      const w = document.createElement('span'); w.className = 'kw'; w.setAttribute('aria-hidden', 'true');
      const wi = document.createElement('span'); wi.className = 'kwi'; wi.style.setProperty('--wi', i++);
      wi.appendChild(node); w.appendChild(wi);
      return w;
    };
    [...el.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          out.appendChild(/^\s+$/.test(part) ? document.createTextNode(' ') : word(document.createTextNode(part)));
        });
      } else if (n.nodeType === 1 && n.tagName === 'BR') out.appendChild(n);
      else out.appendChild(word(n));
    });
    el.textContent = '';
    el.appendChild(out);
    el.classList.add('fx-kin');
  }
  if (!calm) {
    const titles = $$('.hero-title, .section-title, .iv-title, .iv-section-title');
    titles.forEach(splitTitle);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('kin-on'); io.unobserve(e.target); } }), { threshold: 0.25, rootMargin: '0px 0px -6% 0px' });
      titles.forEach((t) => io.observe(t));
    } else titles.forEach((t) => t.classList.add('kin-on'));
  }

  // ------------------------------------------------------------ fundo aurora (reage ao mouse e à rolagem) + brilho e anel do cursor
  let aurora = null, glow = null, ring = null, dot = null;
  if (!calm) {
    aurora = document.createElement('div');
    aurora.className = 'fx-aurora';
    aurora.setAttribute('aria-hidden', 'true');
    aurora.innerHTML = '<i></i><i></i><i></i>';
    document.body.prepend(aurora);
  }
  if (fine && !calm) {
    glow = document.createElement('div'); glow.className = 'fx-glow'; glow.setAttribute('aria-hidden', 'true');
    ring = document.createElement('div'); ring.className = 'fx-ring'; ring.setAttribute('aria-hidden', 'true');
    dot = document.createElement('div'); dot.className = 'fx-dot'; dot.setAttribute('aria-hidden', 'true');
    document.body.append(glow, ring, dot);
    document.addEventListener('pointerover', (e) => {
      const hot = e.target.closest && e.target.closest('a, button, summary, [role="button"], .floating-creator, .card-interactive, .eco-node');
      ring.classList.toggle('big', !!hot);
    });
  }

  // ------------------------------------------------------------ faixa gigante: corre sozinha e acelera/inverte com a rolagem
  const marquee = $('.fx-marquee');
  const mqTrack = marquee && $('.fx-marquee-track', marquee);
  let mqX = 0, mqDir = 1, mqVel = 0;
  const mqRow = mqTrack && $('.fx-marquee-row', mqTrack);

  // ------------------------------------------------------------ linha que liga as seções
  let thread = null, tNodes = [], tY0 = 0, tY1 = 1;
  const mkThread = () => {
    if (thread) { thread.remove(); thread = null; tNodes = []; }
    if (calm || innerWidth < 1340) return;
    const secs = $$('main > section').filter((s) => s.offsetHeight > 120);
    if (secs.length < 3) return;
    thread = document.createElement('div');
    thread.className = 'fx-thread';
    thread.setAttribute('aria-hidden', 'true');
    const ys = secs.map((s) => s.getBoundingClientRect().top + scrollY + 46);
    tY0 = ys[0]; tY1 = ys[ys.length - 1];
    thread.style.setProperty('--t0', `${tY0}px`);
    thread.style.setProperty('--th', `${Math.max(1, tY1 - tY0)}px`);
    thread.innerHTML = '<span class="fx-thread-line"><span class="fx-thread-fill"></span></span><span class="fx-thread-head"></span>';
    ys.forEach((y) => { const n = document.createElement('span'); n.className = 'fx-thread-node'; n.style.top = `${y - tY0 + 0}px`; thread.appendChild(n); tNodes.push([n, y]); });
    document.body.appendChild(thread);
  };

  // ------------------------------------------------------------ nome gigante no rodapé
  const footer = $('.site-footer, footer');
  let wm = null;
  if (footer) {
    wm = document.createElement('div');
    wm.className = 'fx-wordmark';
    wm.setAttribute('aria-hidden', 'true');
    wm.textContent = 'RIZER';
    footer.appendChild(wm);
  }

  // ------------------------------------------------------------ Método: a tela trava e mostra uma etapa por vez enquanto você rola
  const flow = $('#method-flow');
  const steps = flow ? $$('.method-step', flow) : [];
  const sec = $('#method');
  const mobileMQ = matchMedia('(max-width: 760px)');
  const pinMQ = matchMedia('(min-width: 861px) and (min-height: 700px)');
  let stageWords = [], stageN = null;
  if (flow && steps.length && !calm) {
    const stage = document.createElement('div');
    stage.className = 'fx-stage';
    stage.setAttribute('aria-hidden', 'true');
    const labels = steps.map((s) => ($('.method-label', s) || s).textContent.trim());
    stage.innerHTML = '<b class="fx-stage-n"></b>' + labels.map((t) => '<span class="fx-stage-w">' + t + '</span>').join('');
    flow.after(stage);
    stageN = $('.fx-stage-n', stage);
    stageWords = $$('.fx-stage-w', stage);
    const setPin = () => { if (sec) { sec.classList.toggle('fx-pin', pinMQ.matches); sec.style.setProperty('--steps', steps.length); } };
    setPin();
    pinMQ.addEventListener('change', setPin);
  }
  let lastIdx = -2;
  const updateMethod = () => {
    if (!flow) return;
    const r = flow.getBoundingClientRect();
    const vh = innerHeight;
    const n = steps.length;
    const pinned = !!(sec && sec.classList.contains('fx-pin'));
    let p, idx;
    if (pinned) {
      const sr = sec.getBoundingClientRect();
      const q = clamp(-sr.top / Math.max(1, sec.offsetHeight - vh), 0, 1);
      const t = clamp(q / 0.9, 0, 1) * n;
      idx = q <= 0.004 ? -1 : Math.min(n - 1, Math.floor(t));
      p = q <= 0.004 ? 0 : clamp((Math.min(t, n - 1) + 0.5) / n, 0, 1);
    } else {
      p = mobileMQ.matches ? clamp((vh * 0.72 - r.top) / Math.max(1, r.height), 0, 1) : clamp((vh * 0.88 - r.top) / (vh * 0.5), 0, 1);
      idx = -1;
      steps.forEach((s, i) => { if (p >= (i + 0.35) / n) idx = i; });
    }
    flow.style.setProperty('--mp', p.toFixed(3));
    flow.classList.add('progressing');
    if (idx !== lastIdx) {
      lastIdx = idx;
      steps.forEach((s, i) => s.classList.toggle('is-active', i <= idx));
      flow.classList.toggle('method-done', idx >= n - 1);
      stageWords.forEach((w, i) => { w.classList.toggle('cur', pinned && i === idx); w.classList.toggle('past', pinned && i < idx); });
      if (stageN) stageN.textContent = pinned && idx >= 0 ? String(idx + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0') : '';
    }
  };

  // ------------------------------------------------------------ herói: parallax com mouse e rolagem + bolinhas com física
  const hero = $('.hero');
  const heroInner = hero && $(':scope > .container', hero);
  const bubbles = $$('.floating-creator').map((el, i) => ({ el, x: 0, y: 0, vx: 0, vy: 0, depth: [0.1, 0.16, 0.06, 0.12][i % 4], kx: [16, -22, 12, -14][i % 4] }));
  if (hero && fine && !calm) {
    const glowGrid = document.createElement('div');
    glowGrid.className = 'fx-grid-glow';
    glowGrid.setAttribute('aria-hidden', 'true');
    hero.prepend(glowGrid);
  }

  // ------------------------------------------------------------ cartões: luz que segue o cursor + tilt 3D leve + botões magnéticos
  if (fine && !calm) {
    const glowSel = '.card-interactive, .feature-card, .proof-card, .choice-card, .creator-card-inner, .iv-include-card, .mk-card, .faq-item';
    const tiltSel = '.proof-card, .choice-card:not(.choice-card-social):not(.choice-card-google):not(.choice-card-whatsapp), .creator-card-inner';
    $$(tiltSel).forEach((el) => el.classList.add('fx-tilt'));
    let raf = 0;
    document.addEventListener('pointermove', (e) => {
      const el = e.target.closest && e.target.closest(glowSel);
      if (!el || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        el.style.setProperty('--mx', `${x}px`);
        el.style.setProperty('--my', `${y}px`);
        if (el.classList.contains('fx-tilt')) {
          el.classList.add('fx-moving');
          el.style.setProperty('--rx', `${((0.5 - y / r.height) * 6).toFixed(2)}deg`);
          el.style.setProperty('--ry', `${((x / r.width - 0.5) * 6).toFixed(2)}deg`);
        }
      });
    }, { passive: true });
    document.addEventListener('pointerout', (e) => {
      const el = e.target.closest && e.target.closest('.fx-tilt');
      if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
      el.classList.remove('fx-moving');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
    $$('.btn-primary, .btn-whatsapp, .btn-gradient, .hero .btn').forEach((b) => {
      b.classList.add('fx-magnet');
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        b.style.translate = `${(dx * 12).toFixed(1)}px ${(dy * 9).toFixed(1)}px`;
      });
      b.addEventListener('pointerleave', () => { b.style.translate = '0 0'; });
    });
  }

  // ------------------------------------------------------------ o R da Rizer como elemento vivo do fundo
  const R_A = 'M25.3732 70.5046V389.425L45.2306 430.243L74.5373 394.941V216.806V148.269L246.563 195.931L191.477 218.829L162.418 238.041L133.359 257.254L292.896 394.941L213.826 257.254L293.448 171.682L1.10303 1.10205L25.3732 70.5046Z';
  const R_B = 'M25.3042 69.1743V389.426L45.2307 429.692L67.3668 389.426V215.582V131.307L242.425 179.341L184.307 217.596L155.247 236.723L126.188 255.851L292.897 394.942L206.655 255.851L293.448 169.33L0 0L25.3042 69.1743Z';
  let rid = 0;
  const mkR = (cls) => {
    const id = 'fxr' + (rid++);
    const d = document.createElement('div');
    d.className = 'fx-r ' + cls;
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<svg viewBox="-4 -4 302 439"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--ice-b)"/><stop offset="0.55" style="stop-color:var(--ice-a)"/><stop offset="1" style="stop-color:var(--ice-b);stop-opacity:0.15"/></linearGradient></defs>'
      + '<path class="r-fill" d="' + R_B + '"/>'
      + '<path class="r-back" pathLength="1" d="' + R_A + '" stroke="url(#' + id + ')"/>'
      + '<path class="r-front" pathLength="1" d="' + R_B + '" stroke="url(#' + id + ')"/></svg>';
    return d;
  };
  const rMarks = [];
  if (!calm) {
    const heroHost = $('.hero, .iv-hero');
    if (heroHost) { const el = mkR('fx-r-hero'); heroHost.prepend(el); rMarks.push({ el, host: heroHost, mode: 'hero', rx: 0, ry: 0 }); }
    const endHost = $('#contact');
    if (endHost) { const el = mkR('fx-r-scroll'); endHost.prepend(el); rMarks.push({ el, host: endHost, mode: 'scroll', rx: 0, ry: 0 }); }
  }
  const updateRs = (y, vh) => {
    rMarks.forEach((m) => {
      const r = m.host.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      m.rx = lerp(m.rx, -ptr.ny * 9, 0.06);
      m.ry = lerp(m.ry, ptr.nx * 12, 0.06);
      m.el.style.setProperty('--rx', m.rx.toFixed(2) + 'deg');
      m.el.style.setProperty('--ry', m.ry.toFixed(2) + 'deg');
      if (m.mode === 'hero') {
        const hp = clamp(y / Math.max(1, m.host.offsetHeight), 0, 1);
        m.el.style.setProperty('--rs', (1 + hp * 0.25).toFixed(3));
        m.el.style.setProperty('--rz', (hp * 14).toFixed(2) + 'deg');
        m.el.style.opacity = String(1 - hp * 0.85);
      } else {
        const f = clamp((vh * 0.9 - r.top) / (vh * 0.9 + r.height * 0.3), 0, 1);
        m.el.style.setProperty('--rf', f.toFixed(3));
        m.el.style.setProperty('--rs', (0.9 + f * 0.1).toFixed(3));
      }
    });
  };

  // ------------------------------------------------------------ Trabalhos: prévia que acompanha o mouse + texto que embaralha
  const peek = document.createElement('div');
  peek.className = 'fx-peek';
  peek.setAttribute('aria-hidden', 'true');
  let pk = { x: 0, y: 0, tx: 0, ty: 0, rot: 0, on: false, row: null, imgs: [], i: 0, timer: 0 };
  const works = $$('.fx-work[data-imgs]');
  if (works.length && fine && !calm) {
    document.body.appendChild(peek);
    const scramble = (el) => {
      const text = el.dataset.t || (el.dataset.t = el.textContent);
      const chars = 'RIZER#/+*';
      let n = 0;
      clearInterval(el._sc);
      el._sc = setInterval(() => {
        n++;
        el.textContent = text.split('').map((ch, k) => (ch === ' ' || k < n * 0.9 ? ch : chars[Math.floor(Math.random() * chars.length)])).join('');
        if (n > text.length * 1.4) { clearInterval(el._sc); el.textContent = text; }
      }, 32);
    };
    works.forEach((row) => {
      row.addEventListener('pointerenter', () => {
        pk.row = row;
        pk.imgs = row.dataset.imgs.split(',');
        peek.innerHTML = pk.imgs.map((s, k) => '<img src="' + s + '" alt=""' + (k === 0 ? ' class="cur"' : '') + '>').join('');
        pk.i = 0; clearInterval(pk.timer);
        if (pk.imgs.length > 1) pk.timer = setInterval(() => { const im = $$('img', peek); im[pk.i % im.length].classList.remove('cur'); pk.i++; im[pk.i % im.length].classList.add('cur'); }, 900);
        peek.classList.toggle('wide', !!row.closest('.fx-works-wide'));
        pk.on = true; peek.classList.add('on');
        scramble($('.fx-work-name', row));
      });
      row.addEventListener('pointerleave', () => { pk.on = false; pk.row = null; peek.classList.remove('on'); clearInterval(pk.timer); const nm = $('.fx-work-name', row); if (nm && nm.dataset.t) { clearInterval(nm._sc); nm.textContent = nm.dataset.t; } });
    });
  }
  const updatePeek = () => {
    if (!pk.on || !pk.row) return;
    const r = pk.row.getBoundingClientRect();
    const w = peek.offsetWidth, h = peek.offsetHeight;
    pk.tx = clamp(ptr.x + 36, r.left + r.width * 0.42, innerWidth - w - 24);
    pk.ty = clamp(ptr.y - h * 0.5, 80, innerHeight - h - 24);
    const dx = pk.tx - pk.x;
    pk.x = lerp(pk.x, pk.tx, 0.16); pk.y = lerp(pk.y, pk.ty, 0.16);
    pk.rot = lerp(pk.rot, clamp(dx * 0.05, -9, 9), 0.12);
    peek.style.transform = 'translate3d(' + pk.x.toFixed(1) + 'px,' + pk.y.toFixed(1) + 'px,0) scale(1) rotate(' + pk.rot.toFixed(2) + 'deg)';
  };

  // ------------------------------------------------------------ cursor: trilha de letras R I Z E R
  const trail = { letters: 'RIZER', i: 0, lx: 0, ly: 0, n: 0 };
  if (fine && !calm) {
    document.addEventListener('pointermove', (e) => {
      if (e.target.closest && e.target.closest('input, textarea, select, .fx-work')) return;
      const d = Math.hypot(e.clientX - trail.lx, e.clientY - trail.ly);
      if (d < 74 || trail.n > 16) return;
      trail.lx = e.clientX; trail.ly = e.clientY;
      const s = document.createElement('span');
      s.className = 'fx-trail';
      s.textContent = trail.letters[trail.i++ % trail.letters.length];
      s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
      s.style.setProperty('--dx', (Math.random() * 40 - 20).toFixed(0) + 'px');
      s.style.setProperty('--r', (Math.random() * 30 - 15).toFixed(0) + 'deg');
      document.body.appendChild(s);
      trail.n++;
      s.addEventListener('animationend', () => { s.remove(); trail.n--; });
    }, { passive: true });
  }

  // ------------------------------------------------------------ botão flutuante de vidro: falar com a Rizer
  const ctaSrc = $('.main-nav-cta, .btn-whatsapp');
  if (ctaSrc && ctaSrc.getAttribute('href')) {
    var pill = document.createElement('a');
    pill.className = 'fx-pill';
    pill.href = ctaSrc.getAttribute('href');
    if (/^https?:/.test(pill.href)) { pill.target = '_blank'; pill.rel = 'noopener'; }
    pill.innerHTML = '<i></i><span>' + (document.documentElement.lang === 'en' ? 'Talk to Rizer' : 'Falar com a Rizer') + '</span>';
    document.body.appendChild(pill);
  }

  // ------------------------------------------------------------ Serviços: cena presa, um por vez
  const svc = $('#servicos');
  const svcItems = svc ? $$('.fx-svc-item', svc) : [];
  const svcDots = svc ? $$('.fx-svc-dot', svc) : [];
  const svcPin = matchMedia('(min-width: 861px) and (min-height: 700px)');
  let svcIdx = -2;
  if (svc && svcItems.length) {
    svcDots.forEach((d, i) => d.addEventListener('click', () => {
      if (!svcPin.matches || calm) return;
      const top = svc.getBoundingClientRect().top + scrollY;
      const span = svc.offsetHeight - innerHeight;
      const y = top + span * ((i + 0.5) / svcItems.length) * 0.94;
      lenis ? lenis.scrollTo(y, { duration: 1.2 }) : window.scrollTo({ top: y, behavior: 'smooth' });
    }));
  }
  const updateSvc = () => {
    if (!svc || !svcItems.length) return;
    if (!svcPin.matches || calm) { if (svcIdx !== -2) { svcItems.forEach((it) => { it.classList.remove('cur', 'past'); it.inert = false; }); svcIdx = -2; } return; }
    const sr = svc.getBoundingClientRect();
    const total = Math.max(1, svc.offsetHeight - innerHeight);
    const q = clamp(-sr.top / total, 0, 1);
    const n = svcItems.length;
    const t = clamp(q / 0.94, 0, 1) * n;
    const idx = sr.top > 40 ? -1 : Math.min(n - 1, Math.floor(t));
    document.body.classList.toggle('fx-in-svc', sr.top < 40 && sr.bottom > innerHeight * 0.55);
    if (idx !== svcIdx) {
      svcIdx = idx;
      svcItems.forEach((it, i) => { it.classList.toggle('cur', i === idx); it.classList.toggle('past', i < idx); it.inert = i !== idx; });
      svcDots.forEach((d, i) => d.classList.toggle('on', i === idx));
    }
    svcDots.forEach((d, i) => d.style.setProperty('--p', clamp(t - i, 0, 1).toFixed(3)));
  };

  // ------------------------------------------------------------ listas e checklists: os itens entram em sequência (todas as páginas)
  if (!calm && 'IntersectionObserver' in window) {
    const skip = '.main-nav, .site-footer, footer, .nav-dropdown, .fx-works-list, .fx-svc-stage, .fx-svc-rail, .choice-links, .method-flow, .faq, .segments, .social-links, .footer-col, .eco-web, nav';
    const lists = $$('main ul, main ol').filter((ul) => !ul.closest(skip) && ul.children.length >= 3 && ul.children.length <= 14 && [...ul.children].every((c) => c.tagName === 'LI'));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { threshold: 0.2, rootMargin: '0px 0px -6% 0px' });
    lists.forEach((ul) => {
      ul.classList.add('fx-li');
      [...ul.children].forEach((li, i) => li.style.setProperty('--li', Math.min(i, 9)));
      io.observe(ul);
    });
  }

  // ------------------------------------------------------------ cartões longos (Rizer Social etc.): viram abas, mesmo conteúdo, uma parte por vez
  $$('.level-block').forEach((blk, bi) => {
    const kickers = $$(':scope > .modal-kicker', blk);
    if (kickers.length < 2 || blk.dataset.fxTabs) return;
    blk.dataset.fxTabs = '1';
    const short = { 'situações reais': 'Situações', 'como a rizer pode agir': 'O que a Rizer faz', 'o que você está contratando': 'Contratando', 'o que não entra automaticamente': 'Não inclui' };
    const kids = [...blk.children];
    const groups = [];
    kickers.forEach((k) => {
      const start = kids.indexOf(k);
      const g = [];
      for (let i = start + 1; i < kids.length && !kids[i].classList.contains('modal-kicker'); i++) g.push(kids[i]);
      groups.push({ k, g });
    });
    const tabs = document.createElement('div');
    tabs.className = 'fx-tabs';
    tabs.setAttribute('role', 'tablist');
    const panels = document.createElement('div');
    panels.className = 'fx-tabpanels';
    groups.forEach(({ k, g }, i) => {
      const label = short[k.textContent.trim().toLowerCase()] || k.textContent.trim();
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'fx-tab'; b.setAttribute('role', 'tab'); b.textContent = label;
      const p = document.createElement('div');
      p.className = 'fx-tabpanel'; p.setAttribute('role', 'tabpanel');
      g.forEach((el) => p.appendChild(el));
      k.classList.add('sr-only-kicker');
      panels.appendChild(p);
      tabs.appendChild(b);
      b.addEventListener('click', () => {
        $$('.fx-tab', tabs).forEach((x, n) => { x.classList.toggle('on', n === i); x.setAttribute('aria-selected', String(n === i)); });
        $$('.fx-tabpanel', panels).forEach((x, n) => x.classList.toggle('on', n === i));
      });
    });
    const firstKicker = kickers[0];
    firstKicker.before(tabs);
    tabs.after(panels);
    kickers.forEach((k) => k.remove());
    $('.fx-tab', tabs).click();
  });

  // ------------------------------------------------------------ trabalhos em stories: destaques + visualizador (como no Instagram)
  const hlRows = $$('.fx-works-list:not(.fx-works-wide) .fx-work[data-imgs]');
  if (hlRows.length && typeof HTMLDialogElement !== 'undefined') {
    const niches = hlRows.map((r) => ({ name: $('.fx-work-name', r).dataset.t || $('.fx-work-name', r).textContent, imgs: r.dataset.imgs.split(','), href: r.getAttribute('href') }));
    const list = hlRows[0].closest('.fx-works-list');
    const strip = document.createElement('div');
    strip.className = 'fx-hl';
    strip.setAttribute('role', 'list');
    strip.innerHTML = niches.map((n, i) => '<button type="button" role="listitem" data-hl="' + i + '"><span class="ring"><img src="' + n.imgs[0] + '" alt="" loading="lazy"></span><small>' + n.name + '</small></button>').join('');
    const lab = document.createElement('span');
    lab.className = 'fx-hl-label';
    lab.textContent = document.documentElement.lang === 'en' ? 'WATCH IN STORIES' : 'VEJA EM STORIES';
    list.before(lab, strip);
    const dlg = document.createElement('dialog');
    dlg.className = 'fx-story';
    dlg.setAttribute('aria-label', 'Trabalhos em stories');
    dlg.innerHTML = '<div class="story-bars"></div><div class="story-head"><img alt=""><b></b><small>Rizer</small><button type="button" class="story-x" aria-label="Fechar">✕</button></div><div class="fx-story-stage"><button type="button" class="fx-story-tap l" aria-label="Anterior"></button><button type="button" class="fx-story-tap r" aria-label="Próximo"></button></div><a class="fx-story-cta" href="#"></a>';
    document.body.appendChild(dlg);
    const stage = $('.fx-story-stage', dlg), barsEl = $('.story-bars', dlg), cta = $('.fx-story-cta', dlg);
    let ni = 0, si = 0, timer = 0;
    const DUR = 4500;
    const show = () => {
      const n = niches[ni];
      barsEl.innerHTML = n.imgs.map(() => '<i></i>').join('');
      $$('i', barsEl).forEach((b, k) => { if (k < si) b.classList.add('done'); if (k === si) { b.style.setProperty('--dur', DUR + 'ms'); b.classList.add('run'); } });
      $$('img.fx-s', stage).forEach((x) => x.remove());
      const im = document.createElement('img'); im.className = 'fx-s'; im.src = n.imgs[si]; im.alt = n.name; stage.prepend(im);
      $('.story-head img', dlg).src = n.imgs[0]; $('.story-head b', dlg).textContent = n.name;
      cta.textContent = (document.documentElement.lang === 'en' ? 'See ' : 'Ver ') + n.name + ' →'; cta.href = n.href;
      clearTimeout(timer); timer = setTimeout(next, DUR);
    };
    const next = () => { if (si < niches[ni].imgs.length - 1) { si++; show(); } else if (ni < niches.length - 1) { ni++; si = 0; show(); } else dlg.close(); };
    const prev = () => { if (si > 0) { si--; show(); } else if (ni > 0) { ni--; si = 0; show(); } };
    strip.addEventListener('click', (e) => { const b = e.target.closest('[data-hl]'); if (!b) return; ni = +b.dataset.hl; si = 0; dlg.showModal(); show(); });
    $('.fx-story-tap.r', dlg).addEventListener('click', next);
    $('.fx-story-tap.l', dlg).addEventListener('click', prev);
    $('.story-x', dlg).addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => clearTimeout(timer));
    addEventListener('keydown', (e) => { if (!dlg.open) return; if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev(); });
    dlg.addEventListener('pointerdown', (e) => { if (e.target.closest('.fx-story-tap')) { dlg.classList.add('paused'); clearTimeout(timer); } });
    const resume = () => { if (dlg.classList.contains('paused')) { dlg.classList.remove('paused'); show(); } };
    dlg.addEventListener('pointerup', resume); dlg.addEventListener('pointercancel', resume);
  }

  // ------------------------------------------------------------ só o item atual da cena de serviços anima (baralho, ciclo de sites, reel)
  const svcActive = (el) => { const it = el.closest('.fx-svc-item'); return !it || calm || !svcPin.matches || it.classList.contains('cur'); };
  const track = (el, apply) => {
    let vis = !('IntersectionObserver' in window);
    const upd = () => apply(vis && svcActive(el));
    if (!vis) new IntersectionObserver((es) => es.forEach((e) => { vis = e.isIntersecting; upd(); })).observe(el);
    const it = el.closest('.fx-svc-item');
    if (it) new MutationObserver(upd).observe(it, { attributes: true, attributeFilter: ['class'] });
    svcPin.addEventListener('change', upd);
    upd();
  };

  // ------------------------------------------------------------ baralho de artes: passa sozinho, toque avança
  $$('[data-deck]').forEach((deck) => {
    const cards = $$('.v-deck-card', deck);
    const n = cards.length;
    if (n < 3) return;
    let cur = 0, t = 0;
    const place = () => cards.forEach((c, k) => {
      let s = ((k - cur) % n + n) % n;
      if (s > n / 2) s -= n;
      const a = Math.abs(s);
      c.style.setProperty('--s', s);
      c.style.zIndex = String(30 - a * 4);
      c.classList.toggle('far', a > 2);
      c.classList.toggle('front', s === 0);
    });
    const step = () => { cur = (cur + 1) % n; place(); };
    const start = () => { if (!calm && !t) t = setInterval(step, 3200); };
    const stop = () => { clearInterval(t); t = 0; };
    place();
    track(deck, (on) => (on ? start() : stop()));
    deck.addEventListener('click', step);
    deck.addEventListener('pointerenter', stop);
    deck.addEventListener('pointerleave', start);
  });

  // ------------------------------------------------------------ mockup de site: passa de um setor para outro
  $$('[data-cycle]').forEach((box) => {
    const slides = $$('.v-sites .v-site', box);
    const bar = $('.v-bar span', box);
    if (slides.length < 2) return;
    let cur = 0, t = 0;
    const go = (k) => {
      const prev = slides[cur];
      cur = k % slides.length;
      slides.forEach((s) => s.classList.remove('was'));
      prev.classList.remove('on'); prev.classList.add('was');
      slides[cur].classList.remove('was'); slides[cur].classList.add('on');
      if (bar) bar.textContent = slides[cur].dataset.url;
    };
    const start = () => { if (!calm && !t) t = setInterval(() => go(cur + 1), 3800); };
    const stop = () => { clearInterval(t); t = 0; };
    track(box, (on) => (on ? start() : stop()));
    box.addEventListener('click', () => go(cur + 1));
  });

  // ------------------------------------------------------------ reel de UGC: toca sozinho ao entrar na tela, toque pausa
  $$('[data-reel]').forEach((box) => {
    const imgs = $$('.rl-slides img', box);
    const segs = $$('.rl-bars i', box);
    const who = $('[data-who].rl-cap b, .rl-cap [data-who]', box), what = $('.rl-cap [data-what]', box);
    const av = $('.rl-av', box), screen = $('.rl-screen', box), heart = $('[data-heart]', box);
    const DUR = 3400, TOTAL = DUR * imgs.length;
    let t = 0, playing = false, timer = 0, shown = -1;
    const paint = () => {
      const idx = Math.min(imgs.length - 1, Math.floor(t / DUR));
      const frac = (t - idx * DUR) / DUR;
      segs.forEach((s, i) => s.style.setProperty('--p', i < idx ? 1 : i === idx ? frac.toFixed(3) : 0));
      imgs.forEach((im, i) => { if (i === idx) im.style.setProperty('--k', frac.toFixed(3)); });
      if (idx !== shown) {
        shown = idx;
        imgs.forEach((im, i) => im.classList.toggle('on', i === idx));
        if (who) who.textContent = imgs[idx].dataset.who;
        if (av) { av.src = imgs[idx].getAttribute('src'); av.style.transform = imgs[idx].dataset.zoom ? 'scale(2.1)' : ''; av.style.objectPosition = imgs[idx].dataset.zoom ? 'center top' : ''; }
        if (what) what.textContent = imgs[idx].dataset.what;
      }
    };
    const tick = () => { t += 50; if (t >= TOTAL) t = 0; paint(); };
    const play = () => { if (playing) return; playing = true; box.classList.add('playing'); timer = setInterval(tick, 50); };
    const pause = () => { playing = false; box.classList.remove('playing'); clearInterval(timer); timer = 0; };
    let seen = false, userPaused = false;
    screen.addEventListener('click', () => { if (playing) { userPaused = true; pause(); } else { userPaused = false; play(); } });
    heart.addEventListener('click', (e) => { e.stopPropagation(); heart.classList.toggle('liked'); });
    track(box, (on) => {
      if (on) { if (!seen && !calm) { seen = true; play(); } else if (seen && !userPaused) play(); } else pause();
    });
    paint();
  });

  // ------------------------------------------------------------ laço único de animação
  let lastY = scrollY, sv = 0;          // velocidade de rolagem suavizada
  let gx = ptr.x, gy = ptr.y, rx = ptr.x, ry = ptr.y, ax = 0, ay = 0;
  let last = performance.now();
  let heroDone = false;
  const frame = (now) => {
    const dt = Math.min(48, now - last) / 1000; last = now;
    if (lenis) lenis.raf(now);
    const y = scrollY, vh = innerHeight;
    const dy = y - lastY; lastY = y;
    sv = lerp(sv, dy, 0.12);
    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    const p = clamp(y / max, 0, 1);
    root.style.setProperty('--scroll', p.toFixed(4));
    bar.classList.toggle('on', y > 24);
    dock.classList.toggle('on', y > vh * 0.8);

    // aurora: acompanha o mouse com atraso e desce com a rolagem
    if (aurora) {
      ax = lerp(ax, ptr.nx, 0.03); ay = lerp(ay, ptr.ny, 0.03);
      aurora.style.setProperty('--ax', ax.toFixed(3));
      aurora.style.setProperty('--ay', ay.toFixed(3));
    }
    // brilho (atraso longo) e anel/ponto (atraso curto) do cursor
    if (glow) {
      gx = lerp(gx, ptr.x, 0.07); gy = lerp(gy, ptr.y, 0.07);
      rx = lerp(rx, ptr.x, 0.22); ry = lerp(ry, ptr.y, 0.22);
      glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      dot.style.transform = `translate3d(${ptr.x}px, ${ptr.y}px, 0)`;
      const on = ptr.in;
      glow.classList.toggle('on', on); ring.classList.toggle('on', on); dot.classList.toggle('on', on);
    }
    // faixa gigante
    if (mqTrack && mqRow) {
      if (Math.abs(sv) > 0.4) mqDir = sv > 0 ? 1 : -1;
      mqVel = lerp(mqVel, 70 + Math.abs(sv) * 38, 0.08);
      const w = mqRow.offsetWidth;
      mqX -= mqDir * mqVel * dt;
      if (w) { if (mqX <= -w) mqX += w; if (mqX > 0) mqX -= w; }
      mqTrack.style.transform = `translate3d(${mqX.toFixed(1)}px,0,0)`;
    }
    // linha que liga as seções
    if (thread) {
      const head = clamp(y + vh * 0.55, tY0, tY1);
      const tp = clamp((head - tY0) / Math.max(1, tY1 - tY0), 0, 1);
      thread.style.setProperty('--tp', tp.toFixed(4));
      thread.style.setProperty('--hy', `${(head - tY0).toFixed(1)}px`);
      tNodes.forEach(([n, ny]) => n.classList.toggle('on', head >= ny - 4));
    }
    // nome gigante do rodapé sobe e acende quando o rodapé aparece
    if (wm) {
      const r = footer.getBoundingClientRect();
      wm.style.setProperty('--wm', clamp((vh - r.top) / Math.max(1, r.height * 0.9), 0, 1).toFixed(3));
    }
    // herói: parallax e física
    if (hero && y < vh * 1.5) {
      heroDone = false;
      const hp = clamp(y / Math.max(1, hero.offsetHeight), 0, 1);
      if (heroInner && !calm) {
        heroInner.style.translate = `${(ptr.nx * -7).toFixed(1)}px ${(-hp * 46 + ptr.ny * -5).toFixed(1)}px`;
        heroInner.style.opacity = String(1 - hp * 0.55);
      }
      if (!calm) {
        bubbles.forEach((b) => {
          const r = b.el.getBoundingClientRect();
          const cx = r.left + r.width / 2 - b.x, cy = r.top + r.height / 2 - b.y - y * b.depth;
          let tx = ptr.nx * b.kx, ty = ptr.ny * b.kx * 0.7;
          if (fine && ptr.in) {
            const ddx = cx - ptr.x, ddy = cy - ptr.y, d = Math.hypot(ddx, ddy) || 1;
            /* atração leve (as bolinhas são links: elas se inclinam na direção do mouse, nunca fogem) */
            if (d < 280 && d > 46) { const f = Math.sin((1 - d / 280) * Math.PI * 0.5) * 12; tx -= (ddx / d) * f; ty -= (ddy / d) * f; }
          }
          b.vx += (tx - b.x) * 0.09; b.vy += (ty - b.y) * 0.09;
          b.vx *= 0.8; b.vy *= 0.8;
          b.x += b.vx; b.y += b.vy;
          b.el.style.translate = `${b.x.toFixed(1)}px ${(b.y + y * b.depth).toFixed(1)}px`;
        });
      }
    } else if (!heroDone) { heroDone = true; }
    updateRs(y, vh);
    updateSvc();
    updatePeek();
    if (typeof pill !== 'undefined' && pill) { const ct = $('#contact'); const cr = ct ? ct.getBoundingClientRect() : null; pill.classList.toggle('on', y > vh * 1.1 && !(cr && cr.top < vh * 0.7)); }
    updateMethod();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  // a linha entre seções precisa recalcular quando a altura da página muda
  const rebuild = () => mkThread();
  addEventListener('load', rebuild);
  addEventListener('resize', () => { clearTimeout(rebuild.t); rebuild.t = setTimeout(rebuild, 200); });
  if ('ResizeObserver' in window) { let h = document.body.offsetHeight; new ResizeObserver(() => { if (Math.abs(document.body.offsetHeight - h) > 40) { h = document.body.offsetHeight; clearTimeout(rebuild.t); rebuild.t = setTimeout(rebuild, 250); } }).observe(document.body); }
  rebuild();
  // ------------------------------------------------------------ conexão: service worker (página offline), aviso de queda e "tentar de novo"
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
  }
  const toast = document.createElement('div');
  toast.className = 'fx-toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  let toastTimer = 0;
  const say = (msg, ok) => { clearTimeout(toastTimer); toast.textContent = msg; toast.classList.toggle('ok', !!ok); toast.classList.add('on'); if (ok) toastTimer = setTimeout(() => toast.classList.remove('on'), 3200); };
  addEventListener('offline', () => say(document.documentElement.lang === 'en' ? 'You are offline. Pages you already opened still work.' : 'Você está sem internet. As páginas que você já abriu continuam funcionando.', false));
  addEventListener('online', () => say(document.documentElement.lang === 'en' ? 'Back online.' : 'Conexão de volta.', true));
  document.addEventListener('click', (e) => { const r = e.target.closest && e.target.closest('[data-reload]'); if (r) { e.preventDefault(); location.reload(); } });
})();

