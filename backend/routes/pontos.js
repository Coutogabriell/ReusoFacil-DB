const express = require('express');
const router = express.Router();
const Ponto = require('../models/Ponto');

router.get('/tipos', (_req, res) => {
  res.json(Ponto.listarTipos());
});

router.get('/tipos/:id', (req, res) => {
  const tipo = Ponto.buscarTipo(req.params.id);
  if (!tipo) return res.status(404).json({ erro: 'Tipo de coleta não encontrado.' });
  res.json(tipo);
});

module.exports = router;
