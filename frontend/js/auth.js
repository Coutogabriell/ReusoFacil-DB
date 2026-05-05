const API_URL = 'http://localhost:3000/api/auth';
const TOKEN_KEY = 'token';
const USUARIO_KEY = 'usuario';

async function _post(endpoint, body) {
  const res = await fetch(`${API_URL}/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return res.json();
}

function cadastrar({ nome, email, senha }) {
  return _post('cadastro', { nome, email, senha });
}

function login({ email, senha }) {
  return _post('login', { email, senha });
}

function salvarSessao(token, usuario, lembrar = true) {
  const storage = lembrar ? localStorage : sessionStorage;
  storage.setItem(TOKEN_KEY, token);
  storage.setItem(USUARIO_KEY, JSON.stringify(usuario));
}

function _getStorage() {
  return localStorage.getItem(TOKEN_KEY) ? localStorage : sessionStorage;
}

function obterToken() {
  return _getStorage().getItem(TOKEN_KEY);
}

function obterUsuario() {
  try {
    const raw = _getStorage().getItem(USUARIO_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function encerrarSessao() {
  [localStorage, sessionStorage].forEach(s => {
    s.removeItem(TOKEN_KEY);
    s.removeItem(USUARIO_KEY);
  });
}

function estaLogado() {
  return !!(localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY));
}
