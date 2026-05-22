const KPI_DATA = [
  { n: '320', label: 'Pontos acumulados' },
  { n: '12',  label: 'Dicas lidas' },
  { n: '3',   label: 'Categorias exploradas' },
  { n: '5',   label: 'Favoritos salvos' },
];

const ACHIEVEMENTS = [
  { letter: 'I', name: 'Iniciante verde', desc: 'Leu sua 1ª dica',         unlocked: true },
  { letter: 'R', name: 'Reciclador',      desc: 'Salvou 5 dicas',          unlocked: true },
  { letter: 'C', name: 'Consciente',      desc: 'Explorou 3 categorias',   unlocked: true },
  { letter: '?', name: 'Mapeador',        desc: 'Visite 3 ecopontos',      unlocked: false },
  { letter: '?', name: 'Embaixador',      desc: 'Convide 2 amigos',        unlocked: false },
  { letter: '?', name: 'Mestre verde',    desc: 'Leia 25 dicas',           unlocked: false },
];

const ACTIVITY = [
  { txt: 'Leu "Regra dos 30 usos" — Roupas',  pts: 20 },
  { txt: 'Explorou categoria Alimentos',       pts: 30 },
  { txt: 'Salvou dica nos favoritos',          pts: 10 },
  { txt: 'Leu artigo sobre lixo eletrônico',   pts: 20 },
];

function renderKpis() {
  document.getElementById('kpiGrid').innerHTML = KPI_DATA.map((k, i) => `
    <div class="kpi-card pop" style="animation-delay:${i * 50}ms">
      <div class="kpi-num">${k.n}</div>
      <div class="kpi-label">${k.label}</div>
    </div>`).join('');
}

function renderAchievements() {
  document.getElementById('conquistas').innerHTML = ACHIEVEMENTS.map(a => `
    <div class="conquista-card${a.unlocked ? '' : ' locked'}">
      <div class="conquista-icon${a.unlocked ? ' unlocked' : ''}">${a.letter}</div>
      <div class="conquista-name">${a.unlocked ? a.name : 'Bloqueada'}</div>
      <div class="conquista-desc">${a.desc}</div>
    </div>`).join('');
}

function renderActivity() {
  document.getElementById('atividade').innerHTML = ACTIVITY.map((a, i) => `
    <div class="atividade-item${i < ACTIVITY.length - 1 ? ' has-border' : ''}">
      <span class="atividade-dot"></span>
      <span class="atividade-txt">${a.txt}</span>
      <span class="atividade-pts">+${a.pts} pts</span>
    </div>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderKpis();
  renderAchievements();
  renderActivity();
});
