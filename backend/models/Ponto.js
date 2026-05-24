const TIPOS_COLETA = [
  { id: 'plastico',   label: 'Plástico',   emoji: '🧴', keyword: 'reciclagem plástico' },
  { id: 'vidro',      label: 'Vidro',      emoji: '🍶', keyword: 'reciclagem vidro' },
  { id: 'eletronico', label: 'Eletrônico', emoji: '💻', keyword: 'descarte eletrônico' },
  { id: 'organico',   label: 'Orgânico',   emoji: '🌿', keyword: 'compostagem orgânico' },
  { id: 'textil',     label: 'Têxtil',     emoji: '👕', keyword: 'doação roupas' },
];

const Ponto = {
  listarTipos() {
    return TIPOS_COLETA;
  },

  buscarTipo(id) {
    return TIPOS_COLETA.find(t => t.id === id) ?? null;
  },
};

module.exports = Ponto;
