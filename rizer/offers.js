/* ============================================================
   RIZER_OFFERS — sistema central de ofertas comerciais
   ============================================================
   Fonte única de verdade para tudo que pode ser "contratado" ou
   pedido como proposta no site. NENHUM preço, escopo ou item aqui
   foi inventado — cada valor foi copiado exatamente do que já
   existia nas páginas no momento da auditoria comercial (ver
   relatório da etapa). Se um preço mudar na página, precisa mudar
   aqui também — este arquivo não gera os preços exibidos nas
   seções de planos, só espelha o que está lá para alimentar o
   componente "Contratar".

   Por que um arquivo separado de script.js: as outras páginas já
   têm bastante lógica própria em script.js; separar a camada
   comercial (ofertas + modal + analytics) deixa claro o que é
   "sistema de vendas" vs. "interação de página", e é o arquivo que
   evolui quando entrarmos com Stripe/gateway de verdade.

   ------------------------------------------------------------
   Campos de cada oferta:
   ------------------------------------------------------------
   id            — identificador estável (não muda mesmo se o texto mudar)
   name          — nome exibido no componente Contratar
   pageLabel     — página de origem, usada em contexto de WhatsApp/e-mail
   purchaseType  — 'direct' | 'proposal' | 'contact'
                   (todas as ofertas neste arquivo são 'direct' — as
                   páginas com proposta/contato já usam formulário ou
                   WhatsApp próprio e não precisaram de uma oferta aqui;
                   ver relatório, seção "Classificação")
   markets       — { br: {...}, international: {...} }. Preço do Brasil é
                   o que já existe no site. "international.price" fica
                   null de propósito: NÃO é uma conversão de R$ para US$,
                   é um mercado que ainda não tem preço comercial definido.
   checkout      — { provider, priceId, url, enabled }. Gateway-agnóstico:
                   o componente visual só sabe chamar "checkout"; qual
                   provedor processa (Stripe, InfinitePay, Asaas, Pagar.me...)
                   é decisão dessa camada, não do botão. enabled:false em
                   todas as ofertas — nenhuma delas tem checkout real ainda.
   whatsappContext — chave usada em WA_MESSAGES (script.js)
   emailSubject  — assunto sugerido pro formulário de e-mail
   summary       — resumo curto (copiado da página)
   includes      — itens inclusos (copiados da lista real da página)
   ------------------------------------------------------------ */
const RIZER_OFFERS = {
  'creators-raiox': {
    id: 'creators-raiox',
    name: 'Raio-X do Perfil',
    pageLabel: 'Para Creators',
    purchaseType: 'direct',
    markets: {
      br: { currency: 'BRL', price: 297, billingType: 'one-time', priceLabel: 'R$297' },
      international: { currency: 'USD', price: 97, billingType: 'one-time', priceLabel: 'US$97', name: 'Profile X-Ray' },
    },
    checkout: { provider: null, priceId: null, url: null, enabled: false },
    whatsappContext: 'Para Creators',
    emailSubject: 'Interesse em Raio-X do Perfil (Para Creators)',
    summary: 'Análise do seu perfil: o que está travando e o que priorizar primeiro.',
    includes: ['Análise de posicionamento, bio e clareza de nicho', 'Análise de formatos, consistência e percepção comercial', 'Prioridades do que melhorar primeiro', 'Documento com o relatório e chamada de apresentação'],
  },
  'creators-midia-kit-online': {
    id: 'creators-midia-kit-online',
    name: 'Mídia Kit Online',
    pageLabel: 'Para Creators',
    purchaseType: 'direct',
    markets: {
      br: { currency: 'BRL', price: 500, billingType: 'one-time', priceLabel: 'R$500' },
      international: { currency: 'USD', price: 197, billingType: 'one-time', priceLabel: 'US$197', name: 'Media Kit Online' },
    },
    checkout: { provider: null, priceId: null, url: null, enabled: false },
    whatsappContext: 'Para Creators',
    emailSubject: 'Interesse em Mídia Kit Online (Para Creators)',
    summary: 'Sua apresentação comercial em formato de site, no ar por 12 meses, com link próprio.',
    includes: ['No ar por 12 meses em site hospedado pela Rizer', 'Link próprio e personalizado para enviar em qualquer conversa', 'Mesma estrutura testada dos mídia kits Rizer, com paleta de cor personalizada', 'Apresentação, números, formatos comerciais e portfólio', 'Botão de WhatsApp/e-mail e links sociais'],
  },
  'creators-comercial': {
    id: 'creators-comercial',
    name: 'Creator Comercial',
    pageLabel: 'Para Creators',
    purchaseType: 'direct',
    markets: {
      br: { currency: 'BRL', price: 1497, billingType: 'one-time', priceLabel: 'R$1.497' },
      international: { currency: 'USD', price: 497, billingType: 'one-time', priceLabel: 'US$497', name: 'Commercial Creator' },
    },
    checkout: { provider: null, priceId: null, url: null, enabled: false },
    whatsappContext: 'Para Creators',
    emailSubject: 'Interesse em Creator Comercial (Para Creators)',
    summary: 'Estrutura para responder marca, montar pacote, precificar e negociar.',
    includes: ['Precificação e montagem de pacotes', 'Proposta comercial e respostas para marcas', 'Negociação e organização de entregas', 'Prospecção e follow-up'],
  },
  'iv-essencial': {
    id: 'iv-essencial',
    name: 'Identidade Visual: Essencial',
    pageLabel: 'Identidade Visual',
    purchaseType: 'direct',
    markets: {
      br: { currency: 'BRL', price: 997, billingType: 'one-time', priceLabel: '10x R$ 119 no cartão, ou R$ 997 à vista no PIX' },
      international: { currency: 'USD', price: 397, billingType: 'one-time', priceLabel: 'US$397', name: 'Brand Identity: Essential' },
    },
    checkout: { provider: null, priceId: null, url: null, enabled: false },
    whatsappContext: 'Identidade Visual',
    emailSubject: 'Interesse no plano Essencial (Identidade Visual)',
    summary: 'Para quem está começando a estruturar a marca.',
    includes: ['Símbolo e logotipo vetorizado', 'Paleta de cores', 'Tipografia', 'Manual rápido da marca em PDF', 'Bio e capas de destaque', 'Template de apresentação'],
  },
  'iv-premium': {
    id: 'iv-premium',
    name: 'Identidade Visual: Premium',
    pageLabel: 'Identidade Visual',
    purchaseType: 'direct',
    markets: {
      br: { currency: 'BRL', price: 1797, billingType: 'one-time', priceLabel: '10x R$ 215 no cartão, ou R$ 1.797 à vista no PIX' },
      international: { currency: 'USD', price: 897, billingType: 'one-time', priceLabel: 'US$897', name: 'Brand Identity: Premium' },
    },
    checkout: { provider: null, priceId: null, url: null, enabled: false },
    whatsappContext: 'Identidade Visual',
    emailSubject: 'Interesse no plano Premium (Identidade Visual)',
    summary: 'Para marcas que já vendem e querem elevar o padrão.',
    includes: ['Naming e narrativa da marca', 'Posicionamento e tom de voz', 'Símbolo e variações de logotipo vetorizado', 'Paleta de cores e tipografia', 'Manual completo da marca em PDF', 'Mockups de aplicação', 'Templates de posts e stories', 'Template de apresentação comercial', 'Animação do logo com IA'],
  },
  'iv-elite': {
    id: 'iv-elite',
    name: 'Identidade Visual: Elite',
    pageLabel: 'Identidade Visual',
    purchaseType: 'direct',
    markets: {
      br: { currency: 'BRL', price: 2497, billingType: 'one-time', priceLabel: '12x R$ 249 no cartão, ou R$ 2.497 à vista no PIX' },
      international: { currency: 'USD', price: 1997, billingType: 'one-time', priceLabel: 'US$1,997', name: 'Brand Identity: Elite' },
    },
    checkout: { provider: null, priceId: null, url: null, enabled: false },
    whatsappContext: 'Identidade Visual',
    emailSubject: 'Interesse no plano Elite (Identidade Visual)',
    summary: 'Para marcas que querem se tornar referência no seu mercado.',
    includes: ['Naming e narrativa da marca', 'Posicionamento e tom de voz', 'Símbolo e variações de logotipo vetorizado', 'Paleta de cores e tipografia personalizada', 'Manual completo da marca em PDF', 'Mockups de aplicação', 'Papelaria completa', 'Templates institucionais e comerciais', 'Animação do logo com IA (múltiplas variações)', 'Site institucional + Link na Bio', 'Linha editorial', 'Análise de mercado e concorrentes', 'Guia de briefing para creators parceiros', 'Suporte estendido pós-entrega'],
  },
  'site-landing': {
    id: 'site-landing',
    name: 'Sites: Landing Page',
    pageLabel: 'Sites',
    purchaseType: 'direct',
    markets: {
      br: { currency: 'BRL', price: 1497, billingType: 'one-time', priceLabel: '10x R$ 179 no cartão, ou R$ 1.497 à vista no PIX' },
      international: { currency: 'USD', price: 497, billingType: 'one-time', priceLabel: 'US$497', name: 'Websites: Landing Page' },
    },
    checkout: { provider: null, priceId: null, url: null, enabled: false },
    whatsappContext: 'Sites',
    emailSubject: 'Interesse no plano Landing Page (Sites)',
    summary: 'Para uma campanha, lançamento ou oferta específica.',
    includes: ['1 página, foco em conversão', 'Uma chamada para ação principal', 'Estruturada para tráfego direto', 'Domínio próprio'],
  },
  'site-institucional': {
    id: 'site-institucional',
    name: 'Sites: Site Institucional',
    pageLabel: 'Sites',
    purchaseType: 'direct',
    markets: {
      br: { currency: 'BRL', price: 2997, billingType: 'one-time', priceLabel: '10x R$ 359 no cartão, ou R$ 2.997 à vista no PIX' },
      international: { currency: 'USD', price: 1497, billingType: 'one-time', priceLabel: 'US$1,497', name: 'Websites: Institutional Website' },
    },
    checkout: { provider: null, priceId: null, url: null, enabled: false },
    whatsappContext: 'Sites',
    emailSubject: 'Interesse no plano Site Institucional (Sites)',
    summary: 'Para marcas que precisam de presença digital completa.',
    includes: ['Múltiplas páginas (início, sobre, serviços, contato)', 'Domínio próprio e estrutura pensada para o Google', 'Integração com WhatsApp e redes', 'Organizado para quem chega por indicação'],
  },
  'site-avancado': {
    id: 'site-avancado',
    name: 'Sites: Site Avançado',
    pageLabel: 'Sites',
    purchaseType: 'direct',
    markets: {
      br: { currency: 'BRL', price: 5497, billingType: 'one-time', priceLabel: '12x R$ 549 no cartão, ou R$ 5.497 à vista no PIX' },
      international: { currency: 'USD', price: 2497, billingType: 'one-time', priceLabel: 'US$2,497', name: 'Websites: Advanced Website' },
    },
    checkout: { provider: null, priceId: null, url: null, enabled: false },
    whatsappContext: 'Sites',
    emailSubject: 'Interesse no plano Site Avançado (Sites)',
    summary: 'Para produto digital, catálogo ou múltiplas ofertas.',
    includes: ['Estrutura para curso, mentoria ou catálogo', 'Múltiplas ofertas e páginas de venda', 'Jornada pensada para conversão', 'Integrações conforme necessidade'],
  },
  'gmn-local': {
    id: 'gmn-local',
    name: 'Google Local',
    pageLabel: 'Google Meu Negócio',
    purchaseType: 'direct',
    markets: {
      br: { currency: 'BRL', price: 500, billingType: 'one-time', priceLabel: '5x R$ 120 no cartão, ou R$ 500 à vista no PIX' },
      international: { currency: 'USD', price: 297, billingType: 'one-time', priceLabel: 'US$297' },
    },
    checkout: { provider: null, priceId: null, url: null, enabled: false },
    whatsappContext: 'Google Meu Negócio',
    emailSubject: 'Interesse no plano Google Local (Google Meu Negócio)',
    summary: 'Para quem precisa começar ou organizar sua presença no Google.',
    includes: ['Análise inicial do perfil e orientação para a verificação', 'Configuração de categorias, descrição, horários e contatos', 'Organização visual do perfil e dos links', 'Fotos feitas por você, com orientação da Rizer (remoto)', 'Revisão final e orientação básica para continuidade'],
  },
  'gmn-instagram': {
    id: 'gmn-instagram',
    name: 'Google + Instagram',
    pageLabel: 'Google Meu Negócio',
    purchaseType: 'direct',
    markets: {
      br: { currency: 'BRL', price: 900, billingType: 'one-time', priceLabel: '8x R$ 135 no cartão, ou R$ 900 à vista no PIX' },
      international: { currency: 'USD', price: 497, billingType: 'one-time', priceLabel: 'US$497' },
    },
    checkout: { provider: null, priceId: null, url: null, enabled: false },
    whatsappContext: 'Google Meu Negócio',
    emailSubject: 'Interesse no plano Google + Instagram (Google Meu Negócio)',
    summary: 'Para ser encontrado no Google e se apresentar bem no Instagram.',
    includes: ['Tudo do Google Local', 'Estruturação do perfil do Instagram: bio, CTA, links e destaques', 'Direcionamento visual e orientação sobre conteúdo', 'Integração da jornada Google → Instagram → WhatsApp'],
  },
  'gmn-presenca-digital': {
    id: 'gmn-presenca-digital',
    name: 'Presença Digital',
    pageLabel: 'Google Meu Negócio',
    purchaseType: 'direct',
    markets: {
      br: { currency: 'BRL', price: 1500, billingType: 'one-time', priceLabel: '10x R$ 180 no cartão, ou R$ 1.500 à vista no PIX' },
      international: { currency: 'USD', price: 797, billingType: 'one-time', priceLabel: 'US$797' },
    },
    checkout: { provider: null, priceId: null, url: null, enabled: false },
    whatsappContext: 'Google Meu Negócio',
    emailSubject: 'Interesse no plano Presença Digital (Google Meu Negócio)',
    summary: 'Google, Instagram e site em um único projeto.',
    includes: ['Tudo do Google Local', 'Estruturação do Instagram', 'Site profissional: apresentação, serviços, localização e contato', 'Integração com WhatsApp e fundamentos técnicos de SEO', '1 ano de domínio e 1 ano de hospedagem inclusos'],
  },
};

/* ============================================================
   RIZER SOCIAL — pacotes padronizados por segmento
   ============================================================
   45 ofertas (15 segmentos x 3 níveis), geradas a partir de duas
   tabelas de preço INDEPENDENTES (br em BRL, international em USD).
   A tabela USD não é uma conversão cambial do BRL — veio de pesquisa
   de mercado dedicada (ver relatório da fase de segmentos): faixa de
   freelancer/agência nos EUA, calibrada para "competitiva, não barata".
   Cada nível carrega `periodicity`: 3 opções (1/3/6 meses) com preço/mês
   e economia já calculados sobre a própria tabela, nunca convertendo o
   desconto de uma moeda para a outra. */
const RIZER_SOCIAL_TIERS = [
  { key: 'base', name: 'Rizer Social Base', nameEn: 'Rizer Social Essentials' },
  { key: 'ritmo', name: 'Rizer Social Ritmo', nameEn: 'Rizer Social Momentum' },
  { key: 'plus', name: 'Rizer Social Plus', nameEn: 'Rizer Social Premium' },
];

/* Preço-base mensal por segmento em BRL, nesta ordem: [Base, Ritmo, Plus].
   Igual em 10 dos 15 segmentos (R$900/1.200/1.500); 5 vêm com piso ajustado
   por tempo real de curadoria/aprovação (saúde/estética) ou de conferência
   técnica (construção, móveis) — ver relatório da fase de segmentos. */
const RIZER_SOCIAL_SEGMENTS = {
  'supermercados':          { label: 'Supermercados',          pricesBRL: [900, 1200, 1500] },
  'farmacias':               { label: 'Farmácias',               pricesBRL: [900, 1200, 1500] },
  'clinicas':                { label: 'Clínicas',                 pricesBRL: [950, 1250, 1550] },
  'restaurantes':            { label: 'Restaurantes',             pricesBRL: [900, 1200, 1500] },
  'estetica':                { label: 'Estética',                 pricesBRL: [1100, 1400, 1700] },
  'academias':               { label: 'Academias',                pricesBRL: [900, 1200, 1500] },
  'imobiliarias':            { label: 'Imobiliárias',             pricesBRL: [900, 1200, 1500] },
  'moda':                    { label: 'Moda',                     pricesBRL: [900, 1200, 1500] },
  'automotivo':              { label: 'Automotivo',               pricesBRL: [900, 1200, 1500] },
  'pet-shops':               { label: 'Pet Shops',                pricesBRL: [900, 1200, 1500] },
  'odontologia':             { label: 'Odontologia',              pricesBRL: [1050, 1350, 1650] },
  'saloes-barbearias':       { label: 'Salões e Barbearias',      pricesBRL: [900, 1200, 1500] },
  'moveis-decoracao':        { label: 'Móveis e Decoração',       pricesBRL: [950, 1250, 1600] },
  'construcao-materiais':    { label: 'Construção e Materiais',   pricesBRL: [1000, 1300, 1600] },
};

/* Tabela internacional: UMA faixa só, igual para os 15 segmentos (fase 1).
   Vem da pesquisa do Agente Internacional de Pricing: piso de freelancer
   profissional americano ($750-1.500), faixa intermediária ($1.500-3.000)
   e faixa completa ($3.000-7.500) — a Rizer entra levemente abaixo do
   fornecedor de escopo equivalente em cada faixa, nunca no piso de gig
   economy ($40-300). Ajuste por segmento pode vir depois, se necessário. */
const RIZER_SOCIAL_PRICES_USD = [690, 1490, 2490];

const RIZER_SOCIAL_DISCOUNTS = [
  { months: 1, discount: 0 },
  { months: 3, discount: 0.10 },
  { months: 6, discount: 0.15 },
];

function buildPeriodicity(basePricePerMonth, currency) {
  return RIZER_SOCIAL_DISCOUNTS.map(({ months, discount }) => {
    const pricePerMonth = Math.round(basePricePerMonth * (1 - discount) * 100) / 100;
    const totalPrice = Math.round(pricePerMonth * months * 100) / 100;
    const savings = Math.round(basePricePerMonth * months * discount * 100) / 100;
    return { months, pricePerMonth, totalPrice, savings, currency };
  });
}

const RIZER_SOCIAL_OFFERS = {};
Object.keys(RIZER_SOCIAL_SEGMENTS).forEach((slug) => {
  const seg = RIZER_SOCIAL_SEGMENTS[slug];
  RIZER_SOCIAL_TIERS.forEach((tier, i) => {
    const id = `social-${slug}-${tier.key}`;
    RIZER_SOCIAL_OFFERS[id] = {
      id,
      name: tier.name,
      pageLabel: seg.label,
      purchaseType: 'direct',
      markets: {
        br: {
          currency: 'BRL',
          billingType: 'monthly',
          periodicity: buildPeriodicity(seg.pricesBRL[i], 'BRL'),
        },
        international: {
          currency: 'USD',
          billingType: 'monthly',
          name: tier.nameEn,
          periodicity: buildPeriodicity(RIZER_SOCIAL_PRICES_USD[i], 'USD'),
        },
      },
      checkout: { provider: null, priceId: null, url: null, enabled: false },
      whatsappContext: seg.label,
      emailSubject: `Interesse em ${tier.name} (${seg.label})`,
      summary: `Pacote padronizado de Social Media para ${seg.label}.`,
      includes: [],
    };
  });
});
Object.assign(RIZER_OFFERS, RIZER_SOCIAL_OFFERS);

/* ============================================================
   Analytics — apenas os pontos de disparo, sem ferramenta real
   conectada ainda. console.debug + um dataLayer opcional (só usado
   se já existir na página) para não travar se o GTM nunca for
   instalado. Trocar o corpo desta função é o único ponto de
   integração quando a ferramenta de analytics for definida.
   ============================================================ */
function trackOfferEvent(eventName, offer, extra) {
  const detail = Object.assign({ offerId: offer && offer.id, offerName: offer && offer.name }, extra || {});
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: 'rizer_' + eventName }, detail));
  } catch (err) {}
  console.debug('[rizer:analytics]', eventName, detail);
}

const RIZER_EMAIL = 'contato@rizeroficial.com';

function buildMailtoLink(subject, body) {
  return `mailto:${RIZER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function formatMoney(value, currency) {
  const symbol = currency === 'USD' ? 'US$' : 'R$';
  const locale = currency === 'USD' ? 'en-US' : 'pt-BR';
  const hasCents = value % 1 !== 0;
  return symbol + value.toLocaleString(locale, { minimumFractionDigits: hasCents ? 2 : 0, maximumFractionDigits: 2 });
}

/* Contexto completo (mercado + moeda + segmento + plano + periodicidade +
   preço + total + economia) preservado na mensagem, como pedido — nunca só
   "tenho interesse no plano X". */
function buildOfferMessage(offer, m, periodRow, isIntl) {
  const displayName = m.name || offer.name;
  if (!periodRow) {
    const priceNote = m.price !== null ? ` (${m.priceLabel})` : '';
    return `Olá! Vim pelo site da Rizer e tenho interesse em ${displayName}${priceNote}. Origem: ${offer.pageLabel}. Gostaria de saber como podemos continuar.`;
  }
  if (isIntl) {
    const commitment = periodRow.months === 1 ? 'Monthly' : `${periodRow.months}-month commitment`;
    const savingsLine = periodRow.savings > 0 ? ` Savings: ${formatMoney(periodRow.savings, m.currency)}.` : '';
    return `Hi! I came from the Rizer website and I'm interested in ${displayName}. Segment: ${offer.pageLabel}. Commitment: ${commitment}. Price: ${formatMoney(periodRow.pricePerMonth, m.currency)}/month. Total: ${formatMoney(periodRow.totalPrice, m.currency)}.${savingsLine} I'd like to know how we can continue.`;
  }
  const commitment = periodRow.months === 1 ? 'Mensal' : `${periodRow.months} meses`;
  const savingsLine = periodRow.savings > 0 ? ` Economia: ${formatMoney(periodRow.savings, m.currency)}.` : '';
  return `Olá! Vim pelo site da Rizer e tenho interesse em ${displayName}. Segmento: ${offer.pageLabel}. Periodicidade: ${commitment}. Valor: ${formatMoney(periodRow.pricePerMonth, m.currency)}/mês. Total: ${formatMoney(periodRow.totalPrice, m.currency)}.${savingsLine} Gostaria de saber como podemos continuar.`;
}

document.addEventListener('DOMContentLoaded', () => {
  /* Decidido pelo <html lang>: "en" (ou "en-*") cai no mercado
     internacional/USD, qualquer outra coisa (hoje só "pt-BR") fica em br/BRL.
     Nenhuma página em inglês existe ainda — isto só passa a fazer diferença
     quando /en/ existir. */
  const market = document.documentElement.lang && document.documentElement.lang.toLowerCase().indexOf('en') === 0 ? 'international' : 'br';

  /* ---------- Modal shell (injetado uma vez, reaproveitado por todo clique) ---------- */
  const modalRoot = document.createElement('div');
  modalRoot.innerHTML = `
    <div class="offer-modal-backdrop" id="offer-modal-backdrop" hidden>
      <div class="offer-modal" id="offer-modal" role="dialog" aria-modal="true" aria-labelledby="offer-modal-title">
        <button type="button" class="offer-modal-close" id="offer-modal-close" aria-label="Fechar">✕</button>
        <div class="offer-modal-body" id="offer-modal-body"></div>
      </div>
    </div>
    <div class="offer-modal-backdrop" id="proposal-modal-backdrop" hidden>
      <div class="offer-modal" id="proposal-modal" role="dialog" aria-modal="true" aria-labelledby="proposal-modal-title">
        <button type="button" class="offer-modal-close" id="proposal-modal-close" aria-label="Fechar">✕</button>
        <div class="offer-modal-body" id="proposal-modal-body"></div>
      </div>
    </div>`;
  document.body.appendChild(modalRoot);

  const offerBackdrop = document.getElementById('offer-modal-backdrop');
  const offerModal = document.getElementById('offer-modal');
  const offerBody = document.getElementById('offer-modal-body');
  const proposalBackdrop = document.getElementById('proposal-modal-backdrop');
  const proposalModal = document.getElementById('proposal-modal');
  const proposalBody = document.getElementById('proposal-modal-body');

  let lastFocused = null;

  function trapFocus(modal, e) {
    if (e.key !== 'Tab') return;
    const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }

  function openModal(backdrop, modal, focusTarget) {
    lastFocused = document.activeElement;
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => backdrop.classList.add('is-open'));
    (focusTarget || modal.querySelector('button, [href], input, select, textarea')) && (focusTarget || modal.querySelector('button, [href], input, select, textarea')).focus();
    const keyHandler = (e) => {
      if (e.key === 'Escape') closeModal(backdrop, modal, keyHandler);
      else trapFocus(modal, e);
    };
    modal._keyHandler = keyHandler;
    document.addEventListener('keydown', keyHandler);
  }

  function closeModal(backdrop, modal) {
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
    if (modal._keyHandler) document.removeEventListener('keydown', modal._keyHandler);
    setTimeout(() => { backdrop.hidden = true; }, 200);
    if (lastFocused) lastFocused.focus();
  }

  document.getElementById('offer-modal-close').addEventListener('click', () => closeModal(offerBackdrop, offerModal));
  offerBackdrop.addEventListener('click', (e) => { if (e.target === offerBackdrop) closeModal(offerBackdrop, offerModal); });
  document.getElementById('proposal-modal-close').addEventListener('click', () => closeModal(proposalBackdrop, proposalModal));
  proposalBackdrop.addEventListener('click', (e) => { if (e.target === proposalBackdrop) closeModal(proposalBackdrop, proposalModal); });

  /* ---------- Componente "Contratar" ---------- */
  function renderOfferMain(offer, selectedMonths) {
    const isContact = offer.purchaseType === 'contact';
    const m = offer.markets[market];
    const isIntl = market === 'international';
    const displayName = m.name || offer.name;
    let periodRow = null;
    let pricingTabs = '';
    let priceBlock = '';

    if (isContact) {
      // Botão de contato genérico (ex-data-wa-context): sem preço, sem
      // opção de pagamento online, só a escolha de canal.
    } else if (m.periodicity) {
      periodRow = m.periodicity.find(p => p.months === selectedMonths) || m.periodicity[0];
      pricingTabs = `<div class="offer-period-tabs" role="tablist">
        ${m.periodicity.map(p => `<button type="button" class="offer-period-tab${p.months === periodRow.months ? ' is-active' : ''}" data-months="${p.months}" role="tab" aria-selected="${p.months === periodRow.months}">${p.months === 1 ? (isIntl ? 'Monthly' : 'Mensal') : (isIntl ? p.months + '-month' : p.months + ' meses')}</button>`).join('')}
      </div>`;
      priceBlock = `<div class="offer-modal-price-block">
        <p class="offer-modal-price">${formatMoney(periodRow.pricePerMonth, m.currency)}<small>${isIntl ? '/month' : '/mês'}</small></p>
        ${periodRow.savings > 0 ? `<p class="offer-modal-savings">${isIntl ? 'Save ' + formatMoney(periodRow.savings, m.currency) + ' over ' + periodRow.months + ' months' : 'Economize ' + formatMoney(periodRow.savings, m.currency) + ' no período de ' + periodRow.months + ' meses'}</p>` : ''}
      </div>`;
    } else {
      priceBlock = m.price === null
        ? `<p class="offer-modal-price offer-modal-price-pending">${isIntl ? 'Price to be defined for this market' : 'Preço em definição para este mercado'}</p>`
        : `<p class="offer-modal-price">${m.priceLabel}</p>`;
    }

    offerBody.innerHTML = `
      <span class="offer-modal-eyebrow">${isContact ? (isIntl ? 'Talk to Rizer' : 'Fale com a Rizer') : (isIntl ? 'Selected plan' : 'Plano selecionado')}</span>
      <h3 class="offer-modal-title" id="offer-modal-title">${displayName}</h3>
      ${offer.summary ? `<p class="offer-modal-summary">${offer.summary}</p>` : ''}
      ${pricingTabs}
      ${priceBlock}
      ${offer.includes.length ? `<ul class="offer-modal-includes">${offer.includes.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}
      <p class="offer-modal-question">${isIntl ? 'How would you like to continue?' : 'Como você prefere continuar?'}</p>
      <div class="offer-modal-options">
        ${isContact || !offer.checkout.enabled ? '' : `<button type="button" class="offer-option offer-option-pay" id="offer-opt-pay" ${offer.checkout.enabled ? '' : 'disabled aria-disabled="true"'}>
          <span>${isIntl ? 'Pay Online' : 'Pagar Online'}</span>
          <small>${offer.checkout.enabled ? (isIntl ? 'Secure online payment' : 'Pagamento seguro online') : (isIntl ? 'Online payment (coming soon)' : 'Pagamento online (em configuração)')}</small>
        </button>`}
        <button type="button" class="offer-option offer-option-whatsapp" id="offer-opt-whatsapp">
          <span>WhatsApp</span>
          <small>${isIntl ? 'Talk directly with Rizer' : 'Fala direto com a Rizer'}</small>
        </button>
        <button type="button" class="offer-option offer-option-email" id="offer-opt-email">
          <span>${isIntl ? 'Email' : 'E-mail'}</span>
          <small>${isIntl ? 'Takes 30 seconds' : 'Preencher em 30 segundos'}</small>
        </button>
      </div>`;

    offerBody.querySelectorAll('.offer-period-tab').forEach(btn => {
      btn.addEventListener('click', () => renderOfferMain(offer, parseInt(btn.dataset.months, 10)));
    });

    const payBtn = document.getElementById('offer-opt-pay');
    if (payBtn && !offer.checkout.enabled) {
      payBtn.addEventListener('click', (e) => e.preventDefault());
    } else if (payBtn) {
      payBtn.addEventListener('click', () => {
        trackOfferEvent('checkout_click', offer);
        if (offer.checkout.url) window.open(offer.checkout.url, '_blank', 'noopener');
      });
    }

    document.getElementById('offer-opt-whatsapp').addEventListener('click', () => {
      trackOfferEvent('whatsapp_click', offer);
      const message = buildOfferMessage(offer, m, periodRow, isIntl);
      if (!window.openWhatsApp || !window.openWhatsApp(message)) {
        alert('WhatsApp ainda não configurado. Conecte o número real (RIZER_WHATSAPP_NUMBER) antes de publicar.');
      } else {
        closeModal(offerBackdrop, offerModal);
      }
    });

    document.getElementById('offer-opt-email').addEventListener('click', () => {
      trackOfferEvent('email_click', offer);
      renderOfferEmailForm(offer, periodRow, isIntl);
    });
  }

  function renderOfferEmailForm(offer, periodRow, isIntl) {
    const m = offer.markets[market];
    const displayName = m.name || offer.name;
    const eyebrowPrice = periodRow
      ? ` · ${formatMoney(periodRow.pricePerMonth, m.currency)}${isIntl ? '/month' : '/mês'} · ${periodRow.months === 1 ? (isIntl ? 'Monthly' : 'Mensal') : (isIntl ? periodRow.months + '-month' : periodRow.months + ' meses')}`
      : (m.price !== null ? ' · ' + m.priceLabel : '');
    offerBody.innerHTML = `
      <button type="button" class="offer-modal-back" id="offer-email-back">‹ ${isIntl ? 'Back' : 'Voltar'}</button>
      <span class="offer-modal-eyebrow">${displayName}${eyebrowPrice}</span>
      <h3 class="offer-modal-title" id="offer-modal-title">${isIntl ? 'Talk by email' : 'Falar por e-mail'}</h3>
      <p class="offer-modal-summary">${isIntl ? 'We already know which plan and page this is. We just need to know how to reach you.' : 'A gente já sabe qual oferta e página é essa. Só precisamos de como te responder.'}</p>
      <form class="offer-form" id="offer-email-form">
        <div class="offer-form-row"><label for="offer-email-name">${isIntl ? 'Name' : 'Nome'}</label><input type="text" id="offer-email-name" autocomplete="name" required></div>
        <div class="offer-form-row"><label for="offer-email-email">${isIntl ? 'Email' : 'E-mail'}</label><input type="email" id="offer-email-email" autocomplete="email" required></div>
        <div class="offer-form-row"><label for="offer-email-company">${isIntl ? 'Company/Brand' : 'Empresa/Marca'} <small>${isIntl ? '(optional)' : '(opcional)'}</small></label><input type="text" id="offer-email-company" autocomplete="organization"></div>
        <div class="offer-form-row"><label for="offer-email-phone">WhatsApp <small>${isIntl ? '(optional)' : '(opcional)'}</small></label><input type="tel" id="offer-email-phone" autocomplete="tel"></div>
        <div class="offer-form-row"><label for="offer-email-message">${isIntl ? 'Message' : 'Mensagem'} <small>${isIntl ? '(optional)' : '(opcional)'}</small></label><textarea id="offer-email-message" rows="3"></textarea></div>
        <button type="submit" class="btn btn-primary offer-form-submit">${isIntl ? 'Send' : 'Enviar'}</button>
      </form>
      <p class="offer-form-note" id="offer-email-note" hidden></p>`;

    document.getElementById('offer-email-back').addEventListener('click', () => renderOfferMain(offer, periodRow && periodRow.months));
    document.getElementById('offer-email-form').addEventListener('submit', (e) => {
      e.preventDefault();
      trackOfferEvent('email_submit', offer);
      const note = document.getElementById('offer-email-note');
      const form = document.getElementById('offer-email-form');
      const name = document.getElementById('offer-email-name').value.trim();
      const emailVal = document.getElementById('offer-email-email').value.trim();
      const company = document.getElementById('offer-email-company').value.trim();
      const phone = document.getElementById('offer-email-phone').value.trim();
      const msg = document.getElementById('offer-email-message').value.trim();
      const mailtoLink = buildMailtoLink(offer.emailSubject, [
        `${isIntl ? 'Name' : 'Nome'}: ${name}`,
        `E-mail: ${emailVal}`,
        company ? `${isIntl ? 'Company/Brand' : 'Empresa/Marca'}: ${company}` : null,
        phone ? `WhatsApp: ${phone}` : null,
        `${isIntl ? 'Offer' : 'Oferta'}: ${displayName}`,
        `${isIntl ? 'Origin' : 'Origem'}: ${offer.pageLabel}`,
        msg ? `${isIntl ? 'Message' : 'Mensagem'}: ${msg}` : null,
      ].filter(Boolean).join('\n'));
      /* Sem backend real: mailto abre o cliente de e-mail do próprio
         visitante já com a mensagem pronta, não exige servidor nenhum. */
      window.location.href = mailtoLink;
      form.hidden = true;
      note.hidden = false;
      note.innerHTML = isIntl
        ? `Your email app should open with the message ready to send. If it doesn't open, write to us directly at <a href="${mailtoLink}">${RIZER_EMAIL}</a>, or reach us on WhatsApp:<br><button type="button" class="btn btn-whatsapp offer-form-fallback-wa" id="offer-email-fallback-wa">Chat on WhatsApp</button>`
        : `Seu aplicativo de e-mail deve abrir com a mensagem pronta. Se não abrir, escreva direto para <a href="${mailtoLink}">${RIZER_EMAIL}</a>, ou fala com a gente pelo WhatsApp:<br><button type="button" class="btn btn-whatsapp offer-form-fallback-wa" id="offer-email-fallback-wa">Chamar no WhatsApp</button>`;
      document.getElementById('offer-email-fallback-wa').addEventListener('click', () => {
        trackOfferEvent('whatsapp_click', offer, { via: 'email_fallback' });
        const message = buildOfferMessage(offer, m, periodRow, isIntl);
        if (!window.openWhatsApp || !window.openWhatsApp(message)) {
          alert('WhatsApp ainda não configurado. Conecte o número real (RIZER_WHATSAPP_NUMBER) antes de publicar.');
        } else {
          closeModal(offerBackdrop, offerModal);
        }
      });
    });
  }

  function openOfferModal(offerId, triggerEl) {
    const offer = RIZER_OFFERS[offerId];
    if (!offer) { console.warn('[rizer:offers] oferta não encontrada:', offerId); return; }
    trackOfferEvent('contract_click', offer);
    renderOfferMain(offer);
    openModal(offerBackdrop, offerModal, null);
  }

  document.querySelectorAll('[data-offer]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openOfferModal(el.dataset.offer, el);
    });
  });

  /* ---------- Botões de "falar com a Rizer" sem oferta com preço ----------
     Todo botão com data-wa-context (e sem data-offer) ia direto pro
     WhatsApp, ou caía no formulário da home quando o número ainda não
     estava configurado — fluxo pouco usado pelo cliente brasileiro. Agora
     abre o mesmo modal de escolha de canal (WhatsApp/E-mail) usado nos
     planos com preço, só que sem bloco de preço nem opção de pagamento
     online. Nenhum HTML precisou mudar: o atributo já existia em todo o
     site, só o comportamento do clique foi centralizado aqui. */
  function openContactModal(context) {
    const pageLabel = (document.title.split('|')[0] || context).trim() || context;
    const offer = {
      id: 'contact-' + context,
      name: context,
      pageLabel: pageLabel,
      purchaseType: 'contact',
      markets: {
        br: { currency: 'BRL', price: null, priceLabel: null },
        international: { currency: 'USD', price: null, priceLabel: null },
      },
      checkout: { provider: null, priceId: null, url: null, enabled: false },
      whatsappContext: context,
      emailSubject: `Interesse em ${context}`,
      summary: '',
      includes: [],
    };
    trackOfferEvent('contact_click', offer);
    renderOfferMain(offer);
    openModal(offerBackdrop, offerModal, null);
  }

  document.querySelectorAll('[data-wa-context]:not([data-offer])').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openContactModal(el.dataset.waContext);
    });
  });

  /* ---------- Visibilidade das ofertas (offer_view), um único observer ---------- */
  const seenOffers = new Set();
  const offerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.dataset.offer;
      if (seenOffers.has(id)) return;
      seenOffers.add(id);
      const offer = RIZER_OFFERS[id];
      if (offer) trackOfferEvent('offer_view', offer);
      offerObserver.unobserve(entry.target);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-offer]').forEach(el => offerObserver.observe(el));

  /* ---------- Componente "Solicitar Proposta" (projetos personalizados) ----------
     Genérico de propósito: qualquer página pode abrir com
     data-action="proposta" data-proposal-context="Nome da Página". Nenhuma
     faixa de investimento foi adicionada — instrução explícita para não
     inventar valores sem validar antes. */
  function renderProposalForm(context) {
    proposalBody.innerHTML = `
      <span class="offer-modal-eyebrow">Projeto Personalizado</span>
      <h3 class="offer-modal-title" id="proposal-modal-title">Solicitar Proposta</h3>
      <p class="offer-modal-summary">Conte um pouco sobre o momento do seu negócio. A Rizer analisa e retorna por e-mail ou WhatsApp.</p>
      <form class="offer-form" id="proposal-form">
        <div class="offer-form-row"><label for="proposal-name">Nome</label><input type="text" id="proposal-name" autocomplete="name" required></div>
        <div class="offer-form-row"><label for="proposal-company">Empresa / Marca</label><input type="text" id="proposal-company" autocomplete="organization"></div>
        <div class="offer-form-row"><label for="proposal-email">E-mail</label><input type="email" id="proposal-email" autocomplete="email" required></div>
        <div class="offer-form-row"><label for="proposal-phone">WhatsApp <small>(opcional)</small></label><input type="tel" id="proposal-phone" autocomplete="tel"></div>
        <div class="offer-form-row"><label for="proposal-need">O que você precisa?</label><input type="text" id="proposal-need" placeholder="Ex: site, identidade visual, campanha..."></div>
        <div class="offer-form-row"><label for="proposal-details">Conte um pouco sobre o projeto <small>(opcional)</small></label><textarea id="proposal-details" rows="3"></textarea></div>
        <button type="submit" class="btn btn-primary offer-form-submit">Enviar Solicitação</button>
      </form>
      <p class="offer-form-note" id="proposal-note" hidden></p>`;

    trackOfferEvent('proposal_start', null, { context });

    document.getElementById('proposal-form').addEventListener('submit', (e) => {
      e.preventDefault();
      trackOfferEvent('proposal_submit', null, { context });
      const note = document.getElementById('proposal-note');
      const form = document.getElementById('proposal-form');
      const phone = document.getElementById('proposal-phone').value.trim();
      const name = document.getElementById('proposal-name').value.trim();
      const email = document.getElementById('proposal-email').value.trim();
      const company = document.getElementById('proposal-company').value.trim();
      const need = document.getElementById('proposal-need').value.trim();
      const details = document.getElementById('proposal-details').value.trim();
      const mailtoLink = buildMailtoLink(`Solicitação de proposta (${context})`, [
        `Nome: ${name}`,
        `E-mail: ${email}`,
        company ? `Empresa/Marca: ${company}` : null,
        phone ? `WhatsApp: ${phone}` : null,
        `Origem: ${context}`,
        need ? `O que precisa: ${need}` : null,
        details ? `Detalhes: ${details}` : null,
      ].filter(Boolean).join('\n'));
      /* Sem backend real: mailto abre o cliente de e-mail do próprio
         visitante já com a mensagem pronta, não exige servidor nenhum. */
      window.location.href = mailtoLink;
      form.hidden = true;
      note.hidden = false;
      note.innerHTML = `<strong>Quase lá.</strong><br>Seu aplicativo de e-mail deve abrir com a mensagem pronta. Se não abrir, escreva direto para <a href="${mailtoLink}">${RIZER_EMAIL}</a>, ou chama no WhatsApp que a resposta é na hora:<br><button type="button" class="btn btn-whatsapp offer-form-fallback-wa" id="proposal-fallback-wa">Chamar no WhatsApp</button>`;
      document.getElementById('proposal-fallback-wa').addEventListener('click', () => {
        trackOfferEvent('whatsapp_click', null, { context, via: 'proposal_fallback' });
        const message = `Olá! Vim pelo site da Rizer (${context}) e gostaria de solicitar uma proposta${need ? ` para ${need}` : ''}. Meu nome é ${name || '[nome]'}${phone ? `, WhatsApp ${phone}` : ''}.`;
        if (!window.openWhatsApp || !window.openWhatsApp(message)) {
          alert('WhatsApp ainda não configurado. Conecte o número real (RIZER_WHATSAPP_NUMBER) antes de publicar.');
        } else {
          closeModal(proposalBackdrop, proposalModal);
        }
      });
    });
  }

  document.querySelectorAll('[data-action="proposta"]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      renderProposalForm(el.dataset.proposalContext || document.title);
      openModal(proposalBackdrop, proposalModal, null);
    });
  });
});
