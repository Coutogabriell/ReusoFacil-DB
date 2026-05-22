const CATEGORIA_DATA = {
  roupas: {
    emoji: '👕',
    label: 'Roupas',
    sub: 'Dicas para consumir moda de forma consciente',
    stats: [
      { n: '92M',  label: 'ton de roupa descartada por ano',       tone: 'warm' },
      { n: '2ª',   label: 'indústria mais poluente do mundo',       tone: 'red' },
      { n: '≈10x', label: 'mais peças produzidas que em 2000',      tone: 'indigo' },
    ],
    tips: [
      { n: '01', title: 'Compre menos, escolha bem.',      body: 'Antes de comprar uma peça nova, pergunte: vou usar pelo menos 30 vezes? Se não, pense duas vezes.' },
      { n: '02', title: 'Doe roupas em bom estado.',       body: 'Brechós, ONGs e bazares de bairro recebem doações e dão nova vida às peças.' },
      { n: '03', title: 'Transforme camisetas velhas.',    body: 'Vire panos de limpeza, ecobags ou tapetes de retalho — DIY simples.' },
      { n: '04', title: 'Mapeie pontos de coleta.',        body: 'Procure ecopontos têxteis na sua cidade — temos uma lista atualizada no Mapa.' },
    ],
  },
  alimentos: {
    emoji: '🥦',
    label: 'Alimentos',
    sub: 'Reduza o desperdício na cozinha',
    stats: [
      { n: '30%', label: 'da comida produzida vai para o lixo',          tone: 'warm' },
      { n: '1/3', label: 'do desperdício acontece em casa',               tone: 'red' },
      { n: '8%',  label: 'das emissões globais vêm desse desperdício',    tone: 'indigo' },
    ],
    tips: [
      { n: '01', title: 'Planeje o cardápio da semana.',    body: 'Cardápio + lista de compras = menos compra por impulso e menos desperdício.' },
      { n: '02', title: 'Cascas e talos viram comida.',     body: 'Use cascas em sucos, talos em refogados, sementes torradas em saladas.' },
      { n: '03', title: 'Composte os restos orgânicos.',    body: 'Uma composteira doméstica devolve nutrientes ao solo em vez de lotar aterros.' },
      { n: '04', title: 'Congele antes de estragar.',       body: 'Frutas maduras viram smoothie; pão amanhecido vira torrada — congele a tempo.' },
    ],
  },
  eletronicos: {
    emoji: '💻',
    label: 'Eletrônicos',
    sub: 'Descarte correto e vida útil mais longa',
    stats: [
      { n: '62Mt', label: 'de e-lixo produzidos no mundo em 2024',        tone: 'warm' },
      { n: '22%',  label: 'apenas é coletado formalmente',                 tone: 'red' },
      { n: '+5x',  label: 'mais valor recuperado quando reciclado',        tone: 'indigo' },
    ],
    tips: [
      { n: '01', title: 'Conserte antes de trocar.',             body: 'Bateria, tela e conector são as falhas mais comuns — quase todas têm conserto.' },
      { n: '02', title: 'Doe ou venda o que não usa.',            body: 'O celular antigo na gaveta tem mais valor circulando do que parado.' },
      { n: '03', title: 'Encontre um ecoponto certificado.',      body: 'Pilhas, baterias e eletrônicos precisam de descarte específico — nunca lixo comum.' },
      { n: '04', title: 'Compre refurbished.',                    body: 'Aparelhos recondicionados custam menos e geram metade do impacto de carbono.' },
    ],
  },
  embalagens: {
    emoji: '📦',
    label: 'Embalagens',
    sub: 'Reutilize antes de jogar fora',
    stats: [
      { n: '40%',  label: 'do plástico produzido é descartável',   tone: 'warm' },
      { n: '9%',   label: 'apenas é efetivamente reciclado',        tone: 'red' },
      { n: '500a', label: 'tempo de decomposição do PET',           tone: 'indigo' },
    ],
    tips: [
      { n: '01', title: 'Leve sua sacola retornável.',   body: 'Uma ecobag de tecido substitui em média 700 sacolas plásticas por ano.' },
      { n: '02', title: 'Reuse potes de vidro.',         body: 'Conservas viram porta-grãos, vasos, copos — vidro é eterno se cuidado.' },
      { n: '03', title: 'Prefira granel.',               body: 'Comprar a granel reduz embalagem e dá pra ajustar a quantidade exata.' },
      { n: '04', title: 'Separe para reciclagem.',       body: 'Lave rapidamente, deixe secar e separe por tipo: vidro, plástico, papel, metal.' },
    ],
  },
};

const TONE_CLASS = { warm: 'stat-tile--warm', red: 'stat-tile--red', indigo: 'stat-tile--indigo' };

function getSlug() {
  return new URLSearchParams(window.location.search).get('categoria') || 'roupas';
}

function getSaved(slug) {
  return JSON.parse(localStorage.getItem('savedTips:' + slug) || '{}');
}

function setSaved(slug, saved) {
  localStorage.setItem('savedTips:' + slug, JSON.stringify(saved));
}

function updateSavedCount(slug) {
  const count = Object.values(getSaved(slug)).filter(Boolean).length;
  document.getElementById('catSavedCount').textContent =
    count + ' salva' + (count !== 1 ? 's' : '');
}

function renderStats(stats) {
  document.getElementById('catStats').innerHTML = stats.map((s, i) => `
    <div class="stat-tile ${TONE_CLASS[s.tone]} pop" style="animation-delay:${i * 80}ms">
      <div class="stat-tile-n">${s.n}</div>
      <div class="stat-tile-label">${s.label}</div>
    </div>
  `).join('');
}

function renderTips(slug, tips) {
  const saved = getSaved(slug);
  const grid = document.getElementById('catTipsGrid');

  grid.innerHTML = tips.map((t, i) => `
    <div class="cat-tip-card pop" style="animation-delay:${i * 60}ms">
      <div class="tip-number">${t.n}</div>
      <div class="tip-body">
        <div class="tip-title">${t.title}</div>
        <div class="tip-desc">${t.body}</div>
      </div>
      <button class="tip-save${saved[t.n] ? ' saved' : ''}" data-n="${t.n}"
        title="${saved[t.n] ? 'Salvo' : 'Salvar dica'}">
        ${saved[t.n] ? '★' : '☆'}
      </button>
    </div>
  `).join('');

  grid.querySelectorAll('.tip-save').forEach(btn => {
    btn.addEventListener('click', () => {
      const n = btn.dataset.n;
      const current = getSaved(slug);
      current[n] = !current[n];
      setSaved(slug, current);
      btn.classList.toggle('saved', !!current[n]);
      btn.textContent = current[n] ? '★' : '☆';
      btn.title = current[n] ? 'Salvo' : 'Salvar dica';
      updateSavedCount(slug);
    });
  });

  updateSavedCount(slug);
}

function renderPage(slug) {
  const data = CATEGORIA_DATA[slug] || CATEGORIA_DATA.roupas;

  document.getElementById('catBannerIcon').textContent  = data.emoji;
  document.getElementById('catBannerTitle').textContent = data.label;
  document.getElementById('catBannerSub').textContent   = data.sub;

  const banner = document.getElementById('catBanner');
  banner.classList.remove('pop');
  void banner.offsetWidth;
  banner.classList.add('pop');

  document.querySelectorAll('.chip').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.slug === slug);
  });

  renderStats(data.stats);
  renderTips(slug, data.tips);
}

document.addEventListener('DOMContentLoaded', () => {
  renderPage(getSlug());

  document.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const newSlug = btn.dataset.slug;
      const url = new URL(window.location.href);
      url.searchParams.set('categoria', newSlug);
      window.history.pushState({}, '', url);
      renderPage(newSlug);
    });
  });
});
