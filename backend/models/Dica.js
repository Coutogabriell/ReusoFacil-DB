const db = require('../config/database');

const Dica = {
  async listar() {
    const [rows] = await db.query(`
      SELECT d.*, c.nome AS categoria
      FROM dicas d
      JOIN categorias c ON c.id = d.categoria_id
      ORDER BY d.destaque DESC, d.id ASC
    `);
    return rows;
  },

  async buscarPorCategoria(categoria_id) {
    const [rows] = await db.query(`
      SELECT d.*, c.nome AS categoria
      FROM dicas d
      JOIN categorias c ON c.id = d.categoria_id
      WHERE d.categoria_id = ?
      ORDER BY d.id ASC
    `, [categoria_id]);
    return rows;
  },

  async buscarPorId(id) {
    const [[row]] = await db.query(`
      SELECT d.*, c.nome AS categoria
      FROM dicas d
      JOIN categorias c ON c.id = d.categoria_id
      WHERE d.id = ?
    `, [id]);
    return row ?? null;
  },
};

module.exports = Dica;
