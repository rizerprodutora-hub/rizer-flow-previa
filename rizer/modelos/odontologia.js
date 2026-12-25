/* Escala de tons: escolher um tom muda a cor do dente em tempo real. */
(() => {
  const root = document.documentElement;
  const nome = document.querySelector('[data-tone-name]');
  const botoes = [...document.querySelectorAll('.od-swatches button')];
  const escolher = (b) => {
    botoes.forEach((x) => x.setAttribute('aria-checked', String(x === b)));
    root.style.setProperty('--tooth', b.dataset.c);
    if (nome) nome.textContent = b.dataset.n;
  };
  botoes.forEach((b) => b.addEventListener('click', () => escolher(b)));
  // setas do teclado, como num grupo de rádio
  document.querySelector('.od-swatches')?.addEventListener('keydown', (e) => {
    const i = botoes.findIndex((x) => x.getAttribute('aria-checked') === 'true');
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const b = botoes[(i + d + botoes.length) % botoes.length];
    escolher(b); b.focus();
  });
})();
