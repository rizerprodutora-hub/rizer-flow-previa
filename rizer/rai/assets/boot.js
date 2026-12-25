/* Roda antes de a página pintar: marca o HTML como "com JS" para as animações de entrada
   começarem escondidas. Se o script principal não chegar em 2,5 s, tudo aparece sozinho. */
document.documentElement.classList.add('js');
setTimeout(function () {
  if (!document.documentElement.classList.contains('reveal-ok')) document.documentElement.classList.remove('js');
}, 2500);
