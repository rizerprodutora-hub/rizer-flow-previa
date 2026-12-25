// Mídia kit do David Costa: menu, copiar e-mail, nome do rodapé e triagem antes do WhatsApp
// (mesmo comportamento dos sites da Jú e da Malu, sem servidor: nada é guardado).
(() => {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const en = document.documentElement.lang === 'en', L = (pt, us) => (en ? us : pt);
  const aviso = $('.aviso'); let tAviso;
  const avisar = msg => { aviso.textContent = msg; aviso.classList.add('on'); clearTimeout(tAviso); tAviso = setTimeout(() => aviso.classList.remove('on'), 2200); };
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-copiar]'); if (!b) return;
    const txt = b.dataset.copiar;
    try { await navigator.clipboard.writeText(txt); }
    catch { const t = Object.assign(document.createElement('textarea'), { value: txt }); document.body.append(t); t.select(); document.execCommand('copy'); t.parentNode.removeChild(t); }
    avisar(b.dataset.ok || L('Copiado', 'Copied'));
  });
  const botaoMenu = $('.topo-menu'), gaveta = $('#gaveta');
  botaoMenu?.addEventListener('click', () => {
    const abrir = gaveta.hidden; gaveta.hidden = !abrir;
    botaoMenu.setAttribute('aria-expanded', abrir);
    botaoMenu.textContent = abrir ? L('Fechar', 'Close') : 'Menu';
  });
  gaveta?.addEventListener('click', e => { if (e.target.closest('a') && !gaveta.hidden) botaoMenu.click(); });
  const nome = $('.rodape-nome');
  if (nome && 'IntersectionObserver' in window) new IntersectionObserver(([it], io) => { if (it.isIntersecting) { nome.classList.add('visivel'); io.disconnect(); } }, { threshold: .3 }).observe(nome);
  else nome?.classList.add('visivel');

  const folha = $('#contratar'); if (!folha) return;
  const passos = $$('.folha-passo', folha), form = $('form.folha-form', folha); let quem = '';
  const passo = n => passos.forEach(p => { p.hidden = p.dataset.passo !== n; });
  document.addEventListener('click', e => { if (!e.target.closest('[data-contratar]')) return; passo('quem'); folha.showModal(); });
  $('.folha-fechar', folha).addEventListener('click', () => folha.close());
  folha.addEventListener('click', e => { if (e.target === folha) folha.close(); });
  $$('[data-quem]', folha).forEach(b => b.addEventListener('click', () => {
    quem = b.dataset.quem;
    if (quem === 'seguidor') passo('seguidor'); else { passo('dados'); form.nome.focus(); }
  }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form)), serv = form.servico.selectedOptions[0]?.text;
    const linhas = [L('Olá! Vim pelo mídia kit do David Costa', 'Hi! I came from David Costa\'s media kit') + (quem === 'agencia' ? L(' (sou de agência)', ' (agency)') : '') + '.',
      `${L('Nome', 'Name')}: ${f.nome}`, `${L('Marca/empresa', 'Brand/company')}: ${f.empresa}`];
    if (f.perfil) linhas.push(`Instagram/site: ${f.perfil}`);
    linhas.push(`${L('Interesse', 'Interest')}: ${f.servico ? serv : L('ainda não sei', 'not sure yet')}`);
    if (f.msg) linhas.push('', f.msg);
    location.href = `https://wa.me/${folha.dataset.zap}?text=${encodeURIComponent(linhas.join('\n'))}`;
  });
})();
