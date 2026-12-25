/* O flutuante "Falar com a Rizer" e a seta de voltar ao topo nunca ficam em cima de um botão.
   Somem quando vão encostar em um e voltam logo depois. Nos planos, o flutuante fica escondido o trecho todo. */
(function () {
  var F = ['.fx-pill', '.fx-dock'], VOLTA = 220, FOLGA = 16, t = [0, 0], marcado = false, ultimo = 0;
  var ALVO = 'main button, main input, main textarea, main select, main summary, main .sv-bt, main [class*="btn"], main .plan-cta, footer .btn, footer button';
  function visto(e) { return !e.checkVisibility || e.checkVisibility({ opacityProperty: true, visibilityProperty: true }); }
  function mede() {
    marcado = false; ultimo = Date.now();
    var H = innerHeight, B = [];
    document.querySelectorAll(ALVO).forEach(function (e) {
      var r = e.getBoundingClientRect();
      if (r.width && r.bottom > H - 160 && r.top < H && visto(e)) B.push(r);
    });
    var P = [].some.call(document.querySelectorAll('.planos, section[id$="-planos"]'), function (s) { var r = s.getBoundingClientRect(); return r.top < H && r.bottom > 0; });
    F.forEach(function (q, i) {
      var e = document.querySelector(q); if (!e) return;
      var r = e.getBoundingClientRect(), cobre = (i === 0 && P) || B.some(function (b) {
        return b.left < r.right + FOLGA && b.right > r.left - FOLGA && b.top < r.bottom + FOLGA && b.bottom > r.top - FOLGA;
      });
      if (cobre) { clearTimeout(t[i]); t[i] = 0; e.classList.add('fx-sai'); }
      else if (!t[i] && e.classList.contains('fx-sai')) t[i] = setTimeout(function () { t[i] = 0; e.classList.remove('fx-sai'); }, VOLTA);
    });
  }
  function pede() { if (marcado) return; marcado = true; setTimeout(function () { requestAnimationFrame(mede); }, Math.max(0, 80 - (Date.now() - ultimo))); }
  addEventListener('scroll', pede, { passive: true }); addEventListener('resize', pede);
  addEventListener('load', pede); setInterval(function () { if (!document.hidden) pede(); }, 350); // cenas que mudam sozinhas, sem rolagem
})();
