/* Formulário em etapas da área do Raí: uma pergunta por tela, voltar (botão ou gesto do celular),
   revisão no fim e mensagem pronta no WhatsApp ou no e-mail. Nada é salvo. */
(() => {
  const WA = '5571999016925', EMAIL = 'oficialrizer@gmail.com';
  const f = document.getElementById('fm'); if (!f) return;
  const passos = [...f.querySelectorAll('.st')];
  const total = passos.length - 1; // o último é a revisão
  const barra = document.querySelector('.fm-bar i'), cont = document.querySelector('.fm-n'), voltar = document.querySelector('.fm-back');
  const erro = document.getElementById('erro');
  let atual = -1, editando = false;

  const valor = (k) => {
    if (k === 'invest') { // valor escrito vale mais que a faixa marcada; só número vira "R$ ..."
      const t = (f.elements.invest_txt.value || '').trim();
      if (t) return /^[\d.,\s]+$/.test(t) ? 'R$ ' + t : t;
    }
    const el = f.elements[k]; if (!el) return '';
    if (el instanceof RadioNodeList) { const r = f.querySelector(`input[name="${k}"]:checked`); return r ? r.dataset.t : ''; }
    return (el.value || '').trim();
  };
  const aviso = (t) => { erro.textContent = t || ''; };
  const preencher = () => {
    const nome = valor('nome').split(' ')[0] || 'você', marca = valor('marca') || 'sua marca';
    f.querySelectorAll('[data-nome]').forEach((e) => (e.textContent = nome));
    f.querySelectorAll('[data-marca]').forEach((e) => (e.textContent = marca));
  };
  const resumo = () => {
    const box = document.getElementById('res'); box.textContent = '';
    passos.slice(0, total).forEach((p, i) => {
      const v = valor(p.dataset.k);
      const l = document.createElement('div'); l.className = 'res-l';
      const d = document.createElement('div');
      const s = document.createElement('small'); s.textContent = p.dataset.label;
      const b = document.createElement('b'); b.textContent = v || 'Não informado'; if (!v) b.className = 'vazio';
      d.append(s, b);
      const e = document.createElement('button'); e.type = 'button'; e.className = 'res-ed'; e.textContent = 'Editar';
      e.addEventListener('click', () => { editando = true; ir(i, false, true); });
      l.append(d, e); box.append(l);
    });
  };

  // as faixas de investimento mudam conforme o serviço escolhido na 1ª pergunta
  const faixas = () => {
    const sel = f.querySelector('input[name="assunto"]:checked');
    const a = sel ? sel.value : 'outro';
    const grupos = [...f.querySelectorAll('.ops[data-para]')];
    const tem = grupos.some((g) => g.dataset.para === a);
    grupos.forEach((g) => (g.hidden = g.dataset.para !== (tem ? a : 'outro')));
    f.elements.invest_txt.placeholder = a === 'social' ? 'Ex.: R$ 2.500 por mês' : 'Ex.: R$ 800';
  };
  function mostrar(n, volta) {
    if (atual >= 0) passos[atual].classList.remove('on', 'volta');
    atual = n;
    const p = passos[n];
    preencher(); if (n === total) resumo();
    if (p.dataset.k === 'invest') faixas();
    p.classList.toggle('volta', !!volta); p.classList.add('on');
    barra.style.width = (n / total) * 100 + '%';
    cont.textContent = n < total ? `${n + 1} de ${total}` : 'Revisar';
    voltar.hidden = n === 0;
    const nx = p.querySelector('.fm-next'); if (nx) nx.firstChild.textContent = editando ? 'Salvar ' : 'Continuar ';
    aviso('');
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    const campo = p.querySelector('input.campo, textarea.campo');
    if (campo && !p.querySelector('.ops')) setTimeout(() => campo.focus({ preventScroll: true }), 60);
  }
  // cada etapa entra no histórico: o voltar do celular e do navegador volta uma pergunta
  function ir(n, volta, push = true) {
    if (push) history.pushState({ fm: n }, ''); else history.replaceState({ fm: n }, '');
    mostrar(n, volta);
  }
  const avancar = () => {
    const p = passos[atual], campo = p.querySelector('[required]');
    if (campo && !campo.value.trim()) { aviso('Preenche aqui pra continuar.'); campo.focus(); return; }
    if (editando) {
      // mudou o serviço e a faixa foi zerada: pergunta o investimento de novo, com as faixas novas
      const iInv = passos.findIndex((x) => x.dataset.k === 'invest');
      if (p.dataset.k === 'assunto' && !valor('invest')) { ir(iInv); return; }
      editando = false; ir(total); return;
    }
    ir(atual + 1);
  };

  f.addEventListener('click', (e) => {
    if (e.target.closest('.fm-next')) avancar();
    else if (e.target.closest('.fm-skip')) { const c = passos[atual].querySelector('.campo'); if (c) c.value = ''; avancar(); }
    else if (e.target.closest('.chip')) { f.elements.vende.value = e.target.closest('.chip').dataset.v; avancar(); }
  });
  // escolher uma opção já avança (com um respiro para ver a marcação)
  f.addEventListener('change', (e) => {
    if (e.target.type !== 'radio') return;
    if (e.target.name === 'invest') f.elements.invest_txt.value = '';
    // trocou o serviço: a faixa marcada antes pode não existir mais, então zera
    if (e.target.name === 'assunto') f.querySelectorAll('input[name="invest"]').forEach((r) => (r.checked = false));
    setTimeout(avancar, 220);
  });
  // escrever um valor desmarca a faixa escolhida antes
  f.elements.invest_txt.addEventListener('input', () => { f.querySelectorAll('input[name="invest"]').forEach((r) => (r.checked = false)); });
  f.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    if (e.target.tagName === 'TEXTAREA' && !(e.ctrlKey || e.metaKey)) return;
    if (e.target.closest('.st')) { e.preventDefault(); if (atual < total) avancar(); }
  });
  voltar.addEventListener('click', () => { if (atual > 0) history.back(); });
  window.addEventListener('popstate', (e) => {
    const n = e.state && typeof e.state.fm === 'number' ? e.state.fm : 0;
    editando = false; mostrar(n, n < atual);
  });

  const texto = () => {
    const linhas = ['Olá, Rizer! Vim pelo formulário.', '', 'Assunto: ' + valor('assunto'), 'Nome: ' + valor('nome'), 'Marca: ' + valor('marca'),
      'O que vende: ' + (valor('vende') || '-'), 'Instagram: ' + (valor('insta') || '-'), 'Cidade: ' + (valor('cidade') || '-'), 'Prazo: ' + (valor('prazo') || '-'), 'Investimento: ' + (valor('invest') || '-')];
    if (valor('msg')) linhas.push('', 'Mensagem: ' + valor('msg'));
    return linhas.join('\n');
  };
  const enviar = (tipo) => {
    if (!valor('nome') || !valor('marca')) { aviso('Falta seu nome ou o nome da marca.'); return; }
    location.href = tipo === 'wa'
      ? 'https://wa.me/' + WA + '?text=' + encodeURIComponent(texto())
      : 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Formulário Rizer · ' + (valor('assunto') || 'Contato')) + '&body=' + encodeURIComponent(texto());
  };
  document.getElementById('wa').addEventListener('click', () => enviar('wa'));
  document.getElementById('em').addEventListener('click', () => enviar('em'));
  f.addEventListener('submit', (e) => e.preventDefault());

  // ?assunto=site já marca o assunto e começa na pergunta seguinte
  const a = (new URLSearchParams(location.search).get('assunto') || '').toLowerCase();
  const r = a && f.querySelector(`input[name="assunto"][value="${CSS.escape(a)}"]`);
  history.replaceState({ fm: 0 }, '');
  mostrar(0);
  if (r) { r.checked = true; ir(1); }
})();
