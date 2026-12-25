// Black Friday (rizeroficial.com/black): contagem regressiva até o fim do dia da Black.
// O prazo vem do HTML (data-ate). Sem JS, a frase "Ofertas até 27/11" continua na tela.
(() => {
  const box = document.querySelector('[data-countdown]');
  if (!box) return;
  const fim = new Date(box.dataset.ate).getTime();
  if (Number.isNaN(fim)) return;
  const campos = {};
  box.querySelectorAll('[data-k]').forEach((el) => { campos[el.dataset.k] = el; });
  const msg = box.querySelector('[data-countdown-msg]');
  const dois = (n) => String(n).padStart(2, '0');
  const tique = () => {
    const falta = fim - Date.now();
    if (falta <= 0) {
      box.classList.add('acabou');
      if (msg) msg.textContent = box.dataset.fimTexto || 'As ofertas da Black acabaram.';
      return false;
    }
    const s = Math.floor(falta / 1000);
    const v = { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
    Object.entries(v).forEach(([k, n]) => { if (campos[k]) campos[k].textContent = k === 'd' ? String(n) : dois(n); });
    return true;
  };
  box.classList.add('vivo');
  if (tique()) {
    const id = setInterval(() => { if (!tique()) clearInterval(id); }, 1000);
  }
})();
