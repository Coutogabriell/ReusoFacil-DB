const ACHIEVEMENTS = [
  { letter: 'I', name: 'Iniciante verde', desc: 'Leu sua 1ª dica',       unlocked: true  },
  { letter: 'R', name: 'Reciclador',      desc: 'Salvou 5 dicas',        unlocked: true  },
  { letter: 'C', name: 'Consciente',      desc: 'Explorou 3 categorias', unlocked: true  },
  { letter: '?', name: 'Mapeador',        desc: 'Visite 3 ecopontos',    unlocked: false },
  { letter: '?', name: 'Embaixador',      desc: 'Convide 2 amigos',      unlocked: false },
  { letter: '?', name: 'Mestre verde',    desc: 'Leia 25 dicas',         unlocked: false },
];

/* ---- Render KPIs ---- */
function renderKpis(dados) {
  const kpis = [
    { n: String(dados.pontos),          label: 'Pontos acumulados' },
    { n: String(dados.dicas_lidas),     label: 'Dicas lidas' },
    { n: String(dados.cats_exploradas), label: 'Categorias exploradas' },
    { n: String(dados.favoritos),       label: 'Favoritos salvos' },
  ];
  document.getElementById('kpiGrid').innerHTML = kpis.map((k, i) => `
    <div class="kpi-card pop" style="animation-delay:${i * 50}ms">
      <div class="kpi-num">${k.n}</div>
      <div class="kpi-label">${k.label}</div>
    </div>`).join('');
}

/* ---- Render conquistas ---- */
function renderAchievements(dicasLidas = 0, favoritos = 0) {
  // Desbloqueia conquistas com base nos dados reais
  const conquistas = [
    { letter: 'I', name: 'Iniciante verde', desc: 'Leu sua 1ª dica',       unlocked: dicasLidas >= 1  },
    { letter: 'R', name: 'Reciclador',      desc: 'Salvou 5 dicas',        unlocked: favoritos  >= 5  },
    { letter: 'C', name: 'Consciente',      desc: 'Explorou 3 categorias', unlocked: false            },
    { letter: '?', name: 'Mapeador',        desc: 'Visite 3 ecopontos',    unlocked: false            },
    { letter: '?', name: 'Embaixador',      desc: 'Convide 2 amigos',      unlocked: false            },
    { letter: '?', name: 'Mestre verde',    desc: 'Leia 25 dicas',         unlocked: dicasLidas >= 25 },
  ];
  document.getElementById('conquistas').innerHTML = conquistas.map(a => `
    <div class="conquista-card${a.unlocked ? '' : ' locked'}">
      <div class="conquista-icon${a.unlocked ? ' unlocked' : ''}">${a.letter}</div>
      <div class="conquista-name">${a.unlocked ? a.name : 'Bloqueada'}</div>
      <div class="conquista-desc">${a.desc}</div>
    </div>`).join('');
}

/* ---- Render atividade (placeholder enquanto não há tabela de atividade) ---- */
function renderActivity() {
  const ACTIVITY = [
    { txt: 'Continue lendo dicas para acumular pontos', pts: 20 },
    { txt: 'Salve dicas nos favoritos',                 pts: 10 },
    { txt: 'Explore novas categorias',                  pts: 30 },
  ];
  document.getElementById('atividade').innerHTML = ACTIVITY.map((a, i) => `
    <div class="atividade-item${i < ACTIVITY.length - 1 ? ' has-border' : ''}">
      <span class="atividade-dot"></span>
      <span class="atividade-txt">${a.txt}</span>
      <span class="atividade-pts">+${a.pts} pts</span>
    </div>`).join('');
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', async () => {
  let dados = { pontos: 0, dicas_lidas: 0, cats_exploradas: 0, favoritos: 0 };

  if (estaLogado()) {
    try {
      dados = await api.progresso.buscar();
    } catch { /* mantém zeros */ }
  }

  renderKpis(dados);
  renderAchievements(dados.dicas_lidas, dados.favoritos);
  renderActivity();
});
