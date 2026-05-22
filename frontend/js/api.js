const API_BASE = '/api';

async function _request(path, options = {}) {
  const token = typeof obterToken === 'function' ? obterToken() : null;
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(API_BASE + path, {
    ...options,
    headers: { ...headers, ...(options.headers ?? {}) },
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.erro || `Erro ${res.status}`);
  }
  return res.json();
}

const api = {
  dicas: {
    listar: (categoria_id) =>
      _request('/dicas' + (categoria_id ? `?categoria_id=${categoria_id}` : '')),
    buscar: (id) => _request(`/dicas/${id}`),
  },
  favoritos: {
    listar:    ()         => _request('/favoritos'),
    adicionar: (dica_id)  => _request('/favoritos', { method: 'POST', body: JSON.stringify({ dica_id }) }),
    remover:   (dica_id)  => _request(`/favoritos/${dica_id}`, { method: 'DELETE' }),
  },
  progresso: {
    buscar:           ()        => _request('/progresso'),
    registrarLeitura: (dica_id) => _request('/progresso/leitura', { method: 'POST', body: JSON.stringify({ dica_id }) }),
  },
};
