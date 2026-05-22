const FAVORITES_DEFAULT = [
  { id: null, cat: 'Roupas',      title: 'Regra dos 30 usos',     body: 'Antes de comprar, pergunte: vou usar isso mais de 30 vezes?',  when: 'Salvo hoje' },
  { id: null, cat: 'Alimentos',   title: 'Planeje as refeições',  body: 'Planeje a semana antes de comprar — evita desperdício.',        when: 'Salvo ontem' },
  { id: null, cat: 'Eletrônicos', title: 'Descarte correto',      body: 'Nunca jogue pilha ou bateria no lixo comum.',                  when: 'Salvo há 2 dias' },
  { id: null, cat: 'Embalagens',  title: 'Sacolas reutilizáveis', body: 'Substitua sacolinhas plásticas por sacolas reutilizáveis.',     when: 'Salvo há 3 dias' },
  { id: null, cat: 'Alimentos',   title: 'Faça compostagem',      body: 'Restos orgânicos viram adubo para suas plantas.',              when: 'Salvo há 5 dias' },
];

const CAT_COLORS = {
  'Roupas':      { bg: '#FEF0E1', ink: '#854F0B' },
  'Alimentos':   { bg: '#E8F8EF', ink: '#1A6B2E' },
  'Eletrônicos': { bg: '#EEEDFE', ink: '#534AB7' },
  'Embalagens':  { bg: '#FDEAEA', ink: '#A32D2D' },
  'Reciclagem':  { bg: '#E8F8EF', ink: '#1A6B2E' },
  'Consumo':     { bg: '#FAEEDA', ink: '#633806' },
  'Cidades':     { bg: '#EAF3DE', ink: '#1A4D20' },
};

const STORAGE_KEY = 'reusofacil_favoritos';

let favorites  = [];
let useApi     = false;
let currentFilter = 'Todos';

/* ---- Helpers ---- */
function formatarData(isoString) {
  const diff = Date.now() - new Date(isoString).getTime();
  const dias = Math.floor(diff / 86400000);
  if (dias === 0) return 'Salvo hoje';
  if (dias === 1) return 'Salvo ontem';
  return `Salvo há ${dias} dias`;
}

/* ---- Carrega favoritos ---- */
async function carregarFavoritos() {
  if (estaLogado()) {
    try {
      const dados = await api.favoritos.listar();
      favorites = dados.map(d => ({
        id:    d.id,
        cat:   d.categoria,
        title: d.titulo,
        body:  d.descricao,
        when:  formatarData(d.salvo_em),
      }));
      useApi = true;
      return;
    } catch {
      /* fallback para localStorage */
    }
  }
  const raw = localStorage.getItem(STORAGE_KEY);
  favorites = JSON.parse(raw || 'null') ?? [...FAVORITES_DEFAULT];
  useApi = false;
}

async function removerFavorito(id) {
  if (useApi) {
    try {
      await api.favoritos.remover(id);
    } catch { return; }
    favorites = favorites.filter(f => f.id !== id);
  } else {
    favorites = favorites.filter(f => f.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }
  render();
}

/* ---- Render ---- */
function render() {
  const grid = document.getElementById('favGrid');
  const list = currentFilter === 'Todos'
    ? favorites
    : favorites.filter(f => f.cat === currentFilter);

  updateFilterLabel();

  if (list.length === 0) {
    grid.innerHTML = `<div class="fav-empty">Nenhum favorito${currentFilter !== 'Todos' ? ` em "${currentFilter}"` : ' ainda'}.</div>`;
    return;
  }

  grid.innerHTML = list.map((it, i) => {
    const c = CAT_COLORS[it.cat] ?? CAT_COLORS['Alimentos'];
    return `
      <div class="fav-card pop" style="animation-delay:${i * 40}ms">
        <span class="fav-cat-badge" style="background:${c.bg};color:${c.ink}">${it.cat}</span>
        <h3 class="fav-title">${it.title}</h3>
        <p class="fav-body">${it.body}</p>
        <div class="fav-footer">
          <span class="fav-when">${it.when}</span>
          <button class="btn-remover" data-id="${it.id}" title="Remover dos favoritos">♥</button>
        </div>
      </div>`;
  }).join('');
}

function updateFilterLabel() {
  const btn = document.querySelector('[data-filter="Todos"]');
  if (btn) btn.textContent = `Todos (${favorites.length})`;
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', async () => {
  await carregarFavoritos();
  render();

  document.querySelector('.filter-bar').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    currentFilter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });

  document.getElementById('favGrid').addEventListener('click', e => {
    const btn = e.target.closest('.btn-remover');
    if (btn) removerFavorito(Number(btn.dataset.id) || btn.dataset.id);
  });
});
