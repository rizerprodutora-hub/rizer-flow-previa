(function () {
  /* ======= DADOS: troque textos e preços aqui ======= */
  var WA = '5571999016925';
  /* PROPOSTA: preços e quantidades aguardando aprovação do Raí */
  var NICHOS = {
    "supermercado": {
      "ic": "carrinho",
      "nome": "Supermercado",
      "curto": "Mercado, atacarejo, hortifrúti",
      "titulo": "Seu encarte sai toda semana. Seu Instagram também deveria.",
      "sub": "A Rizer cuida da divulgação das suas ofertas no feed e nos stories.",
      "pacotes": [
        {
          "id": "start",
          "nome": "Varejo Start",
          "preco": "R$ 590",
          "obs": "por mês",
          "desc": "Para começar a postar as ofertas sem pesar no bolso.",
          "itens": [
            "Até 8 posts de oferta no feed",
            "Até 12 stories de oferta",
            "Legendas prontas",
            "Artes no padrão da sua loja"
          ]
        },
        {
          "id": "base",
          "nome": "Varejo Base",
          "preco": "R$ 900",
          "obs": "por mês",
          "desc": "Para manter as ofertas da semana sempre no ar.",
          "itens": [
            "Até 12 posts de oferta no feed",
            "Até 20 stories de oferta",
            "Planejamento mensal com o calendário de ofertas",
            "Legendas prontas",
            "Artes no padrão da sua loja"
          ]
        },
        {
          "id": "ritmo",
          "nome": "Varejo Ritmo",
          "preco": "R$ 1.200",
          "obs": "por mês",
          "desc": "Para vender todo dia, não só no fim de semana.",
          "destaque": true,
          "itens": [
            "Até 16 posts no feed (posts e carrosséis)",
            "Até 30 stories de oferta",
            "Encarte digital toda semana",
            "Até 2 Reels editados com vídeos da sua loja",
            "Campanhas de datas especiais"
          ]
        },
        {
          "id": "plus",
          "nome": "Varejo Plus",
          "preco": "R$ 1.500",
          "obs": "por mês",
          "desc": "Para a loja aparecer todo dia, em todo formato.",
          "itens": [
            "Até 20 posts no feed (posts e carrosséis)",
            "Até 40 stories de oferta",
            "Encarte digital toda semana",
            "Até 4 Reels editados com vídeos da sua loja",
            "Campanhas de datas especiais",
            "Relatório do mês: alcance e o que funcionou"
          ]
        }
      ],
      "nota": "Vídeos são editados a partir do que você grava. Gravação no local é orçada à parte."
    },
    "estetica": {
      "ic": "brilho",
      "nome": "Estética",
      "curto": "Estética, beleza, salão",
      "titulo": "Seu trabalho é bom. Falta mais gente ver.",
      "sub": "A Rizer cuida da divulgação para a sua agenda encher pelo Instagram.",
      "pacotes": [
        {
          "id": "essencial",
          "nome": "Essencial",
          "preco": "R$ 990",
          "obs": "por mês",
          "desc": "Para começar a postar com cara profissional.",
          "itens": [
            "Até 8 posts no feed (posts e carrosséis)",
            "Até 8 stories",
            "Legendas prontas",
            "Planejamento mensal simples"
          ]
        },
        {
          "id": "presenca",
          "nome": "Presença",
          "preco": "R$ 1.990",
          "obs": "por mês",
          "desc": "Para o perfil postar com constância e cara profissional.",
          "itens": [
            "Até 12 posts no feed (posts e carrosséis)",
            "Até 12 stories",
            "Planejamento mensal de conteúdo",
            "Legendas prontas",
            "1 reunião por mês"
          ]
        },
        {
          "id": "divulgacao",
          "nome": "Divulgação",
          "preco": "R$ 2.990",
          "obs": "por mês",
          "desc": "Para ser visto por mais gente da sua região.",
          "destaque": true,
          "itens": [
            "Até 16 posts no feed",
            "Até 20 stories",
            "Até 4 Reels editados com os seus vídeos",
            "Google Meu Negócio atualizado todo mês",
            "Posts de antes e depois só com autorização da cliente"
          ]
        },
        {
          "id": "completo",
          "nome": "Divulgação Completa",
          "preco": "R$ 3.990",
          "obs": "por mês",
          "desc": "Para estar presente todo dia, em todo formato.",
          "itens": [
            "Até 20 posts no feed",
            "Até 30 stories",
            "Até 8 Reels editados com os seus vídeos",
            "Google Meu Negócio atualizado todo mês",
            "Posts de antes e depois só com autorização da cliente",
            "Relatório do mês: alcance e o que funcionou",
            "2 reuniões por mês"
          ]
        }
      ],
      "nota": "Vídeos são editados a partir do que você grava. Gravação no local é orçada à parte."
    },
    "clinica": {
      "ic": "estetoscopio",
      "nome": "Clínica",
      "curto": "Clínica, consultório, odonto",
      "titulo": "A qualidade da sua clínica precisa aparecer antes da consulta.",
      "sub": "Divulgação séria e constante, dentro das regras do seu conselho profissional.",
      "pacotes": [
        {
          "id": "essencial",
          "nome": "Essencial",
          "preco": "R$ 990",
          "obs": "por mês",
          "desc": "Para começar a postar com cara profissional.",
          "itens": [
            "Até 8 posts no feed (posts e carrosséis)",
            "Até 8 stories",
            "Legendas prontas",
            "Planejamento mensal simples"
          ]
        },
        {
          "id": "presenca",
          "nome": "Presença",
          "preco": "R$ 1.990",
          "obs": "por mês",
          "desc": "Para o perfil postar com constância e cara profissional.",
          "itens": [
            "Até 12 posts no feed (posts e carrosséis)",
            "Até 12 stories",
            "Planejamento mensal de conteúdo",
            "Legendas prontas",
            "1 reunião por mês"
          ]
        },
        {
          "id": "divulgacao",
          "nome": "Divulgação",
          "preco": "R$ 2.990",
          "obs": "por mês",
          "desc": "Para ser visto por mais gente da sua região.",
          "destaque": true,
          "itens": [
            "Até 16 posts no feed",
            "Até 20 stories",
            "Até 4 Reels editados com os seus vídeos",
            "Google Meu Negócio atualizado todo mês",
            "Conteúdo revisado pelas regras de propaganda da sua área"
          ]
        },
        {
          "id": "completo",
          "nome": "Divulgação Completa",
          "preco": "R$ 3.990",
          "obs": "por mês",
          "desc": "Para estar presente todo dia, em todo formato.",
          "itens": [
            "Até 20 posts no feed",
            "Até 30 stories",
            "Até 8 Reels editados com os seus vídeos",
            "Google Meu Negócio atualizado todo mês",
            "Conteúdo revisado pelas regras de propaganda da sua área",
            "Relatório do mês: alcance e o que funcionou",
            "2 reuniões por mês"
          ]
        }
      ],
      "nota": "Vídeos são editados a partir do que você grava. Gravação no local é orçada à parte."
    },
    "restaurante": {
      "ic": "talheres",
      "nome": "Restaurante",
      "curto": "Restaurante, lanchonete, delivery",
      "titulo": "O cliente escolhe onde comer antes de sair de casa.",
      "sub": "A Rizer cuida da divulgação para encher as mesas e os pedidos.",
      "pacotes": [
        {
          "id": "essencial",
          "nome": "Essencial",
          "preco": "R$ 990",
          "obs": "por mês",
          "desc": "Para começar a postar com cara profissional.",
          "itens": [
            "Até 8 posts no feed (posts e carrosséis)",
            "Até 8 stories",
            "Legendas prontas",
            "Planejamento mensal simples"
          ]
        },
        {
          "id": "presenca",
          "nome": "Presença",
          "preco": "R$ 1.990",
          "obs": "por mês",
          "desc": "Para o perfil postar com constância e cara profissional.",
          "itens": [
            "Até 12 posts no feed (posts e carrosséis)",
            "Até 12 stories",
            "Planejamento mensal de conteúdo",
            "Legendas prontas",
            "1 reunião por mês"
          ]
        },
        {
          "id": "divulgacao",
          "nome": "Divulgação",
          "preco": "R$ 2.990",
          "obs": "por mês",
          "desc": "Para ser visto por mais gente da sua região.",
          "destaque": true,
          "itens": [
            "Até 16 posts no feed",
            "Até 20 stories",
            "Até 4 Reels editados com os seus vídeos",
            "Google Meu Negócio atualizado todo mês",
            "Cardápio e promoções da semana nos stories"
          ]
        },
        {
          "id": "completo",
          "nome": "Divulgação Completa",
          "preco": "R$ 3.990",
          "obs": "por mês",
          "desc": "Para estar presente todo dia, em todo formato.",
          "itens": [
            "Até 20 posts no feed",
            "Até 30 stories",
            "Até 8 Reels editados com os seus vídeos",
            "Google Meu Negócio atualizado todo mês",
            "Cardápio e promoções da semana nos stories",
            "Relatório do mês: alcance e o que funcionou",
            "2 reuniões por mês"
          ]
        }
      ],
      "nota": "Vídeos são editados a partir do que você grava. Gravação no local é orçada à parte."
    }
  };
  var ICONES = {
    carrinho: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h2.2l2.6 12.4a2 2 0 0 0 2 1.6h9.6a2 2 0 0 0 2-1.6L22 7H5.1"/>',
    brilho: '<path d="M12 3l1.9 5.6L19.5 10.5 13.9 12.4 12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    estetoscopio: '<path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
    talheres: '<path d="M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3zm0 0v7"/>',
    mais: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    conversa: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    caminho: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>'
  };
  function ico(n) { return '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONES[n] + '</svg></span>'; }
  var POSTS = {
    "supermercado": [
      "/rizer-flow-previa/rizer/images/supermercados/Tabloides%20e%20Encartes/Encartes%20feed/Cartaz%20promocional%20azul%20e%20laranja%20do%20supermercado.jpg",
      "/rizer-flow-previa/rizer/images/supermercados/Tabloides%20e%20Encartes/Encartes%20feed/ChatGPT%20Image%2014%20de%20set.%20de%202026%2C%2014_42_18.jpg",
      "/rizer-flow-previa/rizer/images/supermercados/Tabloides%20e%20Encartes/Encartes%20feed/ChatGPT%20Image%2014%20de%20set.%20de%202026%2C%2014_42_22.jpg",
      "/rizer-flow-previa/rizer/images/supermercados/Tabloides%20e%20Encartes/Encartes%20feed/ChatGPT%20Image%2014%20de%20set.%20de%202026%2C%2014_42_27.jpg",
      "/rizer-flow-previa/rizer/images/supermercados/Tabloides%20e%20Encartes/Encartes%20feed/ChatGPT%20Image%2014%20de%20set.%20de%202026%2C%2014_42_30.jpg",
      "/rizer-flow-previa/rizer/images/supermercados/Tabloides%20e%20Encartes/Encartes%20feed/ChatGPT%20Image%2014%20de%20set.%20de%202026%2C%2014_42_36.jpg"
    ],
    "estetica": [
      "/rizer-flow-previa/rizer/images/estetica/feed/ChatGPT%20Image%2015%20de%20set.%20de%202026%2C%2001_05_02.jpg",
      "/rizer-flow-previa/rizer/images/estetica/feed/ChatGPT%20Image%2015%20de%20set.%20de%202026%2C%2001_06_17.jpg",
      "/rizer-flow-previa/rizer/images/estetica/feed/ChatGPT%20Image%2015%20de%20set.%20de%202026%2C%2001_08_23.jpg",
      "/rizer-flow-previa/rizer/images/estetica/feed/ChatGPT%20Image%2015%20de%20set.%20de%202026%2C%2001_09_14.jpg",
      "/rizer-flow-previa/rizer/images/estetica/feed/ChatGPT%20Image%2015%20de%20set.%20de%202026%2C%2002_24_16.jpg",
      "/rizer-flow-previa/rizer/images/estetica/feed/ChatGPT%20Image%2015%20de%20set.%20de%202026%2C%2002_25_45.jpg"
    ],
    "clinica": [
      "/rizer-flow-previa/rizer/images/clinicas/feed/ChatGPT%20Image%2015%20de%20set.%20de%202026%2C%2001_12_36.jpg",
      "/rizer-flow-previa/rizer/images/clinicas/feed/ChatGPT%20Image%2015%20de%20set.%20de%202026%2C%2001_14_35.jpg",
      "/rizer-flow-previa/rizer/images/clinicas/feed/ChatGPT%20Image%2015%20de%20set.%20de%202026%2C%2001_26_18.jpg",
      "/rizer-flow-previa/rizer/images/clinicas/feed/ChatGPT%20Image%2015%20de%20set.%20de%202026%2C%2001_32_34.jpg",
      "/rizer-flow-previa/rizer/images/clinicas/feed/ChatGPT%20Image%2015%20de%20set.%20de%202026%2C%2001_33_20.jpg",
      "/rizer-flow-previa/rizer/images/clinicas/feed/ChatGPT%20Image%2015%20de%20set.%20de%202026%2C%2001_36_13.jpg"
    ],
    "restaurante": [
      "/rizer-flow-previa/rizer/images/trabalhos/restaurantes-1.jpg",
      "/rizer-flow-previa/rizer/images/trabalhos/restaurantes-2.jpg",
      "/rizer-flow-previa/rizer/images/trabalhos/restaurantes-3.jpg",
      "/rizer-flow-previa/rizer/images/restaurantes/feed/ChatGPT%20Image%2015%20de%20set.%20de%202026%2C%2012_23_36.jpg",
      "/rizer-flow-previa/rizer/images/restaurantes/feed/ChatGPT%20Image%2015%20de%20set.%20de%202026%2C%2012_23_40.jpg",
      "/rizer-flow-previa/rizer/images/restaurantes/feed/ChatGPT%20Image%2015%20de%20set.%20de%202026%2C%2012_23_42.jpg"
    ]
  };
  var SENTIDO = [
    { id: 'sim', ic: 'check', t: 'Sim, quero esse pacote' },
    { id: 'entender', ic: 'conversa', t: 'Faz sentido, mas quero entender melhor' },
    { id: 'outro', ic: 'caminho', t: 'Preciso de algo diferente' }
  ];
  /* ================================================== */

  var est = { e: 1, nicho: null, pac: null, sentido: null }, hist = [];
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function ir(e, semHist) {
    if (!semHist && e !== est.e) { hist.push(est.e); history.pushState({ e: e }, ''); }
    est.e = e;
    document.querySelectorAll('.etapa').forEach(function (s) { s.classList.toggle('on', +s.dataset.e === e); });
    $('voltar').classList.toggle('on', e > 1);
    $('barra').style.width = (e / 4 * 100) + '%';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (e === 4) resumo();
  }
  function voltar() { if (hist.length) history.back(); }
  window.addEventListener('popstate', function () { var p = hist.pop(); if (p) ir(p, true); });
  $('voltar').onclick = voltar;

  // etapa 1
  var g = '';
  Object.keys(NICHOS).forEach(function (k) {
    var n = NICHOS[k];
    g += '<button class="card" type="button" data-n="' + k + '">' + ico(n.ic) + '<b>' + esc(n.nome) + '</b><span>' + esc(n.curto) + '</span></button>';
  });
  g += '<a class="card largo" href="/rizer-flow-previa/rizer/?p=empresa">' + ico('mais') + '<b>Outro segmento</b><span>Conte o que você faz e a gente monta a proposta.</span></a>';
  $('nichos').innerHTML = g;
  $('nichos').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-n]'); if (!b) return;
    abrirNicho(b.dataset.n);
  });

  function abrirNicho(k, semHist) {
    var n = NICHOS[k]; if (!n) return;
    est.nicho = k;
    $('o-olho').textContent = 'Para ' + n.nome.toLowerCase();
    $('o-titulo').textContent = n.titulo;
    $('o-sub').textContent = n.sub + ' Escolha um pacote:';
    $('o-nota').textContent = n.nota || '';
    $('port-t').textContent = 'Modelos de posts que a Rizer cria para ' + n.nome.toLowerCase();
    $('port').innerHTML = (POSTS[k] || []).concat(POSTS[k] || []).map(function (u, i) { return '<button type="button" class="port-i" data-src="' + u + '" aria-label="Ver modelo ' + (i + 1) + '"><img src="' + u + '" alt="Modelo de post para ' + esc(n.nome) + '" loading="lazy" width="400" height="500"></button>'; }).join('');
    $('pacotes').innerHTML = n.pacotes.map(function (p) {
      return '<button class="card pac' + (p.destaque ? ' destaque' : '') + '" type="button" data-p="' + p.id + '">' +
        (p.destaque ? '<span class="tag">Recomendado</span>' : '') +
        '<div class="linha"><span class="nome">' + esc(p.nome) + '</span><span class="preco">' + esc(p.preco) + ' <small>' + esc(p.obs) + '</small></span></div>' +
        '<p class="desc">' + esc(p.desc) + '</p><ul>' + p.itens.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></button>';
    }).join('');
    ir(2, semHist);
  }
  $('pacotes').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-p]'); if (!b) return;
    est.pac = NICHOS[est.nicho].pacotes.filter(function (p) { return p.id === b.dataset.p; })[0];
    $('s-olho').textContent = est.pac.nome + ' · ' + est.pac.preco;
    ir(3);
  });

  // fileira de posts rodando sozinha (pausa quando a pessoa toca ou passa o mouse)
  (function () {
    var el = $('port'), parado = 0, ultimo = 0, pos = -1;
    var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function pausa() { parado = Date.now() + 2500; pos = -1; }
    ['pointerdown', 'touchstart', 'wheel', 'mouseenter'].forEach(function (e) { el.addEventListener(e, pausa, { passive: true }); });
    el.addEventListener('mousemove', pausa, { passive: true });
    function passo(t) {
      var dt = ultimo ? Math.min(t - ultimo, 50) : 16; ultimo = t;
      if (!reduz && est.e === 2 && Date.now() > parado && el.scrollWidth > el.clientWidth) {
        if (pos < 0) pos = el.scrollLeft;
        pos += dt * 0.04;
        var meio = el.scrollWidth / 2;
        if (pos >= meio) pos -= meio;
        el.scrollLeft = pos;
      }
      requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  })();

  // ver post grande
  $('port').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-src]'); if (!b) return;
    var z = document.createElement('div'); z.className = 'zoom'; z.setAttribute('role', 'dialog');
    z.innerHTML = '<img src="' + b.dataset.src + '" alt=""><button type="button" aria-label="Fechar">×</button>';
    z.onclick = function () { z.remove(); };
    document.body.appendChild(z);
  });

  // etapa 3
  $('sentido').innerHTML = SENTIDO.map(function (s) {
    return '<button class="card" type="button" data-s="' + s.id + '">' + ico(s.ic) + '<b>' + esc(s.t) + '</b></button>';
  }).join('');
  $('sentido').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-s]'); if (!b) return;
    est.sentido = SENTIDO.filter(function (s) { return s.id === b.dataset.s; })[0];
    ir(4);
    setTimeout(function () { $('f-nome').focus({ preventScroll: true }); }, 350);
  });

  // etapa 4
  function msg() {
    var n = NICHOS[est.nicho], nome = $('f-nome').value.trim(), emp = $('f-empresa').value.trim(), obs = $('f-obs').value.trim();
    var t = ['Olá, Rizer! Vim pela página de pacotes.', '',
      'Nome: ' + (nome || '-'), 'Negócio: ' + (emp || '-'), 'Segmento: ' + n.nome,
      'Pacote: ' + est.pac.nome + ' (' + est.pac.preco + ' ' + est.pac.obs + ')',
      'Faz sentido? ' + est.sentido.t];
    if (obs) t.push('Observação: ' + obs);
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t.join('\n'));
  }
  function resumo() {
    var n = NICHOS[est.nicho];
    $('resumo').innerHTML = '<b>' + esc(n.nome) + '</b><br>Pacote: <b>' + esc(est.pac.nome) + '</b> · ' + esc(est.pac.preco + ' ' + est.pac.obs) + '<br>' + esc(est.sentido.t);
  }
  $('enviar').addEventListener('click', function (ev) {
    if (!$('f-nome').value.trim()) { ev.preventDefault(); $('e-nome').style.display = 'block'; $('f-nome').focus(); return; }
    $('e-nome').style.display = 'none';
    this.href = msg();
  });

  // ?n=supermercado abre direto no nicho (para anúncios)
  var q = new URLSearchParams(location.search).get('n');
  if (q && NICHOS[q]) { history.replaceState({ e: 1 }, ''); abrirNicho(q); }
  else history.replaceState({ e: 1 }, '');
})();
