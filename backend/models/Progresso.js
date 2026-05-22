const db = require('../config/database');

const Progresso = {
  async buscar(usuario_id) {
    const [[prog]] = await db.query(
      'SELECT * FROM progresso WHERE usuario_id = ?',
      [usuario_id]
    );
    const [[{ lidas }]] = await db.query(
      'SELECT COUNT(*) AS lidas FROM leituras WHERE usuario_id = ?',
      [usuario_id]
    );
    const [[{ favs }]] = await db.query(
      'SELECT COUNT(*) AS favs FROM favoritos WHERE usuario_id = ?',
      [usuario_id]
    );
    return {
      pontos:          prog?.pontos          ?? 0,
      dicas_lidas:     Number(lidas),
      cats_exploradas: prog?.cats_exploradas ?? 0,
      favoritos:       Number(favs),
    };
  },

  async registrarLeitura(usuario_id, dica_id) {
    const [result] = await db.query(
      'INSERT IGNORE INTO leituras (usuario_id, dica_id) VALUES (?, ?)',
      [usuario_id, dica_id]
    );
    if (result.affectedRows > 0) {
      await db.query(`
        INSERT INTO progresso (usuario_id, pontos, dicas_lidas)
        VALUES (?, 20, 1)
        ON DUPLICATE KEY UPDATE
          pontos      = pontos + 20,
          dicas_lidas = dicas_lidas + 1
      `, [usuario_id]);
    }
  },

  async registrarFavorito(usuario_id) {
    await db.query(`
      INSERT INTO progresso (usuario_id, pontos)
      VALUES (?, 10)
      ON DUPLICATE KEY UPDATE pontos = pontos + 10
    `, [usuario_id]);
  },
};

module.exports = Progresso;
