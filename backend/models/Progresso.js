const db = require('../config/database');

const adicionarPontos = (usuario_id, pontos) =>
  db.query(
    'INSERT INTO progresso (usuario_id, pontos) VALUES (?, ?) ON DUPLICATE KEY UPDATE pontos = pontos + ?',
    [usuario_id, pontos, pontos]
  );

const Progresso = {
  async buscar(usuario_id) {
    const [[row]] = await db.query(`
      SELECT
        COALESCE(MAX(p.pontos), 0) AS pontos,
        COUNT(DISTINCT l.dica_id)  AS dicas_lidas,
        COUNT(DISTINCT fv.id)      AS favoritos
      FROM (SELECT ? AS uid) base
      LEFT JOIN progresso p  ON p.usuario_id  = base.uid
      LEFT JOIN leituras  l  ON l.usuario_id  = base.uid
      LEFT JOIN favoritos fv ON fv.usuario_id = base.uid
    `, [usuario_id]);

    const [[[{ total_dicas }]], [catRows]] = await Promise.all([
      db.query('SELECT COUNT(*) AS total_dicas FROM dicas'),
      db.query('SELECT categoria_id FROM categorias_visitadas WHERE usuario_id = ?', [usuario_id])
        .catch(() => [[]]),
    ]);

    const categorias_ids = catRows.map(r => r.categoria_id);
    return {
      pontos:          Number(row.pontos),
      dicas_lidas:     Number(row.dicas_lidas),
      cats_exploradas: categorias_ids.length,
      favoritos:       Number(row.favoritos),
      total_dicas:     Number(total_dicas),
      categorias_ids,
    };
  },

  async listarLidas(usuario_id) {
    const [rows] = await db.query(
      'SELECT dica_id FROM leituras WHERE usuario_id = ?',
      [usuario_id]
    );
    return rows.map(r => r.dica_id);
  },

  async registrarCategoria(usuario_id, categoria_id) {
    await db.query(
      'INSERT IGNORE INTO categorias_visitadas (usuario_id, categoria_id) VALUES (?, ?)',
      [usuario_id, categoria_id]
    );
  },

  async atividade(usuario_id) {
    const [[favRows], [leitRows]] = await Promise.all([
      db.query(`
        SELECT 'favorito' AS tipo, d.titulo, c.nome AS categoria, f.criado_em AS quando
        FROM favoritos f
        JOIN dicas d ON d.id = f.dica_id
        JOIN categorias c ON c.id = d.categoria_id
        WHERE f.usuario_id = ?
        ORDER BY f.criado_em DESC
        LIMIT 5
      `, [usuario_id]),
      db.query(`
        SELECT 'leitura' AS tipo, d.titulo, c.nome AS categoria, l.lido_em AS quando
        FROM leituras l
        JOIN dicas d ON d.id = l.dica_id
        JOIN categorias c ON c.id = d.categoria_id
        WHERE l.usuario_id = ?
        ORDER BY l.lido_em DESC
        LIMIT 5
      `, [usuario_id]),
    ]);

    return [...favRows, ...leitRows]
      .sort((a, b) => new Date(b.quando) - new Date(a.quando))
      .slice(0, 5);
  },

  async registrarLeitura(usuario_id, dica_id) {
    const [result] = await db.query(
      'INSERT IGNORE INTO leituras (usuario_id, dica_id) VALUES (?, ?)',
      [usuario_id, dica_id]
    );
    if (result.affectedRows > 0) await adicionarPontos(usuario_id, 20);
  },

  async registrarFavorito(usuario_id) {
    await adicionarPontos(usuario_id, 10);
  },
};

module.exports = Progresso;
