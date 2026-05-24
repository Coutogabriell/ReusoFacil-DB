require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { erro: 'Muitas tentativas. Aguarde 15 minutos e tente novamente.' },
});

const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || 'http://localhost:3000,http://127.0.0.1:5500').split(',');

app.use(cors({
  origin: (origin, cb) => {
    if (!origin || ALLOWED_ORIGINS.includes(origin)) return cb(null, true);
    cb(new Error('Origem não permitida pelo CORS'));
  },
  methods: ['GET', 'POST', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.use('/api/auth', authLimiter, require('./routes/auth'));
app.use('/api/dicas', require('./routes/dicas'));
app.use('/api/favoritos', require('./routes/favoritos'));
app.use('/api/progresso', require('./routes/progresso'));
app.use('/api/usuarios', require('./routes/usuarios'));
app.use('/api/pontos', require('./routes/pontos'));

app.get('/api', (_req, res) => {
  res.json({ message: 'ReusoFácil API funcionando!' });
});

app.get('/api/config', (_req, res) => {
  res.json({ mapsKey: process.env.MAPS_API_KEY || '' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});