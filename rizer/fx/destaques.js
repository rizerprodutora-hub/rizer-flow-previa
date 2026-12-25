/* Destaques estilo Instagram embaixo do formulário: bolinhas que abrem stories.
   Preços e prazos = os de ofertas-dados.js (conferido 25/11/2026). Se mudar lá, mudar aqui.
   Botão "Quero isso" leva direto para a pergunta certa do formulário (window.rzEscolher). */
(function () {
  var SITE = 'https://rizeroficial.com/';
  var I = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var IC = {
    como: I('<circle cx="5" cy="6" r="2"/><circle cx="19" cy="12" r="2"/><circle cx="5" cy="18" r="2"/><path d="M7 6h4a6 6 0 0 1 6 6M7 18h4a6 6 0 0 0 6-6"/>'),
    idv: I('<path d="M12 19l7-7 2 2-7 7-2-2z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/>'),
    social: I('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>'),
    site: I('<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M2.5 9h19M6 6.5h.01M8.5 6.5h.01"/>'),
    google: I('<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>'),
    influ: I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M18 4l.9 1.9L21 6.8l-2.1.9L18 9.6l-.9-1.9L15 6.8l2.1-.9z"/>'),
    app: I('<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10 18.5h4M9.5 8l2 2 3.5-3.5"/>'),
    kit: I('<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16a3 3 0 0 1 6 0M14 10h4M14 13.5h3"/>')
  };
  var plano = function (nome, preco, prazo, itens) { return { t: nome, preco: preco, prazo: prazo, itens: itens }; };
  var DEST = [
    { id: 'como', cor: '#C9CBD3', nome: 'Como funciona', slides: [
      { t: 'Do formulário à proposta.', x: 'Você conta o que precisa e a Rizer responde com o caminho certo, sem reunião longa.' },
      { t: 'Passo a passo.', lista: ['Responde o formulário em menos de um minuto', 'A mensagem chega pronta no WhatsApp da Rizer', 'Você recebe a proposta com valor e prazo', 'Combinado, a gente começa'] },
      { t: 'Bora começar?', cta: ['empresa'] }
    ] },
    { id: 'idv', cor: '#3D7BFF', nome: 'Identidade', slides: [
      { t: 'Sua empresa é melhor do que parece?', x: 'Identidade visual profissional: a marca passa o valor do que você vende.' },
      plano('Essencial', 'R$ 997', '3 a 5 dias úteis', ['Símbolo e logotipo vetorizado', 'Paleta de cores e tipografia', 'Manual rápido da marca em PDF', 'Bio, capas de destaque e template de apresentação']),
      plano('Premium', 'R$ 1.797', '5 a 8 dias úteis', ['Naming, narrativa e tom de voz', 'Símbolo e variações do logotipo', 'Manual completo da marca', 'Mockups de aplicação']),
      plano('Elite', 'R$ 2.497', '8 a 12 dias úteis', ['Tudo do Premium com tipografia personalizada', 'Papelaria completa', 'Site institucional e link na bio', 'Linha editorial e análise de concorrentes']),
      { t: 'Vamos dar uma cara nova à sua marca?', x: 'À vista no Pix ou parcelado no cartão.', cta: ['empresa', 'idv'] }
    ] },
    { id: 'social', cor: '#E1306C', nome: 'Social media', slides: [
      { t: 'Sua empresa precisa de mais que posts.', x: 'Planejamento, conteúdo e estratégia para o Instagram trazer cliente.' },
      plano('Rizer Social', 'a partir de R$ 1.990/mês', 'planejamento em 5 a 7 dias úteis', ['Planejamento mensal e calendário', 'Pautas, design e legendas', 'Edição de vídeo com o seu material', 'Publicação e acompanhamento']),
      plano('Assessoria Rizer', 'a partir de R$ 3.490/mês', 'diagnóstico em 3 a 5 dias úteis', ['Uma equipe que recebe o problema e executa a solução', 'Mídia paga só quando faz sentido e está na proposta']),
      plano('Rizer 360', 'a partir de R$ 6.900/mês', 'cronograma na proposta', ['Várias frentes de marketing ao mesmo tempo', 'Reunião quinzenal e acompanhamento semanal', 'Prioridades revistas a cada ciclo']),
      { t: 'Quer a Rizer cuidando do seu Instagram?', x: 'O escopo final vem na proposta.', cta: ['empresa', 'social'] }
    ] },
    { id: 'site', cor: '#1FCB7B', nome: 'Sites', slides: [
      { t: 'Seu negócio merece mais que um Instagram.', x: 'Uma página feita para apresentar e vender, no seu domínio. Pagamento único.' },
      plano('Link na bio', 'R$ 700', 'a opção de entrada', ['Página no estilo desta, com a sua marca', 'Formulário que manda o cliente pronto para o WhatsApp', 'Destaques com seus serviços e preços']),
      plano('Link na bio + domínio', 'R$ 1.000', 'com 1 ano de domínio e hospedagem', ['Tudo do Link na bio', 'Endereço próprio, ex.: suamarca.com.br', 'Domínio e hospedagem pagos por 1 ano']),
      plano('Landing page', 'R$ 1.497', '5 a 7 dias úteis', ['1 página com foco em conversão', 'Uma chamada para ação principal', 'Pronta para tráfego pago', 'Domínio próprio']),
      plano('Site institucional', 'R$ 2.997', '10 a 15 dias úteis', ['Início, sobre, serviços e contato', 'Estrutura pensada para o Google', 'Integração com WhatsApp e redes']),
      plano('Site avançado', 'R$ 5.497', '20 a 30 dias úteis', ['Estrutura para curso, mentoria ou catálogo', 'Várias ofertas e páginas de venda', 'Integrações conforme a necessidade']),
      { t: 'Bora colocar sua empresa no ar?', cta: ['empresa', 'site'] }
    ] },
    { id: 'google', cor: '#FFB21E', nome: 'Google', slides: [
      { t: 'Seu cliente procura. Sua empresa aparece?', x: 'Perfil da Empresa no Google arrumado para aparecer no Maps e na busca.' },
      plano('Google Local', 'R$ 500', '2 a 4 dias úteis', ['Análise do perfil e ajuda na verificação', 'Categorias, descrição, horários e contatos', 'Organização visual, fotos e links']),
      plano('Google + Instagram', 'R$ 900', '5 a 7 dias úteis', ['Tudo do Google Local', 'Bio, chamada, links e destaques do Instagram', 'Caminho Google → Instagram → WhatsApp']),
      plano('Presença Digital', 'R$ 1.500', '10 a 15 dias úteis', ['Tudo do Google Local', 'Instagram estruturado', 'Site com serviços, localização e contato', '1 ano de domínio e hospedagem']),
      { t: 'Quer aparecer quando te procuram?', cta: ['empresa', 'google'] }
    ] },
    { id: 'influ', cor: '#FF6B4A', nome: 'Influenciadores', slides: [
      { t: 'Creators da casa para a sua marca.', x: 'Chegou aqui por um influenciador? A Rizer agencia os creators e monta a campanha com a sua empresa.' },
      { creator: ['Jú Blogger', '/rizer-flow-previa/rizer/images/ju-blogger/avatar.jpg', 'https://jublogger.com/media-kit'] },
      { creator: ['Malu Alves', '/rizer-flow-previa/rizer/images/malu-alves/rosto.jpg', 'https://malualves.site/media-kit'] },
      { creator: ['David Costa', '/rizer-flow-previa/rizer/images/david-costa/casting.webp', SITE + 'media-kit-david.html'] },
      { t: 'Quer fechar com eles?', x: 'Conte da sua marca e a Rizer indica o creator certo.', cta: ['parceria'] }
    ] },
    { id: 'kit', cor: '#22D3EE', nome: 'Mídia kit', slides: [
      { t: 'Seu conteúdo merece uma apresentação profissional.', x: 'É o que você manda para as marcas antes de fechar uma publi.', mock: 'kit' },
      plano('Mídia kit em PDF', 'R$ 197', '2 a 3 dias úteis', ['Estilos para escolher', 'Pronto para mandar para as marcas']),
      plano('Mídia kit em site', 'R$ 397', '3 a 5 dias úteis', ['Num link só seu', 'O PDF vem de bônus', 'Estilos para escolher']),
      { t: 'Bora fechar mais publis?', cta: ['creator', 'midiakit'] }
    ] }
  ];

  // cada página mostra os destaques que fazem sentido para ela
  var MODO = document.body.getAttribute('data-modo');
  DEST.push({ id: 'app', cor: '#F77737', nome: 'App', slides: [
    { t: 'O app do influenciador.', x: 'Mídia kit, parcerias e assistente num lugar só.', mock: 'app' },
    { t: 'Feito para quem vive de publi.', lista: ['Seu mídia kit sempre atualizado', 'Marcas, propostas e entregas organizadas', 'Um assistente para te ajudar no dia a dia'] },
    { t: 'Bora testar?', x: 'Abre direto no influenciador.site.', ir: ['Abrir o app', 'https://influenciador.site'] }
  ] });
  DEST = DEST.filter(function (x) { return MODO === 'tv' ? ['influ', 'kit', 'app', 'como'].indexOf(x.id) >= 0 : x.id !== 'app'; });
  if (MODO === 'tv') DEST.sort(function (a, b) { return ['influ', 'kit', 'app', 'como'].indexOf(a.id) - ['influ', 'kit', 'app', 'como'].indexOf(b.id); });
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var bolas = $('bolas'), box = $('story');
  if (!bolas || !box) return;

  bolas.innerHTML = (MODO === 'tv' || MODO === 'rai' ? '' : '<a class="cp-bola" href="/rizer-flow-previa/rizer/nichos/" style="--bc:#FFB21E"><span class="cp-anel"><span class="cp-mio">' +
      I('<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M5 13v7h14v-7"/><path d="M10 20v-4h4v4"/>') +
      '</span></span><small>Segmentos</small></a>') + DEST.map(function (d, i) {
    return '<button class="cp-bola" type="button" data-i="' + i + '" style="--bc:' + d.cor + '"><span class="cp-anel"><span class="cp-mio">' +
      IC[d.id] + '</span></span><small>' + esc(d.nome) + '</small></button>';
  }).join('');

  var di = 0, si = 0, timer = null, ini = 0, DUR = 6000, pausa = false, resto = DUR;

  function slideHtml(s, d) {
    if (s.mock === 'app') return '<div class="mk-tel" aria-hidden="true"><div class="mk-ilha"></div><div class="mk-topo"><i class="mk-av"></i><span><b></b><em></em></span></div><div class="mk-abas"><span class="on">Mídia kit</span><span>Parcerias</span><span>Assistente</span></div><div class="mk-cards"><i></i><i></i><i></i></div><div class="mk-lista"><p><i></i><b></b><em>nova</em></p><p><i></i><b></b><em>fechada</em></p><p><i></i><b></b><em>entregue</em></p></div></div>' + '<h3 class="st-t">' + esc(s.t) + '</h3>' + (s.x ? '<p class="st-x">' + esc(s.x) + '</p>' : '');
    if (s.mock === 'kit') return '<div class="mk-kit" aria-hidden="true"><div class="mk-capa"></div><i class="mk-av"></i><b class="mk-nome"></b><div class="mk-nums"><span></span><span></span><span></span></div><div class="mk-marcas"><i></i><i></i><i></i><i></i></div><div class="mk-btn">Fechar publi</div></div>' + '<h3 class="st-t">' + esc(s.t) + '</h3>' + (s.x ? '<p class="st-x">' + esc(s.x) + '</p>' : '');
    if (s.creator) return '<div class="st-creator"><img src="' + s.creator[1] + '" alt=""><h3>' + esc(s.creator[0]) + '</h3><p class="st-x">Creator da casa, agenciada pela Rizer.</p><a class="st-link" href="' + s.creator[2] + '" target="_blank" rel="noopener">Ver mídia kit</a><button class="st-cta" type="button" data-p="parceria" data-s="influ" data-c="' + esc(s.creator[0]) + '">Fechar parceria</button></div>';
    var h = s.preco ? '<p class="st-tag">Plano</p><h3 class="st-t">' + esc(s.t) + '</h3><p class="st-preco"><b>' + esc(s.preco) + '</b><small>' + esc(s.prazo) + '</small></p>' : '<h3 class="st-t">' + esc(s.t || '') + '</h3>';
    var fim = d.slides[d.slides.length - 1].cta;
    if (s.preco && fim) s = Object.assign({}, s, { cta: fim, ctaTxt: 'Quero o ' + s.t });
    if (s.itens || s.lista) h += '<ul class="st-lista">' + (s.itens || s.lista).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
    if (s.planos) h += '<ul class="st-planos">' + s.planos.map(function (p) { return '<li><span><b>' + esc(p[0]) + '</b><small>' + esc(p[2]) + '</small></span><em>' + esc(p[1]) + '</em></li>'; }).join('') + '</ul>';
    if (s.x) h += '<p class="st-x">' + esc(s.x) + '</p>';
    if (s.ir) h += '<a class="st-cta" href="' + s.ir[1] + '" target="_blank" rel="noopener">' + esc(s.ir[0]) + '</a>';
    if (s.cta) h += '<button class="st-cta" type="button" data-p="' + s.cta[0] + '" data-s="' + (s.cta[1] || '') + '">' + esc(s.ctaTxt || 'Quero isso') + '</button>';
    return h;
  }
  function abrir(i) {
    di = i; si = 0; box.hidden = false; document.documentElement.classList.add('story-on');
     mostrar();
  }
  function fechar() { clearTimeout(timer); box.hidden = true; document.documentElement.classList.remove('story-on'); }
  function mostrar() {
    var d = DEST[di], s = d.slides[si]; box.style.setProperty('--bc', d.cor);
    
    box.innerHTML = '<div class="st-card"><div class="st-barras">' + d.slides.map(function (_, j) { return '<i class="' + (j < si ? 'ok' : j === si ? 'on' : '') + '"><b></b></i>'; }).join('') + '</div>' +
      '<div class="st-topo"><span class="st-av">' + IC[d.id] + '</span><b>' + esc(d.nome) + '</b><button class="st-x-btn" type="button" aria-label="Fechar">×</button></div>' +
      '<div class="st-corpo' + (si === 0 ? ' capa' : '') + '">' + slideHtml(s, d) + (si === 0 ? '<p class="st-dica">Toque para ver mais</p>' : '') + '</div><button class="st-nav st-prev" type="button" aria-label="Anterior"></button><button class="st-nav st-next" type="button" aria-label="Próximo"></button></div>';
    resto = DUR; correr();
  }
  function correr() {
    clearTimeout(timer); ini = Date.now();
    var b = box.querySelector('.st-barras .on b'); if (b) { b.style.transition = 'none'; b.style.width = ((1 - resto / DUR) * 100) + '%'; b.offsetWidth; b.style.transition = 'width ' + resto + 'ms linear'; b.style.width = '100%'; }
    timer = setTimeout(prox, resto);
  }
  function parar() { if (pausa) return; pausa = true; clearTimeout(timer); resto -= Date.now() - ini; var b = box.querySelector('.st-barras .on b'); if (b) { b.style.width = getComputedStyle(b).width; b.style.transition = 'none'; } }
  function seguir() { if (!pausa) return; pausa = false; correr(); }
  function prox() { var d = DEST[di]; if (si < d.slides.length - 1) { si++; mostrar(); } else fechar(); } // fim do destaque: volta para a página (igual ao Instagram)
  function ant() { if (si > 0) { si--; mostrar(); } else if (di > 0) { di--; si = DEST[di].slides.length - 1; mostrar(); } else mostrar(); }

  window.rzStory = function (id, slide) { var i = DEST.findIndex(function (x) { return x.id === id; }); if (i < 0) return; abrir(i); si = slide || 0; mostrar(); };
  document.addEventListener('click', function (e) { var a = e.target.closest('[data-story]'); if (a) { e.preventDefault(); window.rzStory(a.getAttribute('data-story'), +a.getAttribute('data-slide')); } });
  bolas.addEventListener('click', function (e) { var b = e.target.closest('.cp-bola'); if (b) abrir(+b.getAttribute('data-i')); });
  box.addEventListener('click', function (e) {
    if (e.target.closest('.st-x-btn') || e.target === box) return fechar();
    var c = e.target.closest('.st-cta');
    if (c) { fechar(); if (window.rzEscolher) window.rzEscolher(c.getAttribute('data-p'), c.getAttribute('data-s'), c.getAttribute('data-c')); return; }
    if (e.target.closest('.st-next')) return prox();
    if (e.target.closest('.st-prev')) return ant();
  });
  // Segurar pausa; arrastar para baixo fecha (o cartão acompanha o dedo)
  var y0 = null, dy = 0, arrastou = false;
  box.addEventListener('pointerdown', function (e) { if (e.target.closest('.st-x-btn,.st-cta,.st-link')) return; y0 = e.clientY; dy = 0; arrastou = false; parar(); });
  box.addEventListener('pointermove', function (e) {
    if (y0 === null) return; dy = Math.max(0, e.clientY - y0); if (dy > 8) arrastou = true;
    var c = box.querySelector('.st-card'); if (c && arrastou) { c.style.transition = 'none'; c.style.transform = 'translateY(' + dy + 'px) scale(' + (1 - Math.min(dy, 400) / 1600) + ')'; box.style.background = 'rgba(3,4,6,' + Math.max(.15, .72 - dy / 600) + ')'; }
  });
  function soltar() {
    if (y0 === null) return; y0 = null; var c = box.querySelector('.st-card');
    if (arrastou && dy > 110) { if (c) { c.style.transition = 'transform .25s ease-in, opacity .25s'; c.style.transform = 'translateY(100vh) scale(.85)'; c.style.opacity = '0'; } setTimeout(function () { box.style.background = ''; fechar(); }, 230); return; }
    if (c) { c.style.transition = 'transform .35s cubic-bezier(.2,.8,.2,1)'; c.style.transform = ''; } box.style.background = ''; seguir();
  }
  box.addEventListener('pointerup', soltar); box.addEventListener('pointercancel', soltar);
  box.addEventListener('click', function (e) { if (arrastou) { e.stopImmediatePropagation(); arrastou = false; } }, true);
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') fechar(); else if (e.key === 'ArrowRight') prox(); else if (e.key === 'ArrowLeft') ant();
  });
})();
