/* ---------- WhatsApp: real deep-link wiring -----------
   Every button styled as WhatsApp should actually open WhatsApp with a message that
   identifies where the visitor came from. */
const RIZER_WHATSAPP_NUMBER = '5571999016925';

const WA_MESSAGES = {
  Home: 'Olá, vim pelo site da Rizer e gostaria de conversar.',
  Sites: 'Olá, vim pelo site da Rizer e quero saber mais sobre Sites.',
  'Identidade Visual': 'Olá, vim pelo site da Rizer e quero saber mais sobre Identidade Visual.',
  'Campanhas UGC': 'Olá, vim pelo site da Rizer e quero saber mais sobre Campanhas UGC.',
  'Para Creators': 'Olá, vim pelo site da Rizer e quero saber mais sobre a estrutura pra Creators.',
  Supermercados: 'Olá, vim pelo site da Rizer e quero saber mais sobre o Social Media para Supermercados.',
  Farmácias: 'Olá, vim pelo site da Rizer e quero saber mais sobre as soluções para Farmácias.',
  Clínicas: 'Olá, vim pelo site da Rizer e quero saber mais sobre as soluções para Clínicas.',
  Óticas: 'Olá, vim pelo site da Rizer e quero saber mais sobre as soluções para Óticas.',
  Restaurantes: 'Olá, vim pelo site da Rizer e quero saber mais sobre as soluções para Restaurantes.',
  'Estética': 'Olá, conheci as soluções da Rizer para estética e gostaria de entender qual plano faz mais sentido para o meu negócio.',
  'Academias': 'Olá, conheci as soluções da Rizer para academias e gostaria de entender qual plano faz mais sentido para o meu negócio.',
  'Imobiliárias': 'Olá, conheci as soluções da Rizer para imobiliárias e gostaria de entender qual plano faz mais sentido para o meu negócio.',
  'Moda': 'Olá, conheci as soluções da Rizer para moda e gostaria de entender qual plano faz mais sentido para a minha marca.',
  'Automotivo': 'Olá, conheci as soluções da Rizer para o setor automotivo e gostaria de entender qual plano faz mais sentido para o meu negócio.',
  'Pet Shops': 'Olá, conheci as soluções da Rizer para pet shops e gostaria de entender qual plano faz mais sentido para o meu negócio.',
  'Odontologia': 'Olá, conheci as soluções da Rizer para odontologia e gostaria de entender qual plano faz mais sentido para a minha clínica.',
  'Salões e Barbearias': 'Olá, conheci as soluções da Rizer para salões e barbearias e gostaria de entender qual plano faz mais sentido para o meu negócio.',
  'Móveis e Decoração': 'Olá, conheci as soluções da Rizer para móveis e decoração e gostaria de entender qual plano faz mais sentido para o meu negócio.',
  'Construção e Materiais': 'Olá, conheci as soluções da Rizer para construção e materiais e gostaria de entender qual plano faz mais sentido para o meu negócio.',
  'Media Kit Jú Blogger': 'Olá! Vi o media kit da Jú Blogger no site da Rizer e tenho interesse em uma parceria.',
  'Media Kit Malu Alves': 'Olá! Vi o media kit da Malu Alves no site da Rizer e tenho interesse em uma parceria.',
};

function openWhatsApp(contextOrMessage) {
  if (!RIZER_WHATSAPP_NUMBER) return false;
  const message = WA_MESSAGES[contextOrMessage] || contextOrMessage || 'Olá, vim pelo site da Rizer.';
  window.open(`https://wa.me/${RIZER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  return true;
}

document.addEventListener('DOMContentLoaded', () => {
  /* Checado uma vez, reaproveitado por qualquer trecho abaixo que precise
     saber se a página atual é a versão em inglês (/rizer-flow-previa/rizer/en/...). */
  const isEnPage = document.documentElement.lang.toLowerCase().startsWith('en');

  /* ---------- Home wayfinding: cards link straight out now, just remember the pick ---------- */
  document.querySelectorAll('.wayfinding-grid [data-wayfind]').forEach(card => {
    card.addEventListener('click', () => {
      try { localStorage.setItem('rizer-visitor-type', card.dataset.wayfind); } catch (err) {}
    });
  });
  const wayfindSkip = document.getElementById('wayfinding-skip');
  if (wayfindSkip) {
    wayfindSkip.addEventListener('click', () => {
      try { localStorage.setItem('rizer-visitor-type', 'exploring'); } catch (err) {}
      const next = document.getElementById('eco-map');
      if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---------- [data-wa-context] buttons: handled in offers.js now (opens the
     WhatsApp/E-mail choice modal instead of jumping straight to WhatsApp) ---------- */


  /* ---------- Theme toggle (dark/light, persisted) ---------- */
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('rizer-theme', 'dark');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('rizer-theme', 'light');
      }
    });
  }

  /* ---------- "Ver mais" bio toggle (mobile-only, media-kit pages) ---------- */
  const mkAboutToggle = document.getElementById('mk-about-toggle');
  const mkAboutBody = document.getElementById('mk-about-body');
  if (mkAboutToggle && mkAboutBody) {
    mkAboutToggle.addEventListener('click', () => {
      const expanded = mkAboutBody.classList.toggle('expanded');
      mkAboutToggle.textContent = isEnPage ? (expanded ? 'See less' : 'See more') : (expanded ? 'Ver menos' : 'Ver mais');
      mkAboutToggle.setAttribute('aria-expanded', String(expanded));
    });
  }

  /* ---------- Media Kit brand carousel ("Marcas que já passaram por aqui") ----------
     One real scrollable track instead of a pure CSS-transform marquee, so
     auto-scroll, hover/touch pause, arrow buttons and native swipe all drive
     the same scrollLeft instead of fighting each other. Logos are duplicated
     once in the HTML (build.js) for a seamless loop: once scrollLeft passes
     half of scrollWidth, it jumps back by that same half silently. */
  document.querySelectorAll('.mk-brands-carousel').forEach((carousel) => {
    const track = carousel.querySelector('.mk-brands-marquee-track');
    const prev = carousel.querySelector('.mk-brands-prev');
    const next = carousel.querySelector('.mk-brands-next');
    const progressFill = carousel.parentElement.querySelector('.mk-brands-progress-fill');
    if (!track) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let paused = false;
    let resumeTimer = null;
    // scrollLeft gets rounded to an integer by the browser on read-back, so
    // accumulating a sub-pixel step (0.4) directly on it never adds up —
    // it keeps rounding back to the same value every frame. Track the true
    // (fractional) position ourselves instead, and only write the rounded
    // pixel value to the DOM each frame.
    let pos = track.scrollLeft;

    function updateProgress() {
      if (!progressFill) return;
      const half = track.scrollWidth / 2;
      const pct = half > 0 ? (track.scrollLeft % half) / half : 0;
      progressFill.style.width = `${Math.max(4, pct * 100)}%`;
    }

    function tick() {
      if (!paused) {
        const half = track.scrollWidth / 2;
        pos += 0.4;
        if (pos >= half) pos -= half;
        track.scrollLeft = pos;
      } else {
        // Manual scroll (arrows/touch) moves track.scrollLeft directly —
        // stay in sync so resuming continues from there, not from a stale pos.
        pos = track.scrollLeft;
      }
      updateProgress();
      requestAnimationFrame(tick);
    }

    function pauseThenResume(delay) {
      paused = true;
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => { paused = false; resumeTimer = null; }, delay);
    }

    carousel.addEventListener('mouseenter', () => { paused = true; });
    carousel.addEventListener('mouseleave', () => { if (!resumeTimer) paused = false; });
    track.addEventListener('touchstart', () => { paused = true; }, { passive: true });
    track.addEventListener('touchend', () => pauseThenResume(1800), { passive: true });
    track.addEventListener('scroll', updateProgress, { passive: true });

    if (prev) prev.addEventListener('click', () => {
      track.scrollBy({ left: -320, behavior: 'smooth' });
      pauseThenResume(2200);
    });
    if (next) next.addEventListener('click', () => {
      track.scrollBy({ left: 320, behavior: 'smooth' });
      pauseThenResume(2200);
    });

    updateProgress();
    if (!prefersReduced) requestAnimationFrame(tick);
  });

  /* ---------- Typewriter (type/delete alternating words) ---------- */
  document.querySelectorAll('[data-words]').forEach(el => {
    const words = el.dataset.words.split(',').map(w => w.trim()).filter(Boolean);
    if (!words.length) return;
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const current = words[wordIndex];
      if (!deleting) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1400);
          return;
        }
        setTimeout(tick, 80);
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(tick, 300);
          return;
        }
        setTimeout(tick, 40);
      }
    }
    tick();
  });

  /* ---------- Hero cursor spotlight ---------- */
  const spotlightZones = document.querySelectorAll('.spotlight-zone');
  spotlightZones.forEach(zone => {
    zone.addEventListener('mousemove', (e) => {
      const rect = zone.getBoundingClientRect();
      zone.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
      zone.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    });
  });

  /* ---------- Magnetic dot grids (dots pull toward the cursor) ---------- */
  document.querySelectorAll('.magnetic-dots').forEach(dotsCanvas => {
    const dotsHost = dotsCanvas.closest('.spotlight-zone') || dotsCanvas.parentElement;
    const ctx = dotsCanvas.getContext('2d');
    const SPACING = 30;
    const PULL_RADIUS = 90;
    const PULL_STRENGTH = 10;
    let dots = [];
    let mouse = { x: -9999, y: -9999 };

    function resizeDots() {
      const rect = dotsHost.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      dotsCanvas.width = rect.width * dpr;
      dotsCanvas.height = rect.height * dpr;
      dotsCanvas.style.width = rect.width + 'px';
      dotsCanvas.style.height = rect.height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = SPACING / 2; y < rect.height; y += SPACING) {
        for (let x = SPACING / 2; x < rect.width; x += SPACING) {
          dots.push({ ox: x, oy: y });
        }
      }
    }

    function drawDots() {
      const rect = dotsHost.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      ctx.fillStyle = isLight ? 'rgba(0,0,0,.22)' : 'rgba(255,255,255,.28)';
      dots.forEach(d => {
        const dx = d.ox - mouse.x, dy = d.oy - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        let x = d.ox, y = d.oy, r = 1.3;
        if (dist < PULL_RADIUS) {
          const force = 1 - dist / PULL_RADIUS;
          const angle = Math.atan2(dy, dx);
          x = d.ox + Math.cos(angle) * force * PULL_STRENGTH;
          y = d.oy + Math.sin(angle) * force * PULL_STRENGTH;
          r = 1.3 + force * 1.6;
        }
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(drawDots);
    }

    dotsHost.addEventListener('mousemove', (e) => {
      const rect = dotsHost.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    dotsHost.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

    window.addEventListener('resize', resizeDots);
    resizeDots();
    requestAnimationFrame(drawDots);
  });

  /* ---------- Magnetic buttons (nudge toward the cursor on hover) ---------- */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.15;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
      btn.style.transform = `translate(${x}px, ${y}px) scale(1.03)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  /* ---------- Guided conversation (WhatsApp-style branching chat) ---------- */
  const CHAT_TREE = {
    start: {
      messages: [
        'Acelere com a Rizer.',
        'Estratégia, conteúdo e influência para marcas e creators que querem crescer.',
        'Qual dessas te descreve melhor?',
      ],
      options: [
        { label: 'Minha empresa', next: 'brand_menu' },
        { label: 'Minha marca pessoal', next: 'personal_brand_result' },
        { label: 'Meu negócio como creator', next: 'creator_menu' },
        { label: 'Tenho uma demanda específica', next: 'brand_menu' },
        { label: 'Não sei do que preciso', next: 'discover_menu' },
      ],
    },
    personal_brand_result: {
      messages: ['Marca pessoal é sobre autoridade, posicionamento e presença: construir a percepção certa para quem acompanha seu trabalho ou pensa em te contratar.'],
      options: [
        { label: 'Conhecer a Assessoria Rizer', href: 'assessoria.html' },
        { label: 'Quero falar com a Rizer', wa: 'Olá! Passei pela Conversa Guiada da Rizer e quero entender como estruturar minha marca pessoal.', href: 'index.html#contact' },
      ],
    },
    brand_menu: {
      messages: ['Qual desafio você quer resolver agora?'],
      options: [
        { label: 'Quero criar ou transformar a imagem da minha marca', next: 'brand_identity_q' },
        { label: 'Quero criar conteúdo que represente minha marca', next: 'brand_content_q' },
        { label: 'Quero usar creators para divulgar minha marca', next: 'brand_creators_q' },
        { label: 'Quero melhorar minha estratégia de marketing', next: 'brand_marketing_q' },
        { label: 'Quero um site', href: 'sites.html' },
        { label: 'Quero soluções pro meu tipo de negócio', next: 'segment_category_q' },
        { label: 'Não sei exatamente do que preciso', next: 'brand_unsure' },
      ],
    },
    brand_identity_q: {
      messages: ['Sua marca já existe visualmente ou está começando agora?'],
      options: [
        { label: 'Estou começando minha marca', next: 'brand_identity_result' },
        { label: 'Já tenho uma identidade, mas ela precisa melhorar', next: 'brand_identity_result' },
        { label: 'Minha marca mudou e preciso reposicioná-la', next: 'brand_identity_result' },
      ],
    },
    brand_identity_result: {
      messages: ['Perfeito. Isso passa por construir (ou evoluir) a identidade da sua marca: símbolo, paleta, tipografia e um sistema visual aplicado em tudo o que você usa no dia a dia.'],
      options: [
        { label: 'Conheça nossa solução de Branding e Identidade', href: 'identidade-visual.html' },
        { label: 'Quero falar com a Rizer', wa: 'Olá! Passei pela Conversa Guiada da Rizer e gostaria de entender melhor como vocês podem ajudar com minha identidade visual.', href: 'index.html#contact' },
      ],
    },
    brand_content_q: {
      messages: ['Que tipo de conteúdo você procura?'],
      options: [
        { label: 'Conteúdo para redes sociais', next: 'brand_content_result' },
        { label: 'Vídeos com creators', next: 'brand_content_result' },
        { label: 'Campanha completa de conteúdo', next: 'brand_content_result' },
        { label: 'Ainda não sei o formato ideal', next: 'brand_content_result' },
      ],
    },
    brand_content_result: {
      messages: ['Show. É o que fazemos nas nossas Campanhas UGC: roteiro, casting de creators e produção de vídeos prontos para performar no tráfego pago.'],
      options: [
        { label: 'Conheça nossas soluções de Conteúdo', href: 'campanhas-ugc.html' },
        { label: 'Quero falar com a Rizer', wa: 'Olá! Passei pela Conversa Guiada da Rizer e gostaria de entender melhor as soluções de conteúdo para minha marca.', href: 'index.html#contact' },
      ],
    },
    brand_creators_q: {
      messages: ['Você já sabe com quem quer trabalhar?'],
      options: [
        { label: 'Já tenho creators em mente', next: 'brand_creators_result' },
        { label: 'Quero que a Rizer encontre os perfis certos', next: 'brand_creators_result' },
        { label: 'Ainda estou planejando a campanha', next: 'brand_creators_result' },
      ],
    },
    brand_creators_result: {
      messages: ['Entendido. Esse é o papel da Rizer Creators Network: selecionamos, negociamos e conectamos sua marca aos creators certos para a campanha.'],
      options: [
        { label: 'Conheça a Rizer Creators Network', href: 'index.html#creators' },
        { label: 'Quero montar uma campanha', wa: 'Olá! Passei pela Conversa Guiada da Rizer e gostaria de entender melhor como usar creators para divulgar minha marca.', href: 'index.html#contact' },
      ],
    },
    brand_marketing_q: {
      messages: ['Onde você sente que sua marca mais precisa avançar?'],
      options: [
        { label: 'Posicionamento e estratégia', next: 'brand_marketing_result' },
        { label: 'Redes sociais e conteúdo', next: 'brand_marketing_result' },
        { label: 'Divulgação e campanhas', next: 'brand_marketing_result' },
        { label: 'Quero estruturar tudo', next: 'brand_marketing_result' },
      ],
    },
    brand_marketing_result: {
      messages: ['Faz sentido. Isso é planejamento, posicionamento, conteúdo, mídia e campanhas trabalhando juntos, não soltos, para sua marca crescer de verdade. A Marketing & Social Media da Rizer mostra como essas frentes se conectam na prática.'],
      options: [
        { label: 'Conhecer Marketing & Social Media', href: 'assessoria.html' },
        { label: 'Falar com a Rizer', wa: 'Olá! Passei pela Conversa Guiada da Rizer e gostaria de entender melhor como estruturar meu marketing.', href: 'index.html#contact' },
      ],
    },
    brand_unsure: {
      messages: [
        'Tudo bem. A Rizer trabalha na construção de marcas, conteúdo, marketing e influência.',
        'Você pode conhecer as formas de trabalhar e entender onde sua empresa se encaixa.',
      ],
      options: [
        { label: 'Conhecer Marketing & Social Media', href: 'assessoria.html' },
      ],
    },
    creator_menu: {
      messages: ['O que você quer conquistar como creator?'],
      options: [
        { label: 'Quero entender o que travar no meu perfil', next: 'creator_raiox' },
        { label: 'Quero uma apresentação pronta pra mandar pra marcas', next: 'creator_media_kit' },
        { label: 'Quero fechar mais trabalhos com marcas', next: 'creator_deals' },
        { label: 'Quero acompanhamento contínuo, não só um projeto', next: 'creator_business' },
        { label: 'Quero fazer parte da rede de creators da Rizer', next: 'creator_network' },
        { label: 'Quero participar das campanhas da Rizer', next: 'creator_casting' },
        { label: 'Quero entender como profissionalizar minha carreira', next: 'creator_pro' },
      ],
    },
    creator_raiox: {
      messages: ['Isso é o Raio-X do Perfil: a gente analisa posicionamento, bio, formatos e consistência, e te devolve as prioridades do que melhorar primeiro.'],
      options: [
        { label: 'Conheça o Raio-X do Perfil', href: '/rizer-flow-previa/rizer/rizertv/midia-kit#produto-raiox' },
        { label: 'Quero falar com a Rizer', wa: 'Olá! Passei pela Conversa Guiada da Rizer e quero entender o que travar no meu perfil.', href: 'index.html#contact' },
      ],
    },
    creator_media_kit: {
      messages: ['Isso é o Mídia Kit Online: sua apresentação comercial em formato de site, com link próprio, pronta pra mandar em qualquer conversa.'],
      options: [
        { label: 'Conheça o Mídia Kit Online', href: '/rizer-flow-previa/rizer/rizertv/midia-kit#produto-midia-kit' },
        { label: 'Quero falar com a Rizer', wa: 'Olá! Passei pela Conversa Guiada da Rizer e quero uma apresentação pronta pra mandar pra marcas.', href: 'index.html#contact' },
      ],
    },
    creator_deals: {
      messages: ['Isso passa por posicionamento comercial, media kit, prospecção e conexão direta com marcas que buscam creators como você.'],
      options: [
        { label: 'Conheça o Creator Comercial', href: '/rizer-flow-previa/rizer/rizertv/assessoria#produto-comercial' },
        { label: 'Quero falar com a Rizer', wa: 'Olá! Passei pela Conversa Guiada da Rizer e quero entender melhor como fechar mais trabalhos com marcas.', href: 'index.html#contact' },
      ],
    },
    creator_business: {
      messages: ['Isso envolve estratégia, posicionamento, conteúdo e monetização, transformando seu perfil em um negócio de verdade.'],
      options: [
        { label: 'Conheça a Assessoria Creator', href: '/rizer-flow-previa/rizer/rizertv/assessoria#assessoria-creator' },
        { label: 'Quero falar com a Rizer', wa: 'Olá! Passei pela Conversa Guiada da Rizer e quero entender melhor como transformar meu perfil em um negócio.', href: 'index.html#contact' },
      ],
    },
    creator_network: {
      messages: ['Essa é a Rizer Creators Network: uma rede curada de creators parceiros da Rizer. Não é um grupo aberto, a entrada é por candidatura e análise.'],
      options: [
        { label: 'Conheça a Rizer Creators Network', href: '/rizer-flow-previa/rizer/rizertv/campanhas' },
        { label: 'Quero falar com a Rizer', wa: 'Olá! Passei pela Conversa Guiada da Rizer e quero saber mais sobre a Rizer Creators Network.', href: 'index.html#contact' },
      ],
    },
    creator_casting: {
      messages: ['Isso é o nosso casting: te conectamos diretamente com marcas parceiras da Rizer.'],
      options: [
        { label: 'Conheça o Casting Rizer', href: '/rizer-flow-previa/rizer/rizertv/campanhas' },
        { label: 'Quero falar com a Rizer', wa: 'Olá! Passei pela Conversa Guiada da Rizer e quero saber mais sobre o casting de creators parceiros.', href: 'index.html#contact' },
      ],
    },
    creator_pro: {
      messages: ['A Rizer tem um conjunto completo de soluções para creators: da estratégia à monetização.'],
      options: [
        { label: 'Conheça as soluções Para Creators', href: '/rizer-flow-previa/rizer/rizertv/' },
        { label: 'Quero falar com a Rizer', wa: 'Olá! Passei pela Conversa Guiada da Rizer e quero entender melhor como profissionalizar minha carreira como creator.', href: 'index.html#contact' },
      ],
    },
    discover_menu: {
      messages: [
        'A Rizer acelera negócios através de três frentes:',
        'Marcas: estratégia, branding, marketing e conteúdo.',
        'Creators: posicionamento, desenvolvimento e oportunidades comerciais.',
        'Influência: creators, UGC e campanhas para conectar marcas às pessoas certas.',
        'A Rizer também tem soluções específicas para diferentes segmentos de negócio, do varejo à saúde.',
        'Por onde você quer começar?',
      ],
      options: [
        { label: 'Quero soluções para minha empresa', next: 'brand_menu' },
        { label: 'Quero crescer como creator', next: 'creator_menu' },
        { label: 'Quero trabalhar com creators', next: 'brand_creators_q' },
        { label: 'Ver todos os segmentos', href: 'segmentos.html' },
        { label: 'Quero conhecer a Rizer', href: 'index.html' },
      ],
    },
    segment_category_q: {
      messages: ['Qual categoria mais se aproxima do seu negócio?'],
      options: [
        { label: 'Varejo', next: 'segment_pick_varejo' },
        { label: 'Saúde e bem-estar', next: 'segment_pick_saude' },
        { label: 'Alimentação', href: 'restaurantes.html' },
        { label: 'Outro / Não encontrei meu segmento', href: 'segmentos.html' },
      ],
    },
    segment_pick_varejo: {
      messages: ['Qual é o seu segmento?'],
      options: [
        { label: 'Supermercados', href: 'supermercados.html' },
        { label: 'Farmácias', href: 'farmacias.html' },
        { label: 'Pet Shops', href: 'pet-shops.html' },
      ],
    },
    segment_pick_saude: {
      messages: ['Qual é o seu segmento?'],
      options: [
        { label: 'Clínicas', href: 'clinicas.html' },
        { label: 'Odontologia', href: 'odontologia.html' },
        { label: 'Estética', href: 'estetica.html' },
        { label: 'Academias', href: 'academias.html' },
        { label: 'Salões e Barbearias', href: 'saloes-barbearias.html' },
      ],
    },
  };

  /* CHAT_TREE_EN: mesma arvore do CHAT_TREE, traduzida. Links pra paginas
     sem versao em ingles (segmentos) apontam pra raiz ("/arquivo.html"),
     mesmo padrao do enSafeHref() do build.js. */
  const CHAT_TREE_EN = {
    start: {
      messages: [
        'Accelerate with Rizer.',
        'Strategy, content and influence for brands and creators who want to grow.',
        'Which of these describes you best?',
      ],
      options: [
        { label: 'My company', next: 'brand_menu' },
        { label: 'My personal brand', next: 'personal_brand_result' },
        { label: 'My business as a creator', next: 'creator_menu' },
        { label: 'I have a specific need', next: 'brand_menu' },
        { label: 'Not sure what I need', next: 'discover_menu' },
      ],
    },
    personal_brand_result: {
      messages: ["A personal brand is about authority, positioning and presence: building the right perception for whoever follows your work or is considering hiring you."],
      options: [
        { label: 'Learn about Rizer Advisory', href: 'assessoria.html' },
        { label: 'I want to talk to Rizer', wa: "Hi! I went through Rizer's Guided Chat and want to understand how to build my personal brand.", href: 'index.html#contact' },
      ],
    },
    brand_menu: {
      messages: ['Which challenge do you want to solve right now?'],
      options: [
        { label: "I want to create or transform my brand's image", next: 'brand_identity_q' },
        { label: 'I want content that represents my brand', next: 'brand_content_q' },
        { label: 'I want to use creators to promote my brand', next: 'brand_creators_q' },
        { label: 'I want to improve my marketing strategy', next: 'brand_marketing_q' },
        { label: 'I want a website', href: 'sites.html' },
        { label: 'I want solutions for my type of business', next: 'segment_category_q' },
        { label: "Not exactly sure what I need", next: 'brand_unsure' },
      ],
    },
    brand_identity_q: {
      messages: ['Does your brand already exist visually, or are you just starting out?'],
      options: [
        { label: "I'm just starting my brand", next: 'brand_identity_result' },
        { label: 'I already have an identity, but it needs work', next: 'brand_identity_result' },
        { label: 'My brand has changed and I need to reposition it', next: 'brand_identity_result' },
      ],
    },
    brand_identity_result: {
      messages: ["Perfect. That means building (or evolving) your brand's identity: symbol, palette, typography and a visual system applied everywhere you use it day to day."],
      options: [
        { label: 'See our Branding & Identity solution', href: 'identidade-visual.html' },
        { label: 'I want to talk to Rizer', wa: "Hi! I went through Rizer's Guided Chat and would like to understand better how you can help with my brand identity.", href: 'index.html#contact' },
      ],
    },
    brand_content_q: {
      messages: ['What type of content are you looking for?'],
      options: [
        { label: 'Content for social media', next: 'brand_content_result' },
        { label: 'Videos with creators', next: 'brand_content_result' },
        { label: 'A full content campaign', next: 'brand_content_result' },
        { label: 'Not sure of the ideal format yet', next: 'brand_content_result' },
      ],
    },
    brand_content_result: {
      messages: ["Great. That's what we do in our UGC Campaigns: script, creator casting and video production ready to perform on paid traffic."],
      options: [
        { label: 'See our Content solutions', href: 'campanhas-ugc.html' },
        { label: 'I want to talk to Rizer', wa: "Hi! I went through Rizer's Guided Chat and would like to understand better the content solutions for my brand.", href: 'index.html#contact' },
      ],
    },
    brand_creators_q: {
      messages: ['Do you already know who you want to work with?'],
      options: [
        { label: 'I already have creators in mind', next: 'brand_creators_result' },
        { label: 'I want Rizer to find the right profiles', next: 'brand_creators_result' },
        { label: "I'm still planning the campaign", next: 'brand_creators_result' },
      ],
    },
    brand_creators_result: {
      messages: ["Got it. That's the role of Rizer Creators Network: we select, negotiate and connect your brand with the right creators for the campaign."],
      options: [
        { label: 'See Rizer Creators Network', href: 'index.html#creators' },
        { label: 'I want to build a campaign', wa: "Hi! I went through Rizer's Guided Chat and would like to understand better how to use creators to promote my brand.", href: 'index.html#contact' },
      ],
    },
    brand_marketing_q: {
      messages: ['Where do you feel your brand most needs to move forward?'],
      options: [
        { label: 'Positioning and strategy', next: 'brand_marketing_result' },
        { label: 'Social media and content', next: 'brand_marketing_result' },
        { label: 'Promotion and campaigns', next: 'brand_marketing_result' },
        { label: 'I want to structure everything', next: 'brand_marketing_result' },
      ],
    },
    brand_marketing_result: {
      messages: ["Makes sense. That's planning, positioning, content, media and campaigns working together, not separately, for your brand to really grow. Rizer's Marketing & Social Media shows how these fronts connect in practice."],
      options: [
        { label: 'See Marketing & Social Media', href: 'assessoria.html' },
        { label: 'Talk to Rizer', wa: "Hi! I went through Rizer's Guided Chat and would like to understand better how to structure my marketing.", href: 'index.html#contact' },
      ],
    },
    brand_unsure: {
      messages: [
        'No problem. Rizer works on brand building, content, marketing and influence.',
        'You can explore the ways we work and see where your business fits in.',
      ],
      options: [
        { label: 'See Marketing & Social Media', href: 'assessoria.html' },
      ],
    },
    creator_menu: {
      messages: ['What do you want to achieve as a creator?'],
      options: [
        { label: 'I want to understand what to fix in my profile', next: 'creator_raiox' },
        { label: 'I want a ready-made presentation to send to brands', next: 'creator_media_kit' },
        { label: 'I want to close more deals with brands', next: 'creator_deals' },
        { label: 'I want ongoing support, not just a project', next: 'creator_business' },
        { label: "I want to join Rizer's creator network", next: 'creator_network' },
        { label: "I want to be part of Rizer's campaigns", next: 'creator_casting' },
        { label: 'I want to understand how to professionalize my career', next: 'creator_pro' },
      ],
    },
    creator_raiox: {
      messages: ["That's the Profile X-Ray: we analyze positioning, bio, formats and consistency, and give you back the priorities for what to improve first."],
      options: [
        { label: 'See the Profile X-Ray', href: 'para-creators-midia-kit.html#produto-raiox' },
        { label: 'I want to talk to Rizer', wa: "Hi! I went through Rizer's Guided Chat and want to understand what to fix in my profile.", href: 'index.html#contact' },
      ],
    },
    creator_media_kit: {
      messages: ["That's the Media Kit Online: your commercial presentation as a website, with your own link, ready to send in any conversation."],
      options: [
        { label: 'See the Media Kit Online', href: 'para-creators-midia-kit.html#produto-midia-kit' },
        { label: 'I want to talk to Rizer', wa: "Hi! I went through Rizer's Guided Chat and want a ready-made presentation to send to brands.", href: 'index.html#contact' },
      ],
    },
    creator_deals: {
      messages: ['That involves commercial positioning, a media kit, outreach and direct connections with brands looking for creators like you.'],
      options: [
        { label: 'See Commercial Creator', href: 'para-creators-assessoria.html#produto-comercial' },
        { label: 'I want to talk to Rizer', wa: "Hi! I went through Rizer's Guided Chat and want to understand better how to close more deals with brands.", href: 'index.html#contact' },
      ],
    },
    creator_business: {
      messages: ['That involves strategy, positioning, content and monetization, turning your profile into a real business.'],
      options: [
        { label: 'See Creator Advisory', href: 'para-creators-assessoria.html#assessoria-creator' },
        { label: 'I want to talk to Rizer', wa: "Hi! I went through Rizer's Guided Chat and want to understand better how to turn my profile into a business.", href: 'index.html#contact' },
      ],
    },
    creator_network: {
      messages: ["That's the Rizer Creators Network: a curated network of Rizer's partner creators. It's not an open group, entry is by application and review."],
      options: [
        { label: 'See the Rizer Creators Network', href: 'creators-network.html' },
        { label: 'I want to talk to Rizer', wa: "Hi! I went through Rizer's Guided Chat and want to know more about the Rizer Creators Network.", href: 'index.html#contact' },
      ],
    },
    creator_casting: {
      messages: ["That's our casting: we connect you directly with Rizer's partner brands."],
      options: [
        { label: 'See Rizer Casting', href: 'index.html#creators' },
        { label: 'I want to talk to Rizer', wa: "Hi! I went through Rizer's Guided Chat and want to know more about the partner creator casting.", href: 'index.html#contact' },
      ],
    },
    creator_pro: {
      messages: ['Rizer has a full set of solutions for creators: from strategy to monetization.'],
      options: [
        { label: 'See the For Creators solutions', href: 'para-creators.html' },
        { label: 'I want to talk to Rizer', wa: "Hi! I went through Rizer's Guided Chat and want to understand better how to professionalize my career as a creator.", href: 'index.html#contact' },
      ],
    },
    discover_menu: {
      messages: [
        'Rizer accelerates businesses through three fronts:',
        'Brands: strategy, branding, marketing and content.',
        'Creators: positioning, development and commercial opportunities.',
        'Influence: creators, UGC and campaigns to connect brands with the right people.',
        'Rizer also has specific solutions for different business segments, from retail to healthcare.',
        'Where would you like to start?',
      ],
      options: [
        { label: 'I want solutions for my company', next: 'brand_menu' },
        { label: 'I want to grow as a creator', next: 'creator_menu' },
        { label: 'I want to work with creators', next: 'brand_creators_q' },
        { label: 'See all segments', href: '/rizer-flow-previa/rizer/segmentos.html' },
        { label: 'I want to learn about Rizer', href: 'index.html' },
      ],
    },
    segment_category_q: {
      messages: ['Which category is closest to your business?'],
      options: [
        { label: 'Retail', next: 'segment_pick_varejo' },
        { label: 'Health & wellness', next: 'segment_pick_saude' },
        { label: 'Food', href: '/rizer-flow-previa/rizer/restaurantes.html' },
        { label: "Other / Didn't find my segment", href: '/rizer-flow-previa/rizer/segmentos.html' },
      ],
    },
    segment_pick_varejo: {
      messages: ["What's your segment?"],
      options: [
        { label: 'Supermarkets', href: '/rizer-flow-previa/rizer/supermercados.html' },
        { label: 'Pharmacies', href: '/rizer-flow-previa/rizer/farmacias.html' },
        { label: 'Pet Shops', href: '/rizer-flow-previa/rizer/pet-shops.html' },
      ],
    },
    segment_pick_saude: {
      messages: ["What's your segment?"],
      options: [
        { label: 'Clinics', href: '/rizer-flow-previa/rizer/clinicas.html' },
        { label: 'Dentistry', href: '/rizer-flow-previa/rizer/odontologia.html' },
        { label: 'Aesthetics', href: '/rizer-flow-previa/rizer/estetica.html' },
        { label: 'Gyms', href: '/rizer-flow-previa/rizer/academias.html' },
        { label: 'Salons & Barbershops', href: '/rizer-flow-previa/rizer/saloes-barbearias.html' },
      ],
    },
  };

  const chatLog = document.getElementById('chat-log');
  if (chatLog) {
    const optionsWrap = document.getElementById('chat-options');
    const optionsLabel = document.getElementById('chat-options-label');
    const restartBtn = document.getElementById('chat-restart');
    const fakeForm = document.getElementById('chat-fake-form');
    const fakeInput = document.getElementById('chat-fake-input');
    const isEnChat = isEnPage;
    const activeChatTree = isEnChat ? CHAT_TREE_EN : CHAT_TREE;
    /* Compartilhado entre o handler de opção (zera ao clicar) e o handler de
       texto livre (incrementa e redireciona na 3ª tentativa) — ver abaixo. */
    let freeTextAttempts = 0;

    function addBubble(text, who) {
      const bubble = document.createElement('div');
      bubble.className = `chat-bubble chat-bubble-${who}`;
      bubble.textContent = text;
      chatLog.appendChild(bubble);
      chatLog.scrollTop = chatLog.scrollHeight;
      requestAnimationFrame(() => bubble.classList.add('in'));
    }

    function showTyping() {
      const t = document.createElement('div');
      t.className = 'chat-typing';
      t.innerHTML = '<span></span><span></span><span></span>';
      chatLog.appendChild(t);
      chatLog.scrollTop = chatLog.scrollHeight;
      return t;
    }

    async function playNode(nodeId) {
      const node = activeChatTree[nodeId];
      if (!node) return;
      optionsWrap.innerHTML = '';
      optionsLabel.hidden = true;
      for (const msg of node.messages) {
        const typing = showTyping();
        await new Promise(r => setTimeout(r, 550));
        typing.remove();
        addBubble(msg, 'bot');
        await new Promise(r => setTimeout(r, 250));
      }
      optionsLabel.hidden = false;
      node.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'chat-option';
        btn.innerHTML = `<span>${opt.label}</span><span class="chat-option-chevron">›</span>`;
        btn.addEventListener('click', () => {
          freeTextAttempts = 0;
          addBubble(opt.label, 'user');
          optionsWrap.innerHTML = '';
          optionsLabel.hidden = true;
          if (opt.wa) {
            // Mesmo mecanismo global de WhatsApp do resto do site (openWhatsApp).
            // Sem número configurado ainda, cai no href de contato como alternativa.
            setTimeout(() => {
              if (!openWhatsApp(opt.wa) && opt.href) window.location.href = opt.href;
            }, 500);
          } else if (opt.href) {
            setTimeout(() => { window.location.href = opt.href; }, 500);
          } else {
            setTimeout(() => playNode(opt.next), 500);
          }
        });
        optionsWrap.appendChild(btn);
      });
      requestAnimationFrame(() => { chatLog.scrollTop = chatLog.scrollHeight; });
    }

    restartBtn.addEventListener('click', () => {
      chatLog.innerHTML = '';
      playNode('start');
    });

    if (fakeForm) {
      /* Isto não é um chat livre, é um quiz guiado por botões — texto digitado
         nunca é interpretado. Na 1ª e 2ª tentativa, reforça isso e lembra a
         pessoa que as opções estão logo abaixo; na 3ª, assume que ela não
         quer seguir esse fluxo e manda de volta pro início do site, em vez
         de deixar a conversa travada num loop sem saída. */
      fakeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = fakeInput.value.trim();
        if (!text) return;
        addBubble(text, 'user');
        fakeInput.value = '';
        freeTextAttempts += 1;
        setTimeout(async () => {
          const typing = showTyping();
          await new Promise(r => setTimeout(r, 550));
          typing.remove();
          if (freeTextAttempts >= 3) {
            addBubble(isEnChat ? "No worries, this chat only works through the options. I'll take you back to the site." : 'Sem problemas, essa conversa funciona só por opções mesmo. Vou te levar de volta para o site.', 'bot');
            setTimeout(() => { window.location.href = 'index.html'; }, 1400);
            return;
          }
          const message = isEnChat
            ? (freeTextAttempts === 1
              ? "This chat works like a quiz: I only understand clicks on the options below, not typed text. Pick one to continue."
              : "Just to make sure: tap one of the options below. If you'd rather not go this route, I'll take you back to the site.")
            : (freeTextAttempts === 1
              ? 'Essa conversa funciona como um quiz: eu só entendo cliques nas opções abaixo, não texto digitado. Escolhe uma delas pra continuar.'
              : 'Só pra garantir: toca em uma das opções logo abaixo. Se preferir não seguir por aqui, te levo de volta pro site.');
          addBubble(message, 'bot');
        }, 300);
      });
    }

    const startScreen = document.getElementById('chat-start-screen');
    const startBtn = document.getElementById('chat-start-btn');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        startScreen.hidden = true;
        chatLog.hidden = false;
        playNode('start');
      });
    } else {
      playNode('start');
    }
  }

  /* ---------- Sticky header ---------- */
  const header = document.getElementById('site-header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const navBackdrop = document.getElementById('nav-backdrop');
  const setMenuOpen = (isOpen) => {
    mainNav.classList.toggle('open', isOpen);
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('nav-open', isOpen);
    if (!isOpen) mainNav.querySelectorAll('details.nav-dropdown[open]').forEach(d => d.removeAttribute('open'));
  };
  menuToggle.addEventListener('click', () => setMenuOpen(!mainNav.classList.contains('open')));
  if (navBackdrop) navBackdrop.addEventListener('click', () => setMenuOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mainNav.classList.contains('open')) setMenuOpen(false);
  });
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  /* ---------- Nav dropdown ("Para Marcas") — close when clicking outside it ---------- */
  document.addEventListener('click', (e) => {
    mainNav.querySelectorAll('details.nav-dropdown[open]').forEach(d => {
      if (!d.contains(e.target)) d.removeAttribute('open');
    });
  });

  /* ---------- Active nav link (current page) ---------- */
  const navLinks = Array.from(mainNav.querySelectorAll('a'));
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Método Rizer: one-time progression ---------- */
  const methodFlow = document.getElementById('method-flow');
  /* Com a camada de fluidez (fx/fx.js) o Método enche conforme a rolagem; a progressão por tempo só roda sem ela. */
  if (methodFlow && !window.RIZER_FX) {
    const methodSteps = Array.from(methodFlow.querySelectorAll('.method-step'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const STEP_DELAY = 420;
    const playMethodProgression = () => {
      if (prefersReducedMotion) {
        methodFlow.classList.add('progressing', 'method-done');
        methodSteps.forEach(step => step.classList.add('is-active'));
        return;
      }
      methodFlow.classList.add('progressing');
      methodSteps.forEach((step, i) => {
        setTimeout(() => step.classList.add('is-active'), i * STEP_DELAY);
      });
      setTimeout(() => methodFlow.classList.add('method-done'), methodSteps.length * STEP_DELAY);
    };
    const methodObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          playMethodProgression();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    methodObserver.observe(methodFlow);
  }

  /* ---------- Proof stats count-up ---------- */
  const proofNumbers = document.querySelectorAll('.proof-number[data-count]');
  if (proofNumbers.length) {
    const countObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count);
        const prefix = el.dataset.prefix || '';
        const duration = 1600;
        const start = performance.now();
        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = prefix + Math.floor(eased * target).toLocaleString('pt-BR');
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.4 });
    proofNumbers.forEach(el => countObserver.observe(el));
  }

  /* ---------- Media Kit header stats count-up ---------- */
  const mkStatNumbers = document.querySelectorAll('.mk-stat strong[data-count-value]');
  if (mkStatNumbers.length) {
    const mkStatObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.countValue);
        const decimals = Number(el.dataset.countDecimals || 0);
        const suffix = el.dataset.countSuffix || '';
        const isEn = el.dataset.countLocale === 'en';
        const duration = 1400;
        const start = performance.now();
        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = (eased * target).toFixed(decimals);
          el.textContent = (isEn ? value : value.replace('.', ',')) + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.4 });
    mkStatNumbers.forEach(el => mkStatObserver.observe(el));
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-question');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ---------- Contact form mode toggle (empresa / creator) ---------- */
  const toggleWrap = document.getElementById('contact-toggle');
  const labelCompany = document.getElementById('label-company');
  const inputCompany = document.getElementById('f-company');
  const rowInvestment = document.getElementById('row-investment');
  if (toggleWrap) {
    toggleWrap.querySelectorAll('.toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        toggleWrap.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.dataset.mode;
        if (mode === 'creator') {
          labelCompany.textContent = isEnPage ? 'Your main @:' : 'Seu @ principal:';
          inputCompany.placeholder = isEnPage ? 'E.g.: @yourusername' : 'Ex: @seuusuario';
          if (rowInvestment) rowInvestment.style.display = 'none';
        } else {
          labelCompany.textContent = isEnPage ? 'Which brand do you represent?' : 'Qual marca você representa?';
          inputCompany.placeholder = isEnPage ? 'Enter the brand name' : 'Escreva o nome da marca';
          if (rowInvestment) rowInvestment.style.display = '';
        }
      });
    });
  }

  /* ---------- Ecosystem web (click a node: branch its sub-items with animated connector lines) ---------- */
  const ecoData = {
    creators: { title: 'Creators', desc: 'Casting de creators que já constrói autoridade e conexão real com o público das marcas parceiras.', when: 'Quando a marca precisa de alcance e prova social que só existem numa audiência já formada.', href: 'index.html#creators', cta: 'Monte seu time de creators →', color: 'linear-gradient(90deg,#0b63e5,#4c9aff,#0b63e5)', children: ['Casting por Nicho', 'Media Kit', 'Parcerias de Marca'], connects: ['ugc', 'social'] },
    identidade: { title: 'Identidade Visual', desc: 'Sistema visual e presença digital que sustentam a autoridade da marca em cada ponto de contato.', when: 'Quando a marca ainda não tem uma cara consistente entre Instagram, site e materiais.', href: 'identidade-visual.html', cta: 'Faça sua Identidade Visual conosco →', color: 'linear-gradient(90deg,#1677ff,#33c1ff,#1677ff)', children: ['Logotipo', 'Paleta de Cores', 'Tipografia', 'Manual da Marca'], connects: ['sites', 'social'] },
    ugc: { title: 'Campanhas UGC', desc: 'Colocamos nossa rede de creators pra rodar sua campanha: a gente casta o talento certo, dirige o roteiro e entrega o criativo pronto pra usar, na mídia paga quando fizer sentido.', when: 'Quando o anúncio precisa parecer conteúdo real, não propaganda.', href: 'campanhas-ugc.html', cta: 'Monte sua campanha de UGC →', color: 'linear-gradient(90deg,#0b63e5,#7ec8ff,#0b63e5)', children: ['Casting de Creator', 'Roteiro e Direção', 'Cases de Marca'], connects: ['creators', 'estrategia'] },
    estrategia: { title: 'Estratégia', desc: 'Diagnóstico, posicionamento e método que conectam cada parte do ecossistema à mesma meta.', when: 'Quando falta clareza sobre por onde começar, ou as ações não conversam entre si.', href: 'index.html#contact', cta: 'Comece pelo diagnóstico →', color: 'linear-gradient(90deg,#6b7280,#9aa0a8,#6b7280)', children: ['Diagnóstico', 'Posicionamento', 'Plano de Mídia'], connects: ['identidade', 'social', 'sites'] },
    social: { title: 'Social Media', desc: 'Presença de marca construída todos os dias, com consistência entre linha editorial e campanha.', when: 'Quando o perfil precisa de ritmo e consistência, não só posts isolados.', href: 'index.html#contact', cta: 'Estruture seu Social Media →', color: 'linear-gradient(90deg,#1677ff,#4c9aff,#1677ff)', children: ['Linha Editorial', 'Produção de Posts', 'Tráfego Pago'], connects: ['creators', 'identidade', 'estrategia'] },
    sites: { title: 'Sites', desc: 'Experiências digitais que apresentam a marca e sustentam suas campanhas de aquisição.', when: 'Quando a marca precisa de um endereço próprio que não depende do algoritmo de rede social.', href: 'sites.html', cta: 'Crie seu site com a Rizer →', color: 'linear-gradient(90deg,#0b63e5,#33c1ff,#0b63e5)', children: ['Landing Pages', 'Site Institucional', 'Loja Online'], connects: ['identidade', 'estrategia'] },
  };
  /* Mesmas chaves/href/color/connects de ecoData, só title/desc/when/cta/
     children traduzidos — usada quando isEnPage é true. */
  const ecoDataEn = {
    creators: { title: 'Creators', desc: "Creator casting that already builds authority and real connection with partner brands' audiences.", when: "When the brand needs reach and social proof that only exist in an audience that's already been built.", href: 'index.html#creators', cta: 'Build your creator team →', color: 'linear-gradient(90deg,#0b63e5,#4c9aff,#0b63e5)', children: ['Casting by Niche', 'Media Kit', 'Brand Partnerships'], connects: ['ugc', 'social'] },
    identidade: { title: 'Brand Identity', desc: "Visual system and digital presence that support the brand's authority at every touchpoint.", when: "When the brand doesn't yet have a consistent look across Instagram, website and materials.", href: 'identidade-visual.html', cta: 'Build your Brand Identity with us →', color: 'linear-gradient(90deg,#1677ff,#33c1ff,#1677ff)', children: ['Logo', 'Color Palette', 'Typography', 'Brand Guide'], connects: ['sites', 'social'] },
    ugc: { title: 'UGC Campaigns', desc: 'We put our creator network to work on your campaign: we cast the right talent, direct the script and deliver the creative ready to use, in paid media when it makes sense.', when: 'When the ad needs to feel like real content, not an advertisement.', href: 'campanhas-ugc.html', cta: 'Build your UGC campaign →', color: 'linear-gradient(90deg,#0b63e5,#7ec8ff,#0b63e5)', children: ['Creator Casting', 'Script & Direction', 'Brand Cases'], connects: ['creators', 'estrategia'] },
    estrategia: { title: 'Strategy', desc: 'Diagnosis, positioning and method that connect every part of the ecosystem to the same goal.', when: "When there's no clarity on where to start, or the actions don't talk to each other.", href: 'index.html#contact', cta: 'Start with the diagnosis →', color: 'linear-gradient(90deg,#6b7280,#9aa0a8,#6b7280)', children: ['Diagnosis', 'Positioning', 'Media Plan'], connects: ['identidade', 'social', 'sites'] },
    social: { title: 'Social Media', desc: 'Brand presence built every day, with consistency between editorial line and campaign.', when: 'When the profile needs rhythm and consistency, not just isolated posts.', href: 'index.html#contact', cta: 'Structure your Social Media →', color: 'linear-gradient(90deg,#1677ff,#4c9aff,#1677ff)', children: ['Editorial Line', 'Post Production', 'Paid Traffic'], connects: ['creators', 'identidade', 'estrategia'] },
    sites: { title: 'Websites', desc: 'Digital experiences that present the brand and support its acquisition campaigns.', when: "When the brand needs its own address that doesn't depend on a social network's algorithm.", href: 'sites.html', cta: 'Build your website with Rizer →', color: 'linear-gradient(90deg,#0b63e5,#33c1ff,#0b63e5)', children: ['Landing Pages', 'Institutional Website', 'Online Store'], connects: ['identidade', 'estrategia'] },
  };
  const activeEcoData = isEnPage ? ecoDataEn : ecoData;
  const ecoWeb = document.getElementById('eco-web');
  if (ecoWeb) {
    const ecoHub = ecoWeb.querySelector('.eco-hub');
    const ecoNodes = Array.from(ecoWeb.querySelectorAll('.eco-node'));
    const linesLayer = document.getElementById('eco-web-lines');
    const panelTitle = document.getElementById('eco-panel-title');
    const panelDesc = document.getElementById('eco-panel-desc');
    const panelWhen = document.getElementById('eco-panel-when');
    const panelConnects = document.getElementById('eco-panel-connects');
    const panelLink = document.getElementById('eco-panel-link');
    const panelNav = document.getElementById('eco-panel-nav');
    const panelPrev = document.getElementById('eco-panel-prev');
    const panelNext = document.getElementById('eco-panel-next');
    const isNarrow = window.innerWidth < 640;
    const CHILD_RADIUS = isNarrow ? 38 : 43; // % from center — leaves margin so wrapped labels never leave the box
    const CHILD_SPREAD = isNarrow ? 25 : 30; // degrees between siblings, wide enough to stop labels overlapping
    const CHILD_RADIUS_STAGGER = isNarrow ? 7 : 6; // alternate near/far radius so fanned labels don't stack
    const ACTIVE_RADIUS = isNarrow ? 15 : 20; // pull the clicked node in toward the hub so its children have room to fan out
    const HUB_SHIFT = isNarrow ? 6 : 8; // nudge the hub toward the opposite side, opening up even more room
    // Remember each node's original resting spot so it can move back out when deactivated.
    const originalNodePos = new Map(ecoNodes.map(n => [n, { left: n.style.left, top: n.style.top }]));

    // Connectors are an SVG layer, not divs: each path's endpoints are recomputed
    // every animation frame from the real, live boundingClientRect of its two
    // nodes, clipped to where the connecting ray actually crosses each node's own
    // edge (an ellipse approximation of its rounded-pill/circle shape) instead of
    // its center. That's what makes a line start/end exactly at the card edge,
    // follow the node when it moves, and stay correct at any container aspect
    // ratio or breakpoint — there is nothing here tuned to one resolution.
    const SVG_NS = 'http://www.w3.org/2000/svg';
    let liveLines = [];

    // A solid color, not a gradient: SVG's default gradient (objectBoundingBox
    // units) silently fails to paint on a perfectly vertical or horizontal path,
    // because that path's bounding box has zero width or height — exactly the
    // case for the nodes sitting straight up/down/left/right from the hub. Since
    // the stroke is only 1.4px, a two-stop gradient was never visible as a
    // gradient anyway, so a solid color keeps the same look and removes the bug
    // instead of working around it.
    function strokeColorFor(colorCss) {
      const hex = (colorCss || '').match(/#[0-9a-fA-F]{3,8}/);
      return hex ? hex[0] : '#4c9aff';
    }

    function nodeBox(el, containerRect) {
      const r = el.getBoundingClientRect();
      return {
        cx: r.left + r.width / 2 - containerRect.left,
        cy: r.top + r.height / 2 - containerRect.top,
        halfW: r.width / 2,
        halfH: r.height / 2,
      };
    }

    // Point where the ray from a box's center toward (dx,dy) crosses that box's
    // own boundary, treating it as an ellipse — a close match for both the round
    // hub and the pill-shaped nodes, without special-casing either. `retract`
    // pulls the point a couple px further in so it's always safely covered by
    // the node's own opaque background, never a stray tail poking past it.
    function ellipseEdge(box, dx, dy, retract) {
      if (!dx && !dy) return { x: box.cx, y: box.cy };
      const rw = Math.max(1, box.halfW - retract);
      const rh = Math.max(1, box.halfH - retract);
      const denom = Math.sqrt((dx * dx) / (rw * rw) + (dy * dy) / (rh * rh));
      const t = denom > 0 ? 1 / denom : 0;
      return { x: box.cx + dx * t, y: box.cy + dy * t };
    }

    function tickLines() {
      const containerRect = ecoWeb.getBoundingClientRect();
      liveLines.forEach(({ path, from, to }) => {
        const a = nodeBox(from, containerRect);
        const b = nodeBox(to, containerRect);
        const dx = b.cx - a.cx;
        const dy = b.cy - a.cy;
        const p1 = ellipseEdge(a, dx, dy, 2);
        const p2 = ellipseEdge(b, -dx, -dy, 2);
        path.setAttribute('d', `M${p1.x.toFixed(1)} ${p1.y.toFixed(1)} L${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`);
      });
      requestAnimationFrame(tickLines);
    }
    requestAnimationFrame(tickLines);

    function addLine(from, to, color) {
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('class', 'eco-web-line');
      path.setAttribute('stroke', strokeColorFor(color));
      linesLayer.appendChild(path);
      liveLines.push({ path, from, to });
      requestAnimationFrame(() => { path.style.opacity = '1'; });
    }

    function clearChildren() {
      ecoWeb.querySelectorAll('.eco-web-child').forEach(el => el.remove());
      linesLayer.querySelectorAll('path.eco-web-line').forEach(p => p.remove());
      liveLines = [];
    }

    function restoreNodePositions() {
      ecoNodes.forEach(n => {
        const pos = originalNodePos.get(n);
        n.style.left = pos.left;
        n.style.top = pos.top;
      });
      ecoHub.style.left = '50%';
      ecoHub.style.top = '50%';
    }

    function resetPanel() {
      ecoNodes.forEach(n => { n.classList.remove('active'); n.classList.remove('dimmed'); });
      restoreNodePositions();
      clearChildren();
      panelTitle.textContent = isEnPage ? 'Select a node' : 'Selecione um nó';
      panelDesc.textContent = isEnPage ? 'Click any part of the ecosystem to see how it connects to the others.' : 'Clique em qualquer parte do ecossistema ao lado para ver como ela se conecta às outras.';
      if (panelWhen) panelWhen.style.display = 'none';
      if (panelConnects) panelConnects.style.display = 'none';
      panelLink.style.display = 'none';
      panelNav.style.display = 'none';
    }

    function activateNode(node) {
      ecoNodes.forEach(n => n.classList.remove('active'));
      restoreNodePositions();
      clearChildren();

      const data = activeEcoData[node.dataset.eco];
      if (!data) return;
      node.classList.add('active');
      ecoNodes.forEach(n => { n.classList.toggle('dimmed', n !== node); });

      // Pull the active node in toward the hub, and nudge the hub the opposite way,
      // so its fanned-out children get even more room to breathe.
      const activeAngle = Number(node.dataset.angle);
      const activeRad = activeAngle * Math.PI / 180;
      node.style.left = (50 + ACTIVE_RADIUS * Math.cos(activeRad)).toFixed(2) + '%';
      node.style.top = (50 + ACTIVE_RADIUS * Math.sin(activeRad)).toFixed(2) + '%';
      const oppositeRad = (activeAngle + 180) * Math.PI / 180;
      ecoHub.style.left = (50 + HUB_SHIFT * Math.cos(oppositeRad)).toFixed(2) + '%';
      ecoHub.style.top = (50 + HUB_SHIFT * Math.sin(oppositeRad)).toFixed(2) + '%';

      // On mobile the ring is tight, so also rotate the nearby resting nodes a bit
      // further away from the active one (same radius, just a wider angle), clearing
      // room for its fan-out instead of letting it collide with a neighbor.
      if (isNarrow) {
        const NEIGHBOR_NUDGE_MAX = 16;
        const NEIGHBOR_NUDGE_RANGE = 130;
        ecoNodes.forEach(n => {
          if (n === node) return;
          const nAngle = Number(n.dataset.angle);
          const diff = ((nAngle - activeAngle + 540) % 360) - 180;
          const dist = Math.abs(diff);
          if (dist > 0.01 && dist < NEIGHBOR_NUDGE_RANGE) {
            const strength = 1 - dist / NEIGHBOR_NUDGE_RANGE;
            const newAngle = nAngle + (diff > 0 ? 1 : -1) * NEIGHBOR_NUDGE_MAX * strength;
            const orig = originalNodePos.get(n);
            const r = Math.hypot(parseFloat(orig.left) - 50, parseFloat(orig.top) - 50);
            const nRad = newAngle * Math.PI / 180;
            n.style.left = (50 + r * Math.cos(nRad)).toFixed(2) + '%';
            n.style.top = (50 + r * Math.sin(nRad)).toFixed(2) + '%';
          }
        });
      }

      panelTitle.textContent = data.title;
      panelDesc.textContent = data.desc;
      if (panelWhen) {
        panelWhen.textContent = data.when || '';
        panelWhen.style.display = data.when ? 'block' : 'none';
      }
      if (panelConnects) {
        const related = (data.connects || []).map(id => activeEcoData[id]).filter(Boolean);
        panelConnects.innerHTML = related.length
          ? `<span class="eco-panel-connects-label">${isEnPage ? 'Connects with' : 'Se conecta com'}</span>` + related.map(r => `<button type="button" class="eco-connect-chip" data-eco-jump="${Object.keys(activeEcoData).find(k => activeEcoData[k] === r)}">${r.title}</button>`).join('')
          : '';
        panelConnects.style.display = related.length ? 'flex' : 'none';
      }
      panelLink.href = data.href;
      panelLink.textContent = data.cta;
      panelLink.style.display = 'inline-block';
      panelNav.style.display = 'flex';

      const angle = Number(node.dataset.angle);
      const count = data.children.length;
      // For an odd number of children, offset the whole fan by half a step so no
      // child ever lands on the parent's own ray (which would overlap the parent node).
      const fanBias = count % 2 === 1 ? 0.5 : 0;

      addLine(ecoHub, node, data.color);

      const childEls = [];
      data.children.forEach((label, i) => {
        const childAngle = angle + (i - (count - 1) / 2 + fanBias) * CHILD_SPREAD;
        const rad = childAngle * Math.PI / 180;
        const radius = CHILD_RADIUS + (i % 2) * CHILD_RADIUS_STAGGER;
        const cx = 50 + radius * Math.cos(rad);
        const cy = 50 + radius * Math.sin(rad);

        const child = document.createElement('span');
        child.className = 'eco-web-child';
        child.textContent = label;
        child.style.left = cx + '%';
        child.style.top = cy + '%';
        child.style.animationDelay = `${i * 0.5}s`;
        ecoWeb.appendChild(child);
        addLine(node, child, data.color);
        childEls.push(child);
      });

      // The trig fan above is a starting guess; it can't know each label's real
      // rendered size or which resting node happens to sit nearby for this
      // particular angle. This pass nudges any child that still collides with
      // the active node, a dimmed neighbor, or another child apart from it —
      // so spacing holds for every node's own mix of angle/child count instead
      // of a constant hand-tuned for one case at a time.
      resolveChildOverlaps(childEls, [node, ...ecoNodes.filter(n => n !== node && n.classList.contains('dimmed'))]);

      childEls.forEach(child => requestAnimationFrame(() => { child.classList.add('in'); }));
    }

    function resolveChildOverlaps(movable, obstacles) {
      const GAP = 6; // minimum breathing room to enforce, not just zero-touching
      const containerRect = ecoWeb.getBoundingClientRect();
      // Deliberately NOT getBoundingClientRect() for sizing: a just-created child
      // is still at its pre-reveal transform:scale(.6) (see .eco-web-child /
      // .eco-web-child.in), so its painted box is ~40% smaller than the size it
      // settles into a moment later — solving overlaps against that shrunken
      // box let the real, final box quietly poke back out. offsetWidth/Height
      // ignore transform entirely and give the true resting size; center comes
      // from the element's own left/top % (how it's actually positioned via
      // transform:translate(-50%,-50%)), not the transformed paint rect.
      function localRect(el) {
        const cx = (parseFloat(el.style.left) / 100) * containerRect.width;
        const cy = (parseFloat(el.style.top) / 100) * containerRect.height;
        const w = el.offsetWidth, h = el.offsetHeight;
        return { left: cx - w / 2, top: cy - h / 2, right: cx + w / 2, bottom: cy + h / 2 };
      }
      function overlapOf(a, b) {
        return { ox: Math.min(a.right, b.right) - Math.max(a.left, b.left), oy: Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) };
      }
      function nudge(el, dxPx, dyPx) {
        if (dxPx) el.style.left = (parseFloat(el.style.left) + (dxPx / containerRect.width) * 100).toFixed(2) + '%';
        if (dyPx) el.style.top = (parseFloat(el.style.top) + (dyPx / containerRect.height) * 100).toFixed(2) + '%';
      }
      const EDGE_MARGIN = 4;
      function clampToEdges(child) {
        const r = localRect(child);
        let dx = 0, dy = 0;
        if (r.left < EDGE_MARGIN) dx = EDGE_MARGIN - r.left;
        else if (r.right > containerRect.width - EDGE_MARGIN) dx = (containerRect.width - EDGE_MARGIN) - r.right;
        if (r.top < EDGE_MARGIN) dy = EDGE_MARGIN - r.top;
        else if (r.bottom > containerRect.height - EDGE_MARGIN) dy = (containerRect.height - EDGE_MARGIN) - r.bottom;
        if (dx || dy) nudge(child, dx, dy);
        return !!(dx || dy);
      }
      for (let iter = 0; iter < 12; iter++) {
        let moved = false;
        movable.forEach(child => {
          obstacles.forEach(ob => {
            const a = localRect(child), b = localRect(ob);
            const { ox, oy } = overlapOf(a, b);
            if (ox + GAP > 0 && oy + GAP > 0) {
              moved = true;
              const acx = (a.left + a.right) / 2, acy = (a.top + a.bottom) / 2;
              const ocx = (b.left + b.right) / 2, ocy = (b.top + b.bottom) / 2;
              if (ox < oy) nudge(child, (acx >= ocx ? 1 : -1) * (ox + GAP), 0);
              else nudge(child, 0, (acy >= ocy ? 1 : -1) * (oy + GAP));
            }
          });
        });
        for (let i = 0; i < movable.length; i++) {
          for (let j = i + 1; j < movable.length; j++) {
            const a = localRect(movable[i]), b = localRect(movable[j]);
            const { ox, oy } = overlapOf(a, b);
            if (ox + GAP > 0 && oy + GAP > 0) {
              moved = true;
              const acx = (a.left + a.right) / 2, acy = (a.top + a.bottom) / 2;
              const bcx = (b.left + b.right) / 2, bcy = (b.top + b.bottom) / 2;
              if (ox < oy) {
                const dir = acx <= bcx ? -1 : 1;
                nudge(movable[i], dir * (ox + GAP) / 2, 0);
                nudge(movable[j], -dir * (ox + GAP) / 2, 0);
              } else {
                const dir = acy <= bcy ? -1 : 1;
                nudge(movable[i], 0, dir * (oy + GAP) / 2);
                nudge(movable[j], 0, -dir * (oy + GAP) / 2);
              }
            }
          }
        }
        // Keep every child inside the container in the same pass, not as a
        // separate afterthought — clamping only after the fact could shove a
        // child straight back into an overlap this loop just fixed.
        movable.forEach(child => { if (clampToEdges(child)) moved = true; });
        if (!moved) break;
      }
      // However many iterations it took to settle the overlaps, staying inside
      // the container is the one non-negotiable constraint — guarantee it here
      // even if the loop above ran out of iterations before fully converging.
      movable.forEach(clampToEdges);
    }

    ecoNodes.forEach(node => {
      node.addEventListener('click', () => {
        if (node.classList.contains('active')) return;
        activateNode(node);
      });
      // Hover preview: highlight the nodes this one connects to, without triggering
      // the full click activation (fan-out children, panel swap).
      node.addEventListener('mouseenter', () => {
        if (node.classList.contains('active')) return;
        const data = activeEcoData[node.dataset.eco];
        const related = new Set(data ? data.connects || [] : []);
        ecoNodes.forEach(n => {
          if (n === node || related.has(n.dataset.eco)) n.classList.add('eco-node-hint');
        });
      });
      node.addEventListener('mouseleave', () => {
        ecoNodes.forEach(n => n.classList.remove('eco-node-hint'));
      });
    });

    if (panelConnects) {
      panelConnects.addEventListener('click', (e) => {
        const chip = e.target.closest('.eco-connect-chip');
        if (!chip) return;
        const target = ecoNodes.find(n => n.dataset.eco === chip.dataset.ecoJump);
        if (target) activateNode(target);
      });
    }

    function stepNode(dir) {
      const activeIndex = ecoNodes.findIndex(n => n.classList.contains('active'));
      const nextIndex = activeIndex === -1 ? 0 : (activeIndex + dir + ecoNodes.length) % ecoNodes.length;
      activateNode(ecoNodes[nextIndex]);
    }
    if (panelPrev) panelPrev.addEventListener('click', () => stepNode(-1));
    if (panelNext) panelNext.addEventListener('click', () => stepNode(1));

    // Never leave the panel empty — open on the most foundational node by default.
    const defaultNode = ecoNodes.find(n => n.dataset.eco === 'estrategia') || ecoNodes[0];
    if (defaultNode) activateNode(defaultNode);
  }

  /* ---------- Journey phase tabs (click a phase, update the detail panel) ---------- */
  const PHASES = [
    { title: 'Diagnóstico', desc: 'Mapeamos onde a marca trava: posicionamento fraco, audiência errada ou operação sem estrutura. Sem isso, qualquer ação seguinte é palpite.', items: ['Análise de posicionamento', 'Mapeamento de audiência', 'Identificação de gargalos'] },
    { title: 'Estratégia', desc: 'O diagnóstico vira plano: que canal, que formato, que meta, e por quê. Sem isso, produção é ação sem direção.', items: ['Definição de objetivos', 'Escolha de canais e formatos', 'Plano de conteúdo e mídia'] },
    { title: 'Estrutura', desc: 'Antes de acelerar, a operação precisa aguentar o tranco: contrato, aprovação, financeiro. Sem estrutura, crescer rápido quebra a marca.', items: ['Contratos e compliance', 'Fluxos de aprovação', 'Gestão financeira'] },
    { title: 'Implementação', desc: 'Execução das campanhas com acompanhamento de perto em cada entrega.', items: ['Produção de conteúdo', 'Coordenação de campanha', 'Controle de qualidade'] },
    { title: 'Aceleração', desc: 'Amplificação estratégica do alcance nas redes certas, para o público certo.', items: ['Distribuição de conteúdo', 'Impulsionamento pago', 'Divulgação cruzada estratégica'] },
    { title: 'Monetização', desc: 'Transformação de audiência e autoridade em receita recorrente.', items: ['Modelos de receita', 'Negociação comercial', 'Relatórios de retorno'] },
  ];
  const journeySteps = document.querySelectorAll('.journey-step');
  if (journeySteps.length) {
    const phaseTag = document.getElementById('eco-phase-tag');
    const phaseTitle = document.getElementById('eco-phase-title');
    const phaseDesc = document.getElementById('eco-phase-desc');
    const phaseList = document.getElementById('eco-phase-list');
    const footerText = document.getElementById('journey-footer-text');
    const lineFill = document.getElementById('journey-line-fill');
    const prevBtn = document.getElementById('journey-prev');
    const nextBtn = document.getElementById('journey-next');
    const panel = document.getElementById('eco-phase-panel');
    let current = 0;

    function renderPhase(index) {
      current = index;
      const phase = PHASES[index];
      journeySteps.forEach(s => {
        const isActive = Number(s.dataset.phase) === index;
        s.classList.toggle('active', isActive);
        s.classList.toggle('completed', Number(s.dataset.phase) < index);
        s.setAttribute('aria-selected', String(isActive));
      });
      lineFill.style.height = `${(index / (PHASES.length - 1)) * 100}%`;
      panel.classList.add('journey-fade');
      requestAnimationFrame(() => {
        phaseTag.textContent = `Fase ${String(index + 1).padStart(2, '0')}`;
        phaseTitle.textContent = phase.title;
        phaseDesc.textContent = phase.desc;
        phaseList.innerHTML = phase.items.map((item, i) => `<li><span class="journey-item-num">${String(i + 1).padStart(2, '0')}</span>${item}</li>`).join('');
        footerText.textContent = `Fase ${index + 1} de ${PHASES.length}`;
        requestAnimationFrame(() => { panel.classList.remove('journey-fade'); });
      });
    }

    journeySteps.forEach(step => {
      step.addEventListener('click', () => renderPhase(Number(step.dataset.phase)));
    });
    prevBtn.addEventListener('click', () => renderPhase((current - 1 + PHASES.length) % PHASES.length));
    nextBtn.addEventListener('click', () => renderPhase((current + 1) % PHASES.length));
  }

  /* ---------- Rizer Creators Network: application form, same WhatsApp handoff
     pattern as the other lead forms (see .segment-lead-form below). ---------- */
  const networkForm = document.getElementById('network-form');
  if (networkForm) {
    networkForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('net-name').value.trim();
      const city = document.getElementById('net-city').value.trim();
      const instagram = document.getElementById('net-instagram').value.trim();
      const outras = document.getElementById('net-outras').value.trim();
      const nicho = document.getElementById('net-nicho').value.trim();
      const seguidores = document.getElementById('net-seguidores').value.trim();
      const views = document.getElementById('net-views').value.trim();
      const contato = document.getElementById('net-contato').value.trim();
      const marcas = document.getElementById('net-marcas').value;
      const tipoMarca = document.getElementById('net-tipo-marca').value.trim();
      const motivo = document.getElementById('net-motivo').value.trim();
      const message = `Olá! Quero me candidatar para a Rizer Creators Network.\n` +
        `Nome: ${name || '[nome]'}\n` +
        `${city ? `Cidade/Estado: ${city}\n` : ''}` +
        `Instagram: ${instagram || '[instagram]'}\n` +
        `${outras ? `Outras plataformas: ${outras}\n` : ''}` +
        `${nicho ? `Nicho: ${nicho}\n` : ''}` +
        `${seguidores ? `Seguidores aproximados: ${seguidores}\n` : ''}` +
        `${views ? `Média de visualizações: ${views}\n` : ''}` +
        `Contato: ${contato || '[contato]'}\n` +
        `${marcas ? `${marcas}\n` : ''}` +
        `${tipoMarca ? `Tipo de marca de interesse: ${tipoMarca}\n` : ''}` +
        `${motivo ? `Por que quer entrar: ${motivo}` : ''}`;
      openWhatsApp(message);
    });
  }

  /* ---------- Form submit: real WhatsApp handoff once a number is set, placeholder until then ---------- */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('f-name').value.trim();
      const company = document.getElementById('f-company') ? document.getElementById('f-company').value.trim() : '';
      const investmentEl = document.getElementById('f-investment');
      const investment = investmentEl && investmentEl.closest('.form-row').style.display !== 'none' ? investmentEl.value : '';
      const emailEl = document.getElementById('f-email'), phoneEl = document.getElementById('f-phone');
      const email = emailEl ? emailEl.value.trim() : '', phone = phoneEl ? phoneEl.value.trim() : '';
      const activeBtn = document.querySelector('#contact-toggle .toggle-btn.active');
      const isCreator = !!activeBtn && activeBtn.dataset.mode === 'creator';
      const en = document.documentElement.lang === 'en';
      let message;
      if (en) {
        message = `Hi, my name is ${name || '[name]'}` +
          (isCreator ? `${company ? ` and my main handle is ${company}` : ''}. I'm a creator and I'd like to talk about a partnership.` : `${company ? ` and I represent the brand ${company}` : ''}.`) +
          `${!isCreator && investment ? ` Investment range today: ${investment}.` : ''}` +
          `${phone ? ` WhatsApp: ${phone}.` : ''}${email ? ` Email: ${email}.` : ''}` +
          (isCreator ? '' : ' I found you through the Rizer site and would like to talk.');
      } else {
        message = `Olá, meu nome é ${name || '[nome]'}` +
          (isCreator ? `${company ? ` e meu @ principal é ${company}` : ''}. Sou creator e quero conversar sobre parceria.` : `${company ? ` e represento a marca ${company}` : ''}.`) +
          `${!isCreator && investment ? ` Faixa de investimento hoje: ${investment}.` : ''}` +
          `${phone ? ` WhatsApp: ${phone}.` : ''}${email ? ` E-mail: ${email}.` : ''}` +
          (isCreator ? ' Vim pelo site da Rizer.' : ' Vim pelo site da Rizer e gostaria de conversar.');
      }
      openWhatsApp(message);
    });
  }

  /* ---------- Campanhas UGC lead form: same real-WhatsApp handoff — this one
     had no handler at all before, so submitting it just reloaded the page. ---------- */
  const ugcForm = document.getElementById('ugc-lead-form');
  if (ugcForm) {
    ugcForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('ugc-name').value.trim();
      const company = document.getElementById('ugc-company').value.trim();
      const revenue = document.getElementById('ugc-revenue').value;
      const segment = document.getElementById('ugc-segment').value;
      const message = `Olá, meu nome é ${name || '[nome]'} e represento a empresa ${company || '[empresa]'}` +
        `${segment ? `, do segmento ${segment}` : ''}${revenue ? ` (faturamento aprox.: ${revenue})` : ''}.` +
        ` Vim pelo site da Rizer e quero conhecer as Campanhas UGC.`;
      openWhatsApp(message);
    });
  }

  /* ---------- Card carousels (segment cards "Imagine..." + Stories showcase):
     arrows still nudge the track by one card, native drag/swipe (scroll-snap)
     still works on its own, and now the track also advances by itself so the
     row doesn't sit static — looping back to the start at the end. Autoplay
     pauses on hover/touch (someone reading a card) and on a manual arrow
     click (so it doesn't fight the visitor), and is skipped entirely for
     prefers-reduced-motion or a single-card row. Generic ids/selectors on
     purpose — every segment page (15 of them) reuses this untouched. ---------- */
  function setupCardCarousel(trackId, prevId, nextId, slideSelector, fallbackWidth, intervalMs) {
    const track = document.getElementById(trackId);
    if (!track) return;
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    const scrollByOneSlide = (dir) => {
      const slide = track.querySelector(slideSelector);
      const gap = parseFloat(getComputedStyle(track).gap) || 16;
      const amount = (slide ? slide.getBoundingClientRect().width : fallbackWidth) + gap;
      track.scrollBy({ left: dir * amount, behavior: 'smooth' });
    };
    if (prevBtn) prevBtn.addEventListener('click', () => { scrollByOneSlide(-1); resetAutoplay(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { scrollByOneSlide(1); resetAutoplay(); });

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || track.querySelectorAll(slideSelector).length < 2) return;

    let timer = null;
    const tick = () => {
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      if (atEnd) track.scrollTo({ left: 0, behavior: 'smooth' });
      else scrollByOneSlide(1);
    };
    const stop = () => { clearInterval(timer); timer = null; };
    const start = () => { if (!timer) timer = setInterval(tick, intervalMs); };
    function resetAutoplay() { stop(); start(); }

    track.addEventListener('mouseenter', stop);
    track.addEventListener('mouseleave', start);
    track.addEventListener('touchstart', stop, { passive: true });
    track.addEventListener('touchend', () => setTimeout(start, 2500), { passive: true });
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });

    start();
  }

  setupCardCarousel('segment-preview-track', 'segment-preview-prev', 'segment-preview-next', '.segment-preview-slide', 260, 4000);
  setupCardCarousel('super-formats-track', 'super-formats-prev', 'super-formats-next', '.super-format-tile', 180, 3500);

  /* ---------- Supermercados: plan CTA pre-fills the lead form's plan select ---------- */
  /* Same real-WhatsApp handoff as the other lead forms — this one previously
     just alert()'d on submit and never actually reached out to WhatsApp. */
  const superForm = document.getElementById('super-lead-form');
  if (superForm) {
    superForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('super-name').value.trim();
      const market = document.getElementById('super-market').value.trim();
      const phone = document.getElementById('super-phone').value.trim();
      const help = document.getElementById('super-help').value.trim();
      const message = `Olá, meu nome é ${name || '[nome]'} e represento o ${market || '[nome do supermercado]'}.` +
        `${help ? ` ${help}` : ' Quero entender como a Rizer pode ajudar.'}` +
        ` Meu WhatsApp: ${phone || '[telefone]'}. Vim pelo site da Rizer.`;
      openWhatsApp(message);
    });
  }

  /* ---------- Segmentos (Farmácias, Clínicas, Óticas, Restaurantes e as
     verticais seguintes): um único formulário genérico, mesmo componente
     em todas as páginas. Cada <form class="segment-lead-form"> carrega
     data-represento (concordância "a"/"o") e data-segment (rótulo pro
     WhatsApp); os campos usam data-field em vez de ids fixos por página. ---------- */
  document.querySelectorAll('.segment-lead-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (field) => (form.querySelector(`[data-field="${field}"]`)?.value || '').trim();
      const name = val('name');
      const place = val('place');
      const email = val('email');
      const phone = val('phone');
      const city = val('city');
      const help = val('help');
      const represento = form.dataset.represento || '';
      const segment = form.dataset.segment || '';
      const message = `Olá, meu nome é ${name || '[nome]'} e represento ${represento} ${place || '[nome do negócio]'}.` +
        `${city ? ` Cidade: ${city}.` : ''}` +
        `${help ? ` ${help}` : ' Quero entender como a Rizer pode ajudar.'}` +
        ` Meu WhatsApp: ${phone || '[telefone]'}. Meu email: ${email || '[email]'}. Vim pelo site da Rizer (${segment}).`;
      openWhatsApp(message);
    });
  });

});
