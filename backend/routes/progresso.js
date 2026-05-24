const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Progresso = require('../models/Progresso');

router.use(auth);

router.get('/', async (req, res) => {
  try {
    res.json(await Progresso.buscar(req.usuario.id));
  } catch (err) {
    console.error('[progresso/buscar]', err.message);
    res.status(500).json({ erro: 'Erro ao buscar progresso.' });
  }
});

router.get('/lidas', async (req, res) => {
  try {
    res.json(await Progresso.listarLidas(req.usuario.id));
  } catch (err) {
    console.error('[progresso/lidas]', err.message);
    res.status(500).json({ erro: 'Erro ao buscar leituras.' });
  }
});

router.get('/atividade', async (req, res) => {
  try {
    res.json(await Progresso.atividade(req.usuario.id));
  } catch (err) {
    console.error('[progresso/atividade]', err.message);
    res.status(500).json({ erro: 'Erro ao buscar atividade.' });
  }
});

router.post('/leitura', async (req, res) => {
  const dica_id = Number(req.body?.dica_id);
  if (!Number.isInteger(dica_id) || dica_id <= 0)
    return res.status(400).json({ erro: 'dica_id inválido.' });
  try {
    await Progresso.registrarLeitura(req.usuario.id, dica_id);
    res.json({ ok: true });
  } catch (err) {
    console.error('[progresso/leitura]', err.message);
    res.status(500).json({ erro: 'Erro ao registrar leitura.' });
  }
});

router.post('/categoria', async (req, res) => {
  const categoria_id = Number(req.body?.categoria_id);
  if (!Number.isInteger(categoria_id) || categoria_id <= 0)
    return res.status(400).json({ erro: 'categoria_id inválido.' });
  try {
    await Progresso.registrarCategoria(req.usuario.id, categoria_id);
    res.json({ ok: true });
  } catch (err) {
    console.error('[progresso/categoria]', err.message);
    res.status(500).json({ erro: 'Erro ao registrar categoria.' });
  }
});

module.exports = router;
