// Formulário de parceria em formato de stories: 5 perguntas rápidas, resposta no estilo Direct.
// Separa a marca por categoria: se combina com o creator, manda pelo WhatsApp; se não, indica outros perfis da rede.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const dlg = $('[data-story]');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  const first = dlg.dataset.first, creator = dlg.dataset.creator, wa = dlg.dataset.wa, kit = dlg.dataset.kit;
  const accepts = dlg.dataset.accepts.split(',');
  let alt = {};
  try { alt = JSON.parse(dlg.dataset.alt || '{}'); } catch (err) { alt = {}; }
  const steps = $$('.story-step', dlg);
  const bars = $$('.story-bars i', dlg);
  const hint = $('[data-hint]', dlg);
  const data = {};
  let cur = 0;
  const LABEL = { pontual: 'divulgação pontual', campanha: 'campanha com vários posts', continua: 'presença contínua', evento: 'evento ou ação', 'nao-sei': 'ainda não sabe', sim: 'já tem verba', 'ainda-nao': 'ainda sem verba', 'este-mes': 'este mês', '3-meses': 'nos próximos 3 meses', 'sem-pressa': 'sem pressa' };

  const go = (n) => {
    cur = Math.max(0, Math.min(steps.length - 1, n));
    steps.forEach((s, i) => s.classList.toggle('on', i === cur));
    bars.forEach((b, i) => b.classList.toggle('done', i < cur));
    hint.textContent = '';
    const input = $('input', steps[cur]);
    if (input) setTimeout(() => input.focus({ preventScroll: true }), 350);
    if (cur === steps.length - 1) result();
  };
  const open = () => { Object.keys(data).forEach((k) => delete data[k]); $$('.story-chips button', dlg).forEach((b) => b.classList.remove('on')); $$('input', dlg).forEach((i) => { i.value = ''; }); $('[data-dm]', dlg).innerHTML = ''; dlg.showModal(); go(0); };
  $$('[data-open-story]').forEach((b) => b.addEventListener('click', open));
  $('[data-close]', dlg).addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

  // chips: uma escolha por grupo; avança sozinho (menos nos grupos que ficam na mesma tela)
  $$('.story-chips', dlg).forEach((g) => g.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-v]');
    if (!b) return;
    $$('button', g).forEach((x) => x.classList.toggle('on', x === b));
    data[g.dataset.k] = { v: b.dataset.v, l: b.textContent.trim() };
    if (!g.hasAttribute('data-stay')) setTimeout(() => go(cur + 1), 280);
  }));
  $$('input', dlg).forEach((i) => i.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('.story-next', steps[cur]).click(); } }));

  const need = (msg, field) => {
    hint.textContent = msg; hint.classList.remove('shake'); void hint.offsetWidth; hint.classList.add('shake');
    if (field) field.focus({ preventScroll: true });
    return false;
  };
  $$('.story-next', dlg).forEach((b) => b.addEventListener('click', () => {
    if (cur === 0) { const f0 = $('input', steps[0]); const v = f0.value.trim(); if (v.length < 2) return need('Escreva o nome da marca.', f0); data.brand = v; }
    if (cur === 3 && (!data.budget || !data.when)) return need('Escolha uma opção em cada pergunta.');
    if (cur === 4) {
      const nf = $('[data-k="name"]', steps[4]), pf = $('[data-k="phone"]', steps[4]);
      const n = nf.value.trim(), p = pf.value.replace(/\D/g, '');
      if (n.length < 2) return need('Conte seu nome.', nf);
      if (p.length < 10) return need('Confira o WhatsApp com DDD.', pf);
      data.name = n; data.phone = p;
    }
    go(cur + 1);
  }));
  // toque no lado esquerdo da tela volta uma pergunta (como nos stories)
  $('.story-body', dlg).addEventListener('click', (e) => {
    if (e.target.closest('input, button, a')) return;
    const r = e.currentTarget.getBoundingClientRect();
    if (e.clientX - r.left < r.width * 0.25 && cur > 0 && cur < steps.length - 1) go(cur - 1);
  });
  addEventListener('keydown', (e) => { if (dlg.open && e.key === 'ArrowLeft' && cur > 0 && cur < steps.length - 1 && !e.target.closest('input')) go(cur - 1); });

  const msgFor = (kind) => {
    const cat = data.cat ? data.cat.l : '';
    const base = 'Oi! Sou ' + data.name + ', da marca ' + data.brand + ' (' + cat + '). ';
    const det = 'Objetivo: ' + (LABEL[data.goal.v] || data.goal.l) + '. Verba: ' + (LABEL[data.budget.v] || data.budget.l) + '. Início: ' + (LABEL[data.when.v] || data.when.l) + '. WhatsApp: ' + data.phone + '.';
    if (kind === 'fit') return base + 'Quero fechar parceria com ' + creator + '. ' + det;
    if (kind === 'analysis') return base + 'Vi o perfil de ' + creator + ', mas minha categoria não está entre as que a rede fecha hoje. Podem avaliar o meu caso? ' + det;
    return base + 'Vi o perfil de ' + creator + ', mas minha categoria é outra. Podem indicar outro creator da rede? ' + det;
  };
  const bubble = (html, who, delay) => new Promise((res) => setTimeout(() => {
    const b = document.createElement('div');
    b.className = 'dm-b ' + who;
    b.innerHTML = html;
    $('[data-dm]', dlg).appendChild(b);
    requestAnimationFrame(() => b.classList.add('in'));
    res();
  }, delay));
  async function result() {
    const box = $('[data-dm]', dlg);
    box.innerHTML = '';
    const cat = data.cat.v;
    const fit = accepts.includes(cat);
    const link = (m) => 'https://wa.me/' + wa + '?text=' + encodeURIComponent(m);
    await bubble('<span class="dm-typing"><i></i><i></i><i></i></span>', 'them', 100);
    box.innerHTML = '';
    await bubble('Oi, ' + data.name.split(' ')[0] + '! Recebi o briefing da <b>' + data.brand + '</b>.', 'them', 0);
    if (cat === 'outro') {
      await bubble('Sua categoria é diferente do que a gente costuma fechar de cara, então a equipe da Rizer analisa com calma e te responde.', 'them', 750);
      await bubble('<a class="dm-cta" href="' + link(msgFor('fit')) + '" target="_blank" rel="noopener">Enviar para análise no WhatsApp</a>', 'them cta', 700);
    } else if (fit) {
      await bubble('Boa notícia: <b>' + data.cat.l + '</b> combina com o que ' + first + ' fecha.', 'them', 750);
      await bubble('Falta só mandar pelo WhatsApp que a equipe responde com formatos e próximos passos.', 'them', 800);
      await bubble('<a class="dm-cta" href="' + link(msgFor('fit')) + '" target="_blank" rel="noopener">Enviar pelo WhatsApp</a><a class="dm-sec" href="' + kit + '">Ver mídia kit antes</a>', 'them cta', 700);
    } else {
      await bubble(data.cat.l + ' não é o foco de ' + first + ', e a gente prefere ser direto para ninguém perder tempo.', 'them', 750);
      const others = alt[cat] || [];
      if (others.length) {
        const names = others.map((o) => '<b>' + o.first + '</b>').join(' e ');
        await bubble('Na rede, ' + names + (others.length > 1 ? ' fecham' : ' fecha') + ' essa categoria.', 'them', 800);
        await bubble(others.map((o) => '<a class="dm-cta" href="' + o.href + '">Falar com ' + o.first + '</a>').join('') + '<a class="dm-sec" href="' + link(msgFor('other')) + '" target="_blank" rel="noopener">Pedir indicação no WhatsApp</a>', 'them cta', 700);
      } else {
        await bubble('Nenhum creator da rede fecha essa categoria hoje; a equipe avalia caso a caso.', 'them', 800);
        await bubble('<a class="dm-cta" href="' + link(msgFor('analysis')) + '" target="_blank" rel="noopener">Enviar para análise no WhatsApp</a>', 'them cta', 700);
      }
    }
  }
})();
