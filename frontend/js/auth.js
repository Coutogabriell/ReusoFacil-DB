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

function salvarSessao(token, usuario, lembrar = true) {
  const storage = lembrar ? localStorage : sessionStorage;
  storage.setItem('token', token);
  storage.setItem('usuario', JSON.stringify(usuario));
}

function _getStorage() {
  return localStorage.getItem('token') ? localStorage : sessionStorage;
}

function obterToken() {
  return _getStorage().getItem('token');
}

function obterUsuario() {
  const u = _getStorage().getItem('usuario');
  return u ? JSON.parse(u) : null;
}

function encerrarSessao() {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
  sessionStorage.removeItem('token');
  sessionStorage.removeItem('usuario');
}

function estaLogado() {
  return !!(localStorage.getItem('token') || sessionStorage.getItem('token'));
}
