(function () {
  const PONTOS = [
    {
      id: 'central', name: 'Ecoponto Central',   dist: '0,8 km', emoji: '🏛',
      mats: 'Eletrônicos · Vidro',     x: 410, y: 270, status: 'open',
      hours: 'Aberto · fecha 18h',     addr: 'R. das Flores, 120 — Centro'
    },
    {
      id: 'verde',   name: 'Cooperativa Verde',   dist: '1,2 km', emoji: '🌿',
      mats: 'Plástico · Papel',        x: 175, y: 138, status: 'open',
      hours: 'Aberto · fecha 20h',     addr: 'Av. Brasil, 870 — Jardim Verde'
    },
    {
      id: 'norte',   name: 'Ecoestação Norte',    dist: '2,0 km', emoji: '🏭',
      mats: 'Todos os materiais',      x: 600, y: 110, status: 'open',
      hours: 'Aberto · fecha 17h',     addr: 'R. Norte, 45 — Vila Nova'
    },
    {
      id: 'sul',     name: 'Ponto Prefeitura',    dist: '2,4 km', emoji: '♻',
      mats: 'Plástico · Orgânicos',    x: 600, y: 248, status: 'soon',
      hours: 'Fecha em 30 min',        addr: 'Praça Cívica — Sul'
    },
    {
      id: 'leste',   name: 'Eco-Hub Leste',       dist: '3,1 km', emoji: '🌱',
      mats: 'Têxtil · Eletrônicos',    x: 720, y: 360, status: 'open',
      hours: 'Aberto · fecha 19h',     addr: 'R. das Palmeiras, 22 — Leste'
    },
  ];

  const SVG_NS = 'http://www.w3.org/2000/svg';

  let selectedId = 'central';
  let query      = '';
  let filtro     = 'todos';

  const elSearch    = document.getElementById('mapaSearch');
  const elMarkers   = document.getElementById('mapMarkers');
  const elDetail    = document.getElementById('mapaDetailCard');
  const elList      = document.getElementById('mapaPointList');
  const elEmpty     = document.getElementById('mapaEmpty');
  const filterBtns  = document.querySelectorAll('.filter-btn');

  function getVisiveis() {
    const q = query.toLowerCase();
    return PONTOS.filter(p => {
      if (q && !p.name.toLowerCase().includes(q) && !p.addr.toLowerCase().includes(q)) return false;
      if (filtro === 'todos') return true;
      return p.mats.toLowerCase().includes(filtro);
    });
  }

  function renderMarcadores() {
    const visivelIds = new Set(getVisiveis().map(p => p.id));
    elMarkers.innerHTML = '';

    PONTOS.forEach(p => {
      const ativo   = p.id === selectedId;
      const visivel = visivelIds.has(p.id);

      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', ['map-marker', ativo && 'active', !visivel && 'dimmed'].filter(Boolean).join(' '));

      const circulo = document.createElementNS(SVG_NS, 'circle');
      circulo.setAttribute('cx', p.x);
      circulo.setAttribute('cy', p.y);
      circulo.setAttribute('r', 22);
      circulo.setAttribute('fill', ativo ? '#145C25' : '#1A6B2E');
      circulo.setAttribute('stroke', '#fff');
      circulo.setAttribute('stroke-width', 3);

      const emoji = document.createElementNS(SVG_NS, 'text');
      emoji.setAttribute('x', p.x);
      emoji.setAttribute('y', p.y + 7);
      emoji.setAttribute('text-anchor', 'middle');
      emoji.setAttribute('font-size', '18');
      emoji.setAttribute('style', 'pointer-events:none; user-select:none;');
      emoji.textContent = p.emoji;

      g.appendChild(circulo);
      g.appendChild(emoji);
      g.addEventListener('click', () => selecionar(p.id));
      elMarkers.appendChild(g);
    });
  }

  function renderDetalhe() {
    const p = PONTOS.find(pt => pt.id === selectedId) || PONTOS[0];
    elDetail.innerHTML = `
      <div class="mapa-detail-header">
        <div>
          <p class="mapa-detail-name">${p.name}</p>
          <p class="mapa-detail-addr">${p.addr}</p>
        </div>
        <span class="mapa-status-badge ${p.status}">${p.hours}</span>
      </div>
      <p class="mapa-detail-mats">${p.mats}</p>
      <div class="mapa-detail-actions">
        <button class="btn-como-chegar">Como chegar</button>
        <button class="btn-salvar-ponto">Salvar</button>
      </div>
    `;
  }

  function renderLista() {
    const visiveis = getVisiveis();
    const outros   = visiveis.filter(p => p.id !== selectedId);

    elList.innerHTML = '';

    if (visiveis.length === 0) {
      elEmpty.style.display = 'block';
      return;
    }
    elEmpty.style.display = 'none';

    outros.forEach(p => {
      const btn = document.createElement('button');
      btn.className = 'mapa-point-item';
      btn.innerHTML = `
        <div class="mapa-point-icon">${p.emoji}</div>
        <div class="mapa-point-info">
          <p class="mapa-point-name">${p.name}</p>
          <p class="mapa-point-mats">${p.mats}</p>
        </div>
        <span class="mapa-point-dist">${p.dist}</span>
      `;
      btn.addEventListener('click', () => selecionar(p.id));
      elList.appendChild(btn);
    });
  }

  function render() {
    renderMarcadores();
    renderDetalhe();
    renderLista();
  }

  function selecionar(id) {
    selectedId = id;
    render();
  }

  elSearch.addEventListener('input', function () {
    query = this.value;
    render();
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      filtro = this.dataset.filter;
      render();
    });
  });

  render();
})();
