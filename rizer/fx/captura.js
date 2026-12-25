/* Link único de captura da Rizer. Edite PERFIS/SERVICOS/perguntas para mudar o fluxo.
   Atalhos para anúncios e posts: /comecar?p=empresa&s=idv (pula as escolhas). */
(function () {
  var WA = '5571999016925';
  var MATERIAIS = 'https://shimmer-switch-56d.notion.site/415915c8ee50819da57cd6f1ff60d475';
  var BLACK_ATIVA = true; // Raí reprovou a oferta Black em 25/11; true volta a mostrar (some sozinha após 27/11)
  var black = BLACK_ATIVA && new Date() <= new Date('2026-11-27T23:59:59-03:00');
  var COR = { empresa: '#3D7BFF', parceria: '#FF6B4A', creator: '#FFB21E', aprender: '#1FCB7B' };
  var LETRAS = 'ABCDEFGHI';

  var PERFIS = [
    { v: 'empresa', t: 'Tenho uma empresa', s: 'Marca, Instagram, site e Google' },
    { v: 'parceria', t: 'Quero fechar com um influenciador', s: 'Minha empresa quer uma parceria ou publi' },
    { v: 'creator', t: 'Sou creator', s: 'Mídia kit e mais publis fechadas' },
    { v: 'aprender', t: 'Quero aprender', s: 'Materiais grátis, planilha e cursos' }
  ];
  // Página do Raí (/rizer-flow-previa/rizer/rai/): aprender primeiro, empresa vira "façam por mim", sem a opção de influenciador
  var RAI = document.body.getAttribute('data-modo') === 'rai';
  // Raí: cursos, materiais grátis e serviços. Cursos ainda não lançados = lista de espera (sem preço inventado)
  if (RAI) PERFIS = [
    { v: 'cursos', t: 'Cursos e produtos', s: 'Claude, conteúdo e Instagram na prática' },
    { v: 'gratis', t: 'Materiais grátis', s: 'Modelos prontos para copiar', href: MATERIAIS },
    { v: 'empresa', t: 'Quero que façam por mim', s: 'Os serviços da Rizer para a sua marca' },
    { v: 'creator', t: 'Sou creator', s: 'Assessoria comercial para fechar mais publis' }
  ];
  // RizerTV (/rizer-flow-previa/rizer/rizertv/): influenciador, empresa que contrata creators, empresa parceira
  var TV = document.body.getAttribute('data-modo') === 'tv';
  if (TV) PERFIS = [
    { v: 'influ', t: 'Sou influenciador', s: 'Mídia kit, app, casting e assessoria' },
    { v: 'parceria', t: 'Quero contratar creators', s: 'Publi, campanha, evento ou UGC com a minha marca' },
    { v: 'parceira', t: 'Quero ser empresa parceira', s: 'Receber projetos e campanhas da RizerTV' }
  ];
  var SERVICOS = {
    influ: [
      { v: 'kitsite', t: 'Fazer meu mídia kit', s: 'No meumidiakit.site, em PDF ou num site só seu', p: 'a partir de R$ 197', href: 'https://meumidiakit.site' },
      { v: 'app', t: 'App do influenciador', s: 'Mídia kit, gestão das parcerias e assistente', href: 'https://influenciador.site' },
      { v: 'casting', t: 'Entrar para o casting', s: 'Ser um creator da RizerTV' },
      { v: 'assessoria', t: 'Assessoria comercial', s: 'A Rizer negocia e fecha publis com você' }
    ],
    cursos: [
      { v: 'carrossel-claude', t: 'Carrossel automático no Claude', s: 'Posts prontos como no Photoshop, feitos no Claude', p: 'em breve' },
      { v: 'claude-photoshop', t: 'Claude no Photoshop', s: 'O Claude montando suas artes no Photoshop', p: 'em breve' },
      { v: 'claude-instagram', t: 'Claude no seu Instagram', s: 'Conectar, agendar e postar em mais de um perfil, de graça', p: 'em breve' },
      { v: 'planilha', t: 'Planilha de precificação', s: 'Descubra quanto cobrar', p: 'R$ 19,90' }
    ],
    empresa: [
      { v: 'idv', t: 'Identidade visual', s: 'Logo, cores e a cara da marca', p: 'a partir de R$ 997' },
      { v: 'social', t: 'Social media', s: 'A Rizer cuida do seu Instagram', p: 'a partir de R$ 990/mês' },
      { v: 'site', t: 'Site ou landing page', s: 'Uma página feita para vender', p: 'a partir de R$ 1.497' },
      { v: 'linkbio', t: 'Link na bio', s: 'Uma página como esta, que vira cliente no WhatsApp', p: 'a partir de R$ 700' },
      { v: 'google', t: 'Google Meu Negócio', s: 'Aparecer no Maps e na busca', p: 'a partir de R$ 500' },
      { v: 'influ', t: 'Campanha com influenciadores', s: 'Creators da Rizer falando da sua marca' },
      { v: 'outro', t: 'Outra coisa', s: 'Escreva o que você precisa', livre: 'Ex.: cardápio digital, fotos, tráfego pago' }
    ].filter(Boolean),
    creator: [
      { v: 'midiakit', t: 'Mídia kit', s: 'Em PDF ou num site só seu', p: 'a partir de R$ 197' },
      { v: 'assessoria', t: 'Fechar mais publis', s: 'Assessoria comercial com as marcas' },
      { v: 'casting', t: 'Entrar para o casting', s: 'Ser um creator da Rizer' }
    ],
    aprender: [
      { v: 'materiais', t: 'Materiais grátis', s: 'Modelos prontos para copiar', href: MATERIAIS },
      { v: 'planilha', t: 'Planilha de precificação', s: 'Descubra quanto cobrar', p: 'R$ 19,90' },
      { v: 'cursos', t: 'Cursos e mentorias', s: 'Entre na lista e saiba primeiro' },
      { v: 'rai', t: 'Área do Raí', s: 'Tudo o que o Raí compartilha', href: '/rizer-flow-previa/rizer/rai/' }
    ]
  };
  // Serviços na promo: aparecem num item separado dentro de Empresa. Promoção nova = mais uma linha aqui.
  var PROMOS = [
    black && { v: 'black', t: 'Identidade visual Premium', s: 'Naming, tom de voz e manual completo. Black, só até 27/11', de: 'R$ 1.797', p: 'R$ 1.000', cls: 'black' }
  ].filter(Boolean);
  if (PROMOS.length) SERVICOS.empresa.unshift({ v: 'promo', t: 'Serviços na promo', s: 'Black Rizer, por tempo limitado', p: PROMOS.length + (PROMOS.length > 1 ? ' ofertas' : ' oferta'), cls: 'promo' });
  var INVEST = {
    linkbio: ['Link na bio: R$ 700', 'Com domínio e hospedagem de 1 ano: R$ 1.000'],
    black: ['Quero a Black de R$ 1.000', 'Quero ver as outras opções'],
    idv: ['Até R$ 1.000', 'De R$ 1.000 a R$ 2.000', 'Acima de R$ 2.000'],
    social: ['Até R$ 2.000 por mês', 'De R$ 2.000 a R$ 3.500 por mês', 'Acima de R$ 3.500 por mês'],
    site: ['Até R$ 1.500', 'De R$ 1.500 a R$ 3.000', 'Acima de R$ 3.000'],
    google: ['Até R$ 500', 'De R$ 500 a R$ 1.000', 'Acima de R$ 1.000'],
    influ: ['Até R$ 1.000', 'De R$ 1.000 a R$ 5.000', 'Acima de R$ 5.000'],
    naosei: ['Até R$ 1.000', 'De R$ 1.000 a R$ 3.000', 'Acima de R$ 3.000']
  };
  if (RAI) SERVICOS.aprender = SERVICOS.aprender.filter(function (o) { return o.v !== 'rai'; });
  var NOMES = { parceira: 'Cadastro de empresa parceira', black: 'Identidade visual Premium na Black (R$ 1.000, de R$ 1.797)' };
  PROMOS.concat(SERVICOS.empresa, SERVICOS.creator, SERVICOS.aprender, SERVICOS.cursos).forEach(function (o) { if (!NOMES[o.v]) NOMES[o.v] = o.t; });

  var FAT = ['Ainda não fecho publi', 'Até R$ 1.000', 'De R$ 1.000 a R$ 5.000', 'Acima de R$ 5.000'];
  var CINV = ['Até R$ 500', 'De R$ 500 a R$ 1.000', 'De R$ 1.000 a R$ 2.000', 'Acima de R$ 2.000'];
  // Prioridade do lead: alta, média ou baixa (vai na mensagem). Creator bem no começo nem vai para o WhatsApp.
  // "R$ 1.500", "1500", "2 mil" → 1500; sem número → -1
  function valor(t) { if (!t) return -1; var s = String(t).toLowerCase().replace(/\./g, '').replace(',', '.'); var m = s.match(/(\d+(?:\.\d+)?)\s*(mil|k)?/); if (!m) return -1; return parseFloat(m[1]) * (m[2] ? 1000 : 1); }
  function faixa(lista, t, cortes) { var i = lista.indexOf(t); if (i >= 0) return i; var v = valor(t); if (v < 0) return -1; for (var n = cortes.length - 1; n >= 0; n--) if (v >= cortes[n]) return n + 1; return 0; }
  function prioridade() {
    var creator = d.p === 'creator' || d.p === 'influ';
    if (creator && ['assessoria', 'casting'].indexOf(d.s) >= 0) {
      var big = d.seg === '50 a 200 mil' || d.seg === 'Mais de 200 mil', fat = faixa(FAT, d.fat, [1, 1000, 5000]), inv = faixa(CINV, d.cinv, [500, 1000, 2000]);
      if (big || fat >= 2 || inv >= 2) return 'alta';
      if (d.seg === 'Até 10 mil' && fat <= 0 && inv <= 0) return 'inicio';
      return fat >= 1 || inv >= 1 ? 'media' : 'baixa';
    }
    if (d.p === 'empresa') { var ops = INVEST[d.s] || INVEST.naosei, k = ops.indexOf(d.invest); if (k < 0 && valor(d.invest) >= 0) k = valor(d.invest) >= 1000 ? 1 : 0; if (d.quando === 'Estou só pesquisando') return 'baixa'; return k <= 0 ? 'media' : 'alta'; }
    return 'media';
  }
  function perguntas(d) {
    if (d.p === 'influ') return [{ k: 'nome', q: 'Como você se chama?', ph: 'Seu nome', ac: 'given-name' }, { k: 'marca', q: 'Qual é o seu @?', ph: '@seuperfil' },
      { k: 'seg', q: 'Quantos seguidores você tem?', ops: ['Até 10 mil', '10 a 50 mil', '50 a 200 mil', 'Mais de 200 mil'] }].concat(['assessoria', 'casting'].indexOf(d.s) >= 0 ? [
        { k: 'cinv', q: 'Quanto você pode investir?', s: 'Assim a proposta já vem do tamanho certo.', ops: CINV, livre: 'Escreva o valor. Ex.: R$ 1.500' },
        { k: 'fat', q: 'E quanto já fatura com publi por mês?', ops: FAT, livre: 'Escreva o valor. Ex.: R$ 3.000' }] : []);
    if (d.p === 'parceira') return [{ k: 'nome', q: 'Como você se chama?', ph: 'Seu nome', ac: 'given-name' }, { k: 'marca', q: 'Qual é a sua empresa?', s: 'O nome e o @ do Instagram, se tiver.', ph: 'Doce Mel, @docemel' },
      { k: 'segm', q: 'Qual é o segmento?', ops: ['Moda e acessórios', 'Beleza e estética', 'Comida e bebida', 'Serviços'], livre: 'Escreva o segmento' },
      { k: 'tipo', q: 'Que tipo de parceria?', ops: ['Paga', 'Permuta', 'As duas'], livre: 'Escreva como prefere' }];
    var nome = { k: 'nome', q: 'Como você se chama?', ph: 'Seu nome', ac: 'given-name' };
    if (d.p === 'empresa') return [nome,
      { k: 'marca', q: 'Qual é a sua empresa?', s: 'O nome e o @ do Instagram, se tiver.', ph: 'Doce Mel, @docemel' },
      d.s === 'influ' && { k: 'creator', q: 'Com qual creator?', s: 'Todos são creators da casa, agenciados pela Rizer.', ops: ['Jú Blogger', 'Malu Alves', 'David Costa', 'Quero que me indiquem'] },
      { k: 'invest', q: 'Quanto pretende investir?', s: 'Assim a proposta já vem do tamanho certo.', ops: (INVEST[d.s] || INVEST.naosei), livre: 'Escreva o valor. Ex.: R$ 800' },
      { k: 'quando', q: 'Para quando você precisa?', ops: ['Para agora', 'Nos próximos 30 dias', 'Estou só pesquisando'] }].filter(Boolean);
    if (d.p === 'creator') return [nome,
      { k: 'marca', q: 'Qual é o seu @?', ph: '@seuperfil' },
      { k: 'seg', q: 'Quantos seguidores você tem?', ops: ['Até 10 mil', '10 a 50 mil', '50 a 200 mil', 'Mais de 200 mil'] }].concat(['assessoria', 'casting'].indexOf(d.s) >= 0 ? [
        { k: 'cinv', q: 'Quanto você pode investir?', s: 'Assim a proposta já vem do tamanho certo.', ops: CINV, livre: 'Escreva o valor. Ex.: R$ 1.500' },
        { k: 'fat', q: 'E quanto já fatura com publi por mês?', ops: FAT, livre: 'Escreva o valor. Ex.: R$ 3.000' }] : []);
    return [nome];
  }

  var LABEL = { fat: 'Fatura com publi', cinv: 'Pode investir', s: 'Quero', nome: 'Nome', marca: 'Empresa ou @', creator: 'Creator', invest: 'Investimento', quando: 'Prazo', seg: 'Seguidores', segm: 'Segmento', tipo: 'Parceria' };
  var d = {}, hist = [], $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var WA_IC = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7a11.4 11.4 0 0 1-4.4-3.9c-.3-.5-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>';

  function passos() {
    var l = [{ k: 'p' }];
    l.push({ k: 's' });
    if (d.s) l = l.concat(perguntas(d)); else if (d.p) l = l.concat(perguntas({ p: d.p, s: 'naosei' }));
    else l = l.concat(perguntas({ p: 'empresa' }));
    l.push({ k: 'fim' });
    return l;
  }
  function atual() { return passos().find(function (x) { return x.k === 'fim' || d[x.k] === undefined; }); }

  function op(o, i, cls) {
    var tag = o.href ? 'a' : 'button';
    var attr = o.href ? 'href="' + o.href + '"' + (/^http/.test(o.href) ? ' target="_blank" rel="noopener"' : '') : 'type="button" data-v="' + esc(o.v) + '"' + (o.livre ? ' data-livre="' + esc(o.livre) + '"' : '');
    return '<' + tag + ' class="cp-op ' + (o.cls || '') + ' ' + (cls || '') + '" ' + attr + ' data-i="' + i + '"'+'>' +
      '<span class="cp-k">' + LETRAS[i] + '</span><span class="cp-tx"><b>' + esc(o.t) + '</b>' + (o.s ? '<small>' + esc(o.s) + '</small>' : '') + (o.p ? '<em class="cp-preco-m">' + (o.de ? '<s>' + esc(o.de) + '</s> ' : '') + esc(o.p) + '</em>' : '') + '</span>' +
      (o.p ? '<span class="cp-preco">' + (o.de ? '<s>' + esc(o.de) + '</s> ' : '') + esc(o.p) + '</span>' : '') + '</' + tag + '>';
  }
  function cab(st) { return '<h2 class="cp-q">' + st.q + '</h2>' + (st.s ? '<p class="cp-s">' + st.s + '</p>' : ''); }

  function render(volta) {
    var st = atual(), l = passos(), i = l.findIndex(function (x) { return x.k === st.k; }), html;
    var root = document.documentElement;
    root.style.setProperty('--c', COR[d.p] || '#C9CBD3');
    if (d.p) root.setAttribute('data-p', d.p); else root.removeAttribute('data-p');
    $('prog').style.width = Math.round((i / (l.length - 1)) * 100) + '%';
    $('n').textContent = st.k === 'fim' ? 'Pronto' : (i + 1) + ' de ' + (l.length - 1);
    $('back').hidden = !hist.length; document.documentElement.classList.toggle('cp-andando', hist.length > 0);
    if (st.k === 'p') {
      html = cab({ q: 'Para começar, você é…' }) + '<div class="cp-ops">' + PERFIS.map(function (o, j) { return op(Object.assign({ c: COR[o.v] }, o), j, 'grande'); }).join('') + '</div>';
    } else if (st.k === 's') {
      html = cab(d.promo ? { q: 'Serviços na promo', s: 'Valores especiais por tempo limitado.' } : { q: d.p === 'aprender' ? 'O que você quer aprender?' : 'O que você procura?' }) + '<div class="cp-ops">' + (d.promo ? PROMOS : SERVICOS[d.p]).map(function (o, j) { return op(o, j); }).join('') + '</div>';
    } else if (st.k === 'fim' && prioridade() === 'inicio') {
      html = cab({ q: 'Bora começar do jeito certo, ' + esc((d.nome || '').split(' ')[0]) + '.', s: 'Para o seu momento, estes são os passos que mais aceleram:' }) +
        '<div class="cp-ops">' + [{ t: 'Fazer meu mídia kit', s: 'É o que as marcas pedem antes de fechar', p: 'a partir de R$ 197', href: 'https://meumidiakit.site' },
          { t: 'App do influenciador', s: 'Organize marcas, propostas e entregas', href: 'https://influenciador.site' },
          { t: 'Materiais grátis', s: 'Modelos prontos para copiar', href: MATERIAIS }].map(function (o, i) { return op(o, i); }).join('') +
        '</div><p class="cp-obs"><a href="' + linkWa() + '" target="_blank" rel="noopener">Mesmo assim, falar no WhatsApp</a></p>';
    } else if (st.k === 'fim') {
      html = cab({ q: 'Tudo certo, ' + esc((d.nome || '').split(' ')[0]) + '.', s: 'Confira e envie. A mensagem abre pronta no WhatsApp da Rizer.' }) + '<dl class="cp-res">' +
        Object.keys(LABEL).filter(function (k) { return d[k]; }).map(function (k) { return '<div><dt>' + LABEL[k] + '</dt><dd>' + esc(k === 's' ? NOMES[d.s] : d[k]) + '</dd></div>'; }).join('') +
        '</dl><a class="cp-wa" id="wa" href="' + linkWa() + '" target="_blank" rel="noopener">' + WA_IC + 'Enviar no WhatsApp</a><p class="cp-obs">Nada fica salvo nesta página.</p>';
    } else if (st.ops) {
      html = cab(st) + '<div class="cp-ops">' + st.ops.map(function (t, j) { return op({ v: t, t: t }, j); }).join('') + (st.livre ? op({ v: '__livre', t: 'Escrever outra resposta', livre: st.livre }, st.ops.length) : '') + '</div>';
    } else {
      html = cab(st) + '<form id="f" novalidate><div class="cp-in-campo"><input class="cp-inp" id="in" maxlength="120" placeholder="' + st.ph + '"' + (st.ac ? ' autocomplete="' + st.ac + '"' : '') + ' enterkeyhint="next" aria-label="' + esc(st.q) + '">' +
        '<button class="cp-go">Continuar</button></div><p class="cp-erro" id="erro" role="alert"></p></form>';
    }
    $('step').innerHTML = '<div class="cp-step' + (volta ? ' volta' : '') + '">' + html + '</div>';
    dica();
    var inp = $('in'); if (inp) { inp.value = d['_' + st.k] || ''; if (hist.length) inp.focus({ preventScroll: true }); }
  }

  // Sem interação por 3 s: um brilho verde passa de opção em opção, em loop, para mostrar que é clicável
  var dicaT = null, dicaI = null;
  function pararDica() { clearTimeout(dicaT); clearInterval(dicaI); document.querySelectorAll('.cp-op.dica').forEach(function (o) { o.classList.remove('dica'); }); }
  function dica() {
    pararDica();
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    dicaT = setTimeout(function () {
      if (mexeu && Date.now() - mexeu < 30000) return;
      var ops = [].slice.call(document.querySelectorAll('.cp-step .cp-op')); if (!ops.length) return;
      var n = 0;
      dicaI = setInterval(function () { ops.forEach(function (o) { o.classList.remove('dica'); }); ops[n % ops.length].classList.add('dica'); n++; }, 650);
    }, 3000);
  }
  var mexeu = 0;
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, function () { mexeu = Date.now(); if (dicaI || dicaT) { pararDica(); dicaT = setTimeout(dica, 30000); } }, { passive: true }); });

  function linkWa() {
    var t = [TV ? 'Oi, RizerTV! Vim pelo link.' : RAI ? 'Oi, Raí! Vim pelo seu link.' : 'Oi, Rizer! Vim pelo site.', ({ empresa: RAI ? 'Quero que façam por mim' : 'Tenho uma empresa', creator: 'Sou creator', aprender: 'Quero aprender', cursos: 'Quero o curso / entrar na lista', influ: 'Sou influenciador', parceira: 'Quero ser empresa parceira' }[d.p]) + (d.s ? '' : '') + ': ' + NOMES[d.s]];
    Object.keys(LABEL).forEach(function (k) { if (k !== 's' && d[k]) t.push(LABEL[k] + ': ' + d[k]); });
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t.join('\n'));
  }

  function responder(k, v, el) {
    if (k === 's' && v === 'promo') { if (el) el.classList.add('on'); setTimeout(function () { hist.push('promo'); d.promo = true; render(); }, el ? 180 : 0); return; }
    if (k === 'p' && v === 'parceira') { if (el) el.classList.add('on'); setTimeout(function () { hist.push('p', 's'); d.p = 'parceira'; d.s = 'parceira'; render(); }, el ? 180 : 0); return; }
    if (k === 'p' && v === 'parceria') { if (el) el.classList.add('on'); setTimeout(function () { hist.push('p', 's'); d.p = 'empresa'; d.s = 'influ'; render(); }, el ? 180 : 0); return; }
    if (el) el.classList.add('on');
    pulo(); setTimeout(function () { hist.push(k); d[k] = v; if (k !== 'p' && k !== 's') d['_' + k] = v; render(); }, el ? 180 : 0);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('button.cp-op');
    if (b && b.hasAttribute('data-livre')) { livre(b.getAttribute('data-livre')); return; }
    if (b) { responder(atual().k, b.getAttribute('data-v'), b); return; }
    if (e.target.closest('#back')) {
      var k = hist.pop();
      if (k === 'p') d = {}; else if (k === 'promo') delete d.promo; else if (k === 's') { var pr = d.promo; d = { p: d.p }; if (pr) d.promo = true; } else delete d[k];
      render(true); return;
    }
    if (e.target.closest('#wa') && window.fbq) window.fbq('track', 'Lead', { content_name: d.s });
  });
  document.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = $('in').value.trim();
    if (v.length < 2) { $('erro').textContent = 'Preencha este campo para continuar.'; $('in').focus(); return; }
    var kk = atual().k;
    if (kk === 's') { d.outro = v; NOMES.outro = 'Outra coisa: ' + v; responder('s', 'outro'); } else responder(kk, v);
  });
  // "Escrever outra resposta": troca as opções por um campo de texto na mesma pergunta
  function livre(ph) {
    var ops = document.querySelector('.cp-step .cp-ops'); if (!ops) return;
    ops.outerHTML = '<form id="f" novalidate><div class="cp-in-campo"><input class="cp-inp" id="in" maxlength="140" placeholder="' + esc(ph) + '" enterkeyhint="next" aria-label="Sua resposta"><button class="cp-go">Continuar</button></div><p class="cp-erro" id="erro" role="alert"></p></form>';
    $('in').focus();
  }
  document.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'INPUT' || e.ctrlKey || e.metaKey || e.altKey) return;
    var i = LETRAS.indexOf(e.key.toUpperCase());
    var el = i >= 0 && document.querySelector('.cp-op[data-i="' + i + '"]');
    if (el) { e.preventDefault(); el.click(); }
  });

  var q = new URLSearchParams(location.search), qp = q.get('p'), qs = q.get('s');
  if (SERVICOS[qp]) { d.p = qp; hist.push('p'); if (SERVICOS[qp].concat(qp === 'empresa' ? PROMOS : []).some(function (o) { return o.v === qs && !o.href && o.v !== 'promo'; })) { if (PROMOS.some(function (o) { return o.v === qs; })) { d.promo = true; hist.push('promo'); } d.s = qs; hist.push('s'); } }
  // faixa do topo fica desligada: a promo aparece só dentro de Empresa
  // Fundo acompanha o mouse (só mouse e sem pedido de menos movimento)
  var rf = $('rfundo'), calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (rf && !calmo && matchMedia('(pointer:fine)').matches) {
    window.addEventListener('pointermove', function (e) {
      rf.style.setProperty('--px', ((e.clientX / innerWidth - .5) * -50).toFixed(0) + 'px');
      rf.style.setProperty('--py', ((e.clientY / innerHeight - .5) * -40).toFixed(0) + 'px');
    }, { passive: true });
  }

  // ===== vida: letras do título, luz que segue o dedo/mouse, R do topo reativo =====
  var h1 = document.querySelector('.cp-h');
  if (h1 && !h1.querySelector('.ch')) {
    var n = 0; h1.innerHTML = h1.textContent.split(' ').map(function (p) { return '<span class="pal">' + p.split('').map(function (c) { return '<span class="ch" style="--i:' + (n++) + '">' + c + '</span>'; }).join('') + '</span>'; }).join(' ');
  }
  var logo = document.querySelector('.cp-logo'), poly0 = $('rpoly');
  if (poly0) document.documentElement.style.setProperty('--rmask', 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 294 431"><path d="' + poly0.getAttribute('data-d') + '"/></svg>') + '")');
  var leve = matchMedia('(max-width:760px),(pointer:coarse)').matches; // celular: sem luz que segue o dedo (pesa)
  if (!calmo && !leve) {
    var luz = document.createElement('div'); luz.className = 'cp-luz'; luz.setAttribute('aria-hidden', 'true'); document.body.appendChild(luz);
    var rl = logo && logo.querySelector('.cp-rlogo');
    var mover = function (x, y) {
      luz.style.setProperty('--lx', x + 'px'); luz.style.setProperty('--ly', y + 'px');
      if (rl) { var r = rl.getBoundingClientRect(); rl.style.setProperty('--try', Math.max(-35, Math.min(35, (x - r.left - r.width / 2) / 8)) + 'deg'); rl.style.setProperty('--trx', Math.max(-25, Math.min(25, -(y - r.top - r.height / 2) / 10)) + 'deg'); }
    };
    window.addEventListener('pointermove', function (e) { mover(e.clientX, e.clientY); }, { passive: true });
    window.addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t) mover(t.clientX, t.clientY); }, { passive: true });
    document.addEventListener('pointerover', function (e) {
      var o = e.target.closest && e.target.closest('.cp-op'); if (!o || o._luz) return; o._luz = 1;
      o.addEventListener('pointermove', function (ev) { var r = o.getBoundingClientRect(); o.style.setProperty('--mx', (ev.clientX - r.left) + 'px'); o.style.setProperty('--my', (ev.clientY - r.top) + 'px'); });
    });
  }
  function pulo() { if (!logo || calmo) return; logo.classList.remove('pula'); void logo.offsetWidth; logo.classList.add('pula'); }

  // Atalho usado pelos destaques (stories): leva direto à pergunta certa
  window.rzEscolher = function (p, s, creator) {
    if (p === 'parceria') { p = 'empresa'; s = 'influ'; }
    d = { p: p }; hist = ['p']; if (s) { d.s = s; hist.push('s'); }
    if (creator) d.creator = creator;
    render(); var pn = document.querySelector('.cp-painel'); if (pn) pn.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  render();

  // Entrada: cacos de vidro formando o R (uma vez por visita; tocar pula)
  var revelado = false;
  function revelar() {
    if (revelado) return; revelado = true;
    var root = document.documentElement, G = window.gsap;
    if (G && !calmo && !document.hidden) { G.fromTo('.cp-in', { opacity: 0, y: 26, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .9, ease: 'power3.out', stagger: .07, clearProps: 'filter,transform' });
      G.fromTo('.cp-h .ch', { yPercent: 110, opacity: 0, rotate: 8 }, { yPercent: 0, opacity: 1, rotate: 0, duration: .8, ease: 'back.out(1.6)', stagger: .025, delay: .15, onComplete: function () { h1.classList.add('brilha'); } }); }
    else if (h1) h1.classList.add('brilha');
    root.classList.remove('is-intro');
    // garantia: se a animação travar (aba em segundo plano, celular lento), tudo aparece em 2,5 s
    function mostrarTudo() {
      if (G) G.killTweensOf('.cp-in, .cp-h .ch');
      document.querySelectorAll('.cp-in, .cp-h .ch').forEach(function (e) { e.style.opacity = ''; e.style.transform = ''; e.style.filter = ''; e.style.visibility = ''; });
      if (h1) h1.classList.add('brilha');
    }
    setTimeout(mostrarTudo, 2500);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) setTimeout(mostrarTudo, 1200); });
  }
  var visto = false; try { visto = sessionStorage.getItem('rz-intro') === '1'; sessionStorage.setItem('rz-intro', '1'); } catch (e) {}
  var poly = $('rpoly');
  if (!RAI && !TV && !visto && !calmo && window.introVidro && poly) {
    window.introVidro({ d: poly.getAttribute('data-d'), onReveal: revelar });
    // limite: se a entrada não terminar em 5 s (celular lento, aba em segundo plano), ela sai e a página aparece
    setTimeout(function () { if (revelado) return; document.querySelectorAll('.iv').forEach(function (e) { e.remove(); }); document.body.style.overflow = ''; revelar(); }, 5000);
  }
  else revelar();
})();
