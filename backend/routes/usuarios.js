const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const auth = require('../middleware/auth');
const db = require('../config/database');

router.use(auth);

router.get('/me', async (req, res) => {
  try {
    const [[usuario]] = await db.execute(
      'SELECT id, nome, email, criado_em FROM usuarios WHERE id = ?',
      [req.usuario.id]
    );
    if (!usuario) return res.status(404).json({ erro: 'Usuário não encontrado.' });
    res.json(usuario);
  } catch (err) {
    console.error('[usuarios/me]', err.message);
    res.status(500).json({ erro: 'Erro ao buscar perfil.' });
  }
});

router.put('/me', async (req, res) => {
  const nome = req.body?.nome?.trim() ?? '';
  if (!nome) return res.status(400).json({ erro: 'Nome é obrigatório.' });
  if (nome.length > 100) return res.status(400).json({ erro: 'Nome muito longo (máx. 100 caracteres).' });

  try {
    await db.execute(
      'UPDATE usuarios SET nome = ? WHERE id = ?',
      [nome, req.usuario.id]
    );
    res.json({ ok: true, nome });
  } catch (err) {
    console.error('[usuarios/atualizar]', err.message);
    res.status(500).json({ erro: 'Erro ao atualizar perfil.' });
  }
});

router.delete('/me', async (req, res) => {
  const senha = req.body?.senha ?? '';
  if (!senha) return res.status(400).json({ erro: 'Informe a senha para confirmar a exclusão.' });

  try {
    const [[usuario]] = await db.execute(
      'SELECT senha FROM usuarios WHERE id = ?',
      [req.usuario.id]
    );
    if (!usuario) return res.status(404).json({ erro: 'Usuário não encontrado.' });

    const senhaCorreta = await bcrypt.compare(senha, usuario.senha);
    if (!senhaCorreta) return res.status(401).json({ erro: 'Senha incorreta.' });

    await db.execute('DELETE FROM usuarios WHERE id = ?', [req.usuario.id]);
    res.json({ ok: true });
  } catch (err) {
    console.error('[usuarios/deletar]', err.message);
    res.status(500).json({ erro: 'Erro ao deletar conta.' });
  }
});

module.exports = router;
