const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Progresso = require('../models/Progresso');

router.use(auth);

router.get('/', async (req, res) => {
  try {
    const prog = await Progresso.buscar(req.usuario.id);
    res.json(prog);
  } catch (err) {
    console.error('[progresso/buscar]', err.message);
    res.status(500).json({ erro: 'Erro ao buscar progresso.' });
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

module.exports = router;
