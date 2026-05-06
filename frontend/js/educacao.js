const ARTICLES = [
  {
    id: 'a1', title: 'Por que reciclar importa para sua cidade?',
    cat: 'Cidades', read: '5 min', emoji: '🌆',
    body: 'Reciclar reduz o volume em aterros sanitários, gera renda para cooperativas e melhora a saúde urbana. Cidades que investem em coleta seletiva reduzem em até 30% os gastos com tratamento de resíduos e aumentam a qualidade do ar para seus moradores.',
    featured: true,
  },
  {
    id: 'a2', title: 'O que acontece com o lixo eletrônico?',
    cat: 'Consumo', read: '4 min', emoji: '💻',
    body: 'Componentes valiosos como ouro, cobre e lítio viram matéria-prima quando descartados nos pontos certos. Apenas 20% do lixo eletrônico mundial é reciclado formalmente — o restante vai para aterros onde libera metais pesados no solo e na água.',
  },
  {
    id: 'a3', title: 'Cidades mais sustentáveis do Brasil',
    cat: 'Cidades', read: '6 min', emoji: '🌳',
    body: 'Curitiba, Florianópolis e Joinville lideram índices de coleta seletiva e mobilidade sustentável. Essas cidades investiram em infraestrutura verde, ciclovias e programas de educação ambiental que transformaram hábitos da população ao longo de décadas.',
  },
  {
    id: 'a4', title: 'Embalagens: o problema invisível',
    cat: 'Consumo', read: '3 min', emoji: '📦',
    body: 'A maior parte do plástico do oceano vem de embalagens descartáveis de uso único. Optar por produtos com embalagem reciclável ou refil pode reduzir em até 70% o volume de resíduos gerados por um domicílio ao longo de um ano.',
  },
  {
    id: 'a5', title: 'Como começar uma composteira em casa',
    cat: 'Reciclagem', read: '7 min', emoji: '🪱',
    body: 'Compostagem doméstica: o que pode entrar (frutas, legumes, borra de café), o que não pode (carnes, laticínios, gorduras) e como evitar mau cheiro mantendo a umidade correta. Com um balde simples, você transforma resíduo orgânico em adubo em 30 dias.',
  },
  {
    id: 'a6', title: 'Moda circular: o que é e como participar',
    cat: 'Consumo', read: '5 min', emoji: '👗',
    body: 'Aluguel, troca e brechó: maneiras de renovar o guarda-roupa sem produzir uma peça nova. A indústria da moda é responsável por 10% das emissões globais de CO₂ — escolher peças de segunda mão ou participar de eventos de troca pode fazer diferença real.',
  },
];

let currentFilter = 'Todos';

const listaEl = document.getElementById('listaArtigos');
const cardsMaisEl = document.getElementById('cardsMais');
const listagem = document.getElementById('listagem');
const readerView = document.getElementById('readerView');

function renderArticles() {
  const list = currentFilter === 'Todos'
    ? ARTICLES
    : ARTICLES.filter(a => a.cat === currentFilter);

  const nonFeatured = list.filter(a => !a.featured);

  listaEl.innerHTML = nonFeatured.slice(0, 4).map(a => `
    <button class="item-artigo" data-id="${a.id}">
      <div class="item-icon">${a.emoji}</div>
      <div class="item-info">
        <div class="item-meta">${a.cat} <span>· ${a.read}</span></div>
        <div class="item-titulo">${a.title}</div>
      </div>
      <span class="item-seta">→</span>
    </button>
  `).join('');

  cardsMaisEl.innerHTML = list.slice(0, 3).map(a => `
    <button class="card-mais" data-id="${a.id}">
      <div class="card-mais-img">
        <div class="card-mais-img-badge">${a.emoji} ${a.cat.toUpperCase()}</div>
      </div>
      <div class="card-mais-body">
        <div class="card-mais-meta">${a.cat} · ${a.read}</div>
        <div class="card-mais-titulo">${a.title}</div>
      </div>
    </button>
  `).join('');

  document.querySelectorAll('[data-id]').forEach(el => {
    el.addEventListener('click', () => {
      const article = ARTICLES.find(a => a.id === el.dataset.id);
      if (article) openArticle(article);
    });
  });
}

function openArticle(article) {
  document.getElementById('readerCat').textContent = `${article.cat.toUpperCase()} · ${article.read}`;
  document.getElementById('readerTitle').textContent = article.title;
  document.getElementById('readerEmoji').textContent = article.emoji;
  document.getElementById('readerBody').textContent = article.body;

  listagem.classList.add('hidden');
  readerView.classList.add('visible');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeArticle() {
  readerView.classList.remove('visible');
  listagem.classList.remove('hidden');
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderArticles();
  });
});

document.getElementById('cardDestaque').addEventListener('click', () => {
  openArticle(ARTICLES.find(a => a.featured));
});

document.getElementById('btnVoltar').addEventListener('click', closeArticle);

renderArticles();
