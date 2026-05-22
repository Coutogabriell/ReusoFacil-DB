const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Favorito = require('../models/Favorito');
const Progresso = require('../models/Progresso');

router.use(auth);

router.get('/', async (req, res) => {
  try {
    const lista = await Favorito.listarDoUsuario(req.usuario.id);
    res.json(lista);
  } catch (err) {
    console.error('[favoritos/listar]', err.message);
    res.status(500).json({ erro: 'Erro ao buscar favoritos.' });
  }
});

router.post('/', async (req, res) => {
  const dica_id = Number(req.body?.dica_id);
  if (!Number.isInteger(dica_id) || dica_id <= 0)
    return res.status(400).json({ erro: 'dica_id inválido.' });
  try {
    const adicionado = await Favorito.adicionar(req.usuario.id, dica_id);
    if (!adicionado) return res.status(409).json({ erro: 'Já está nos favoritos.' });
    await Progresso.registrarFavorito(req.usuario.id);
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error('[favoritos/adicionar]', err.message);
    res.status(500).json({ erro: 'Erro ao salvar favorito.' });
  }
});

router.delete('/:dica_id', async (req, res) => {
  const dica_id = Number(req.params.dica_id);
  if (!Number.isInteger(dica_id) || dica_id <= 0)
    return res.status(400).json({ erro: 'dica_id inválido.' });
  try {
    await Favorito.remover(req.usuario.id, dica_id);
    res.json({ ok: true });
  } catch (err) {
    console.error('[favoritos/remover]', err.message);
    res.status(500).json({ erro: 'Erro ao remover favorito.' });
  }
});

module.exports = router;