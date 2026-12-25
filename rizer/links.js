(function () {
  var calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // Frases que se digitam no botão principal (igual à bio do Raí)
  document.querySelectorAll('[data-digita]').forEach(function (el) {
    var L = el.dataset.digita.split('|'), i = 0; if (calmo) return;
    (function passo() {
      if (document.hidden) return setTimeout(passo, 1500);
      var t = L[i++ % L.length], c = 0;
      (function d() { el.textContent = t.slice(0, ++c); c < t.length ? setTimeout(d, 34) : setTimeout(passo, 2300); })();
    })();
  });
  // Cada bloco se monta quando chega na tela (sem suporte ou com menos movimento, já aparece pronto)
  var ver = [].slice.call(document.querySelectorAll('.rl-ver'));
  if (calmo || !window.IntersectionObserver) ver.forEach(function (e) { e.classList.add('viu'); });
  else { var io = new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('viu'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' }); ver.forEach(function (e) { io.observe(e); }); }
  if (calmo) return;
  // O kit da marca troca de cor sozinho, depois de montado e só quando está na tela
  var cena = document.querySelector('.cena'), kits = [].slice.call(document.querySelectorAll('.kit img')), n = 0, vendo = true;
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { vendo = e[0].isIntersecting; }).observe(cena);
  setInterval(function () {
    if (!vendo || document.hidden || document.documentElement.classList.contains('is-intro')) return;
    var de = kits[n]; n = (n + 1) % kits.length; var para = kits[n];
    kits.forEach(function (k) { k.classList.remove('sai', 'on'); });
    de.classList.add('sai'); para.classList.add('on');
  }, 3200);
  // Com mouse, as peças acompanham de leve
  if (matchMedia('(pointer:fine)').matches) cena.addEventListener('pointermove', function (e) {
    var r = cena.getBoundingClientRect();
    cena.style.setProperty('--x', ((e.clientX - r.left) / r.width - .5).toFixed(3));
    cena.style.setProperty('--y', ((e.clientY - r.top) / r.height - .5).toFixed(3));
  }, { passive: true });
})();
