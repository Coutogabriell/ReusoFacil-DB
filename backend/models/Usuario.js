const db = require('../config/database');
const bcrypt = require('bcryptjs');

const Usuario = {
  async criar({ nome, email, senha }) {
    const hash = await bcrypt.hash(senha, 10);
    const [result] = await db.execute(
      'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
      [nome, email, hash]
    );
    return result.insertId;
  },

  async buscarPorEmail(email) {
    const [rows] = await db.execute(
      'SELECT id, nome, email, senha FROM usuarios WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  }
};

module.exports = Usuario;
