const db = require('../config/database');

const Favorito = {
  async listarDoUsuario(usuario_id) {
    const [rows] = await db.query(`
      SELECT d.*, c.nome AS categoria, f.criado_em AS salvo_em
      FROM favoritos f
      JOIN dicas d ON d.id = f.dica_id
      JOIN categorias c ON c.id = d.categoria_id
      WHERE f.usuario_id = ?
      ORDER BY f.criado_em DESC
    `, [usuario_id]);
    return rows;
  },

  async adicionar(usuario_id, dica_id) {
    const [result] = await db.query(
      'INSERT IGNORE INTO favoritos (usuario_id, dica_id) VALUES (?, ?)',
      [usuario_id, dica_id]
    );
    return result.affectedRows > 0;
  },

  async remover(usuario_id, dica_id) {
    await db.query(
      'DELETE FROM favoritos WHERE usuario_id = ? AND dica_id = ?',
      [usuario_id, dica_id]
    );
  },
};

module.exports = Favorito;
