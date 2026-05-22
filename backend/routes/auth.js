const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Usuario = require('../models/Usuario');

const SECRET = process.env.JWT_SECRET;
if (!SECRET) throw new Error('JWT_SECRET não definido no .env');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TOKEN_TTL = '7d';

const DUMMY_HASH = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy';

function gerarToken(id, email) {
  return jwt.sign({ id, email }, SECRET, { expiresIn: TOKEN_TTL });
}

function formatarUsuario({ id, nome, email }) {
  return { id, nome, email };
}

function validarCadastro(nome, email, senha) {
  if (!nome || !email || !senha) return 'Preencha todos os campos.';
  if (nome.length > 100) return 'Nome muito longo (máx. 100 caracteres).';
  if (!EMAIL_RE.test(email)) return 'E-mail inválido.';
  if (email.length > 150) return 'E-mail muito longo.';
  if (senha.length < 8) return 'A senha deve ter no mínimo 8 caracteres.';
  if (senha.length > 128) return 'Senha muito longa.';
  return null;
}

function validarLogin(email, senha) {
  if (!email || !senha) return 'Preencha todos os campos.';
  return null;
}

router.post('/cadastro', async (req, res) => {
  const nome = req.body?.nome?.trim() ?? '';
  const email = req.body?.email?.trim() ?? '';
  const senha = req.body?.senha ?? '';

  const erro = validarCadastro(nome, email, senha);
  if (erro) return res.status(400).json({ erro });

  try {
    const existente = await Usuario.buscarPorEmail(email);
    if (existente) return res.status(409).json({ erro: 'E-mail já cadastrado.' });

    const id = await Usuario.criar({ nome, email, senha });
    const token = gerarToken(id, email);

    res.status(201).json({ token, usuario: formatarUsuario({ id, nome, email }) });
  } catch (err) {
    console.error('[cadastro]', err.message);
    res.status(500).json({ erro: 'Erro ao cadastrar usuário.' });
  }
});

router.post('/login', async (req, res) => {
  const email = req.body?.email?.trim() ?? '';
  const senha = req.body?.senha ?? '';

  const erro = validarLogin(email, senha);
  if (erro) return res.status(400).json({ erro });

  try {
    const usuario = await Usuario.buscarPorEmail(email);
    const hashComparar = usuario?.senha ?? DUMMY_HASH;
    const senhaCorreta = await bcrypt.compare(senha, hashComparar);

    if (!usuario || !senhaCorreta) {
      return res.status(401).json({ erro: 'E-mail ou senha incorretos.' });
    }

    const token = gerarToken(usuario.id, usuario.email);
    res.json({ token, usuario: formatarUsuario(usuario) });
  } catch (err) {
    console.error('[login]', err.message);
    res.status(500).json({ erro: 'Erro ao fazer login.' });
  }
});

module.exports = router;
