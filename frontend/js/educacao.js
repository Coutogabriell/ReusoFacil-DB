function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* ---- Dados estáticos (fallback sem API) ---- */
const ARTICLES_DEFAULT = [
  {
    id: 0, title: 'Por que reciclar importa para sua cidade?', cat: 'Cidades', read: '5 min', emoji: '🌆', featured: true,
    body: 'Reciclar reduz o volume em aterros sanitários, gera renda para cooperativas e melhora a saúde urbana. Cidades que investem em coleta seletiva reduzem em até 30% os gastos com tratamento de resíduos e aumentam a qualidade do ar para seus moradores.'
  },
  {
    id: 0, title: 'O que acontece com o lixo eletrônico?', cat: 'Consumo', read: '4 min', emoji: '💻', featured: false,
    body: 'Componentes valiosos como ouro, cobre e lítio viram matéria-prima quando descartados nos pontos certos. Apenas 20% do lixo eletrônico mundial é reciclado formalmente — o restante vai para aterros onde libera metais pesados no solo e na água.'
  },
  {
    id: 0, title: 'Cidades mais sustentáveis do Brasil', cat: 'Cidades', read: '6 min', emoji: '🌳', featured: false,
    body: 'Curitiba, Florianópolis e Joinville lideram índices de coleta seletiva e mobilidade sustentável. Essas cidades investiram em infraestrutura verde, ciclovias e programas de educação ambiental que transformaram hábitos da população ao longo de décadas.'
  },
  {
    id: 0, title: 'Embalagens: o problema invisível', cat: 'Consumo', read: '3 min', emoji: '📦', featured: false,
    body: 'A maior parte do plástico do oceano vem de embalagens descartáveis de uso único. Optar por produtos com embalagem reciclável ou refil pode reduzir em até 70% o volume de resíduos gerados por um domicílio ao longo de um ano.'
  },
  {
    id: 0, title: 'Como começar uma composteira em casa', cat: 'Reciclagem', read: '7 min', emoji: '🪱', featured: false,
    body: 'Compostagem doméstica: o que pode entrar (frutas, legumes, borra de café), o que não pode (carnes, laticínios, gorduras) e como evitar mau cheiro mantendo a umidade correta.'
  },
  {
    id: 0, title: 'Moda circular: o que é e como participar', cat: 'Consumo', read: '5 min', emoji: '👗', featured: false,
    body: 'Aluguel, troca e brechó: maneiras de renovar o guarda-roupa sem produzir uma peça nova. A indústria da moda é responsável por 10% das emissões globais de CO₂.'
  },
];

/* ---- Estado ---- */
let ARTICLES = [...ARTICLES_DEFAULT];
let currentFilter = 'Todos';
let currentArticle = null;

/* ---- Carrega artigos da API ---- */
async function carregarDicas() {
  try {
    const dicas = await api.dicas.listar();
    if (!dicas?.length) return;
    const artigos = dicas.filter(d => d.tempo_leitura);
    if (!artigos.length) return;
    ARTICLES = artigos.map(d => ({
      id: d.id,
      title: d.titulo,
      cat: d.categoria,
      read: d.tempo_leitura,
      emoji: d.emoji || '📄',
      body: d.descricao || '',
      featured: !!d.destaque,
    }));
  } catch {
    /* mantém ARTICLES_DEFAULT */
  }
}

/* ---- Render ---- */
function renderArticles() {
  const listaEl = document.getElementById('listaArtigos');
  const cardsMaisEl = document.getElementById('cardsMais');

  const list = currentFilter === 'Todos'
    ? ARTICLES
    : ARTICLES.filter(a => a.cat === currentFilter);

  const nonFeatured = list.filter(a => !a.featured);

  listaEl.innerHTML = nonFeatured.slice(0, 4).map(a => `
    <button class="item-artigo" data-id="${a.id}" data-title="${escHtml(a.title)}">
      <div class="item-icon">${escHtml(a.emoji)}</div>
      <div class="item-info">
        <div class="item-meta">${escHtml(a.cat)} <span>· ${escHtml(a.read)}</span></div>
        <div class="item-titulo">${escHtml(a.title)}</div>
      </div>
      <span class="item-seta">→</span>
    </button>
  `).join('');

  cardsMaisEl.innerHTML = list.slice(0, 3).map(a => `
    <button class="card-mais" data-id="${a.id}" data-title="${escHtml(a.title)}">
      <div class="card-mais-img">
        <div class="card-mais-img-badge">${escHtml(a.emoji)} ${escHtml(a.cat).toUpperCase()}</div>
      </div>
      <div class="card-mais-body">
        <div class="card-mais-meta">${escHtml(a.cat)} · ${escHtml(a.read)}</div>
        <div class="card-mais-titulo">${escHtml(a.title)}</div>
      </div>
    </button>
  `).join('');

  document.querySelectorAll('[data-id]').forEach(el => {
    el.addEventListener('click', () => {
      const article = ARTICLES.find(a =>
        String(a.id) === el.dataset.id && a.title === el.dataset.title
      );
      if (article) openArticle(article);
    });
  });
}

function openArticle(article) {
  currentArticle = article;
  document.getElementById('readerCat').textContent = `${article.cat.toUpperCase()} · ${article.read}`;
  document.getElementById('readerTitle').textContent = article.title;
  document.getElementById('readerEmoji').textContent = article.emoji;
  document.getElementById('readerBody').textContent = article.body;

  const btnSalvar = document.getElementById('btnSalvar');
  btnSalvar.textContent = '★ Salvar artigo';
  btnSalvar.disabled = false;

  document.getElementById('listagem').classList.add('hidden');
  document.getElementById('readerView').classList.add('visible');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Registra leitura no banco se logado e dica veio da API
  if (estaLogado() && article.id) {
    api.progresso.registrarLeitura(article.id).catch(() => { });
  }
}

function closeArticle() {
  currentArticle = null;
  document.getElementById('readerView').classList.remove('visible');
  document.getElementById('listagem').classList.remove('hidden');
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', async () => {
  await carregarDicas();
  renderArticles();

  // Filtros
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderArticles();
    });
  });

  // Card destaque
  document.getElementById('cardDestaque').addEventListener('click', () => {
    const featured = ARTICLES.find(a => a.featured) ?? ARTICLES[0];
    if (featured) openArticle(featured);
  });

  // Voltar
  document.getElementById('btnVoltar').addEventListener('click', closeArticle);

  // Salvar artigo
  document.getElementById('btnSalvar').addEventListener('click', async () => {
    if (!currentArticle) return;

    if (!estaLogado()) {
      const msg = document.getElementById('msgLogin');
      msg.textContent = '⚠ Faça login para salvar artigos nos favoritos.';
      clearTimeout(msg._t);
      msg._t = setTimeout(() => { msg.textContent = ''; }, 3500);
      return;
    }
    if (!currentArticle.id) {
      const msg = document.getElementById('msgLogin');
      msg.textContent = '⚠ Servidor offline. Inicie o servidor para salvar artigos.';
      clearTimeout(msg._t);
      msg._t = setTimeout(() => { msg.textContent = ''; }, 4000);
      return;
    }

    const btn = document.getElementById('btnSalvar');
    btn.disabled = true;
    try {
      await api.favoritos.adicionar(currentArticle.id);
      btn.textContent = '★ Salvo nos favoritos!';
      setTimeout(() => {
        btn.textContent = '★ Salvar artigo';
        btn.disabled = false;
      }, 2500);
    } catch (err) {
      btn.textContent = err.message.includes('409') ? '★ Já nos favoritos' : '★ Salvar artigo';
      btn.disabled = false;
    }
  });
});