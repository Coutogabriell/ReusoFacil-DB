const db = require('../config/database');

const Artigo = {
  async listar() {
    const [rows] = await db.query(`
      SELECT d.*, c.nome AS categoria
      FROM dicas d
      JOIN categorias c ON c.id = d.categoria_id
      WHERE d.destaque = 1
      ORDER BY d.id ASC
    `);
    return rows;
  },

  async buscarPorId(id) {
    const [[row]] = await db.query(`
      SELECT d.*, c.nome AS categoria
      FROM dicas d
      JOIN categorias c ON c.id = d.categoria_id
      WHERE d.id = ? AND d.destaque = 1
    `, [id]);
    return row ?? null;
  },

  async buscarPorCategoria(categoria_id) {
    const [rows] = await db.query(`
      SELECT d.*, c.nome AS categoria
      FROM dicas d
      JOIN categorias c ON c.id = d.categoria_id
      WHERE d.destaque = 1 AND d.categoria_id = ?
      ORDER BY d.id ASC
    `, [categoria_id]);
    return rows;
  },
};

module.exports = Artigo;
