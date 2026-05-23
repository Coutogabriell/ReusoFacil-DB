const db = require('../config/database');

const Progresso = {
  async buscar(usuario_id) {
    const [[row]] = await db.query(`
      SELECT
        COALESCE(MAX(p.pontos), 0)          AS pontos,
        COALESCE(MAX(p.cats_exploradas), 0) AS cats_exploradas,
        COUNT(DISTINCT l.dica_id)           AS dicas_lidas,
        COUNT(DISTINCT fv.id)               AS favoritos
      FROM (SELECT ? AS uid) base
      LEFT JOIN progresso p  ON p.usuario_id  = base.uid
      LEFT JOIN leituras  l  ON l.usuario_id  = base.uid
      LEFT JOIN favoritos fv ON fv.usuario_id = base.uid
    `, [usuario_id]);
    return {
      pontos:          Number(row.pontos),
      dicas_lidas:     Number(row.dicas_lidas),
      cats_exploradas: Number(row.cats_exploradas),
      favoritos:       Number(row.favoritos),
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
