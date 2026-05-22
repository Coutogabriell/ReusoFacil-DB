const express = require('express');
const router = express.Router();
const Dica = require('../models/Dica');

router.get('/', async (req, res) => {
  try {
    const { categoria_id } = req.query;
    const dicas = categoria_id
      ? await Dica.buscarPorCategoria(Number(categoria_id))
      : await Dica.listar();
    res.json(dicas);
  } catch (err) {
    console.error('[dicas/listar]', err.message);
    res.status(500).json({ erro: 'Erro ao buscar dicas.' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const dica = await Dica.buscarPorId(Number(req.params.id));
    if (!dica) return res.status(404).json({ erro: 'Dica não encontrada.' });
    res.json(dica);
  } catch (err) {
    console.error('[dicas/buscar]', err.message);
    res.status(500).json({ erro: 'Erro ao buscar dica.' });
  }
});

module.exports = router;