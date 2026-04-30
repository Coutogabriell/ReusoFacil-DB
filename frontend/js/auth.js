const API_URL = 'http://localhost:3000/api/auth';

async function cadastrar({ nome, email, senha }) {
  const res = await fetch(`${API_URL}/cadastro`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, email, senha })
  });
  return res.json();
}

async function login({ email, senha }) {
  const res = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, senha })
  });
  return res.json();
}

function salvarSessao(token, usuario) {
  localStorage.setItem('token', token);
  localStorage.setItem('usuario', JSON.stringify(usuario));
}

function obterToken() {
  return localStorage.getItem('token');
}

function obterUsuario() {
  const u = localStorage.getItem('usuario');
  return u ? JSON.parse(u) : null;
}

function encerrarSessao() {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
}

function estaLogado() {
  return !!localStorage.getItem('token');
}
