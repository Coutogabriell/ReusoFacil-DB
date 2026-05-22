const FAVORITES_DEFAULT = [
  { id: 'f1', cat: 'Roupas',      title: 'Regra dos 30 usos',      body: 'Antes de comprar, pergunte: vou usar isso mais de 30 vezes?',         when: 'Salvo hoje' },
  { id: 'f2', cat: 'Alimentos',   title: 'Planeje as refeições',   body: 'Planeje a semana antes de comprar — evita desperdício.',               when: 'Salvo ontem' },
  { id: 'f3', cat: 'Eletrônicos', title: 'Descarte correto',       body: 'Nunca jogue pilha ou bateria no lixo comum.',                         when: 'Salvo há 2 dias' },
  { id: 'f4', cat: 'Embalagens',  title: 'Sacolas reutilizáveis',  body: 'Substitua sacolinhas plásticas por sacolas reutilizáveis.',            when: 'Salvo há 3 dias' },
  { id: 'f5', cat: 'Alimentos',   title: 'Faça compostagem',       body: 'Restos orgânicos viram adubo para suas plantas.',                     when: 'Salvo há 5 dias' },
];

const CAT_COLORS = {
  'Roupas':      { bg: '#FEF0E1', ink: '#854F0B' },
  'Alimentos':   { bg: '#E8F8EF', ink: '#1A6B2E' },
  'Eletrônicos': { bg: '#EEEDFE', ink: '#534AB7' },
  'Embalagens':  { bg: '#FDEAEA', ink: '#A32D2D' },
};

const STORAGE_KEY = 'reusofacil_favoritos';

let favorites = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') ?? [...FAVORITES_DEFAULT];
let currentFilter = 'Todos';

function saveFavorites() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

function removeFavorite(id) {
  favorites = favorites.filter(f => f.id !== id);
  saveFavorites();
  render();
}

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
  const todosBtn = document.querySelector('[data-filter="Todos"]');
  if (todosBtn) todosBtn.textContent = `Todos (${favorites.length})`;
}

function setupFilters() {
  document.querySelector('.filter-bar').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    currentFilter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });
}

function setupRemove() {
  document.getElementById('favGrid').addEventListener('click', e => {
    const btn = e.target.closest('.btn-remover');
    if (btn) removeFavorite(btn.dataset.id);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  render();
  setupFilters();
  setupRemove();
});
