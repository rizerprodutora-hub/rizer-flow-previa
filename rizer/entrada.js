/* Decide o que aparece: página de links ou formulário. Carrega antes de tudo, sem piscar.
   Abre direto no formulário: ?p=... (anúncios), /comecar e #proposta. */
(function () {
  var R = document.documentElement, fixo = new URLSearchParams(location.search).has('p') || /^\/comecar/.test(location.pathname);
  function noForm() { return fixo || location.hash === '#proposta'; }
  function ver() { R.classList.toggle('ver-form', noForm()); }
  ver(); R.classList.add('js');
  addEventListener('hashchange', function () { ver(); scrollTo(0, 0); });
  // O formulário responde às teclas A, B, C...; na página de links elas não podem mexer nele
  addEventListener('keydown', function (e) { if (!noForm() && e.key.length === 1) e.stopPropagation(); }, true);
})();
