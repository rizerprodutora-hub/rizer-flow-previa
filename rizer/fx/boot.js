/* Roda antes do script.js: avisa que a camada de fluidez (fx.js) vai assumir alguns movimentos
   (a linha do Método passa a encher com a rolagem). Se o fx.js não chegar, o Método aparece completo. */
window.RIZER_FX = true;
document.documentElement.classList.add('fx');
setTimeout(function () {
  if (window.RIZER_FX_READY) return;
  document.documentElement.classList.remove('fx');
  document.querySelectorAll('.method-flow').forEach(function (f) {
    f.classList.add('progressing', 'method-done');
    f.querySelectorAll('.method-step').forEach(function (s) { s.classList.add('is-active'); });
  });
}, 4000);
