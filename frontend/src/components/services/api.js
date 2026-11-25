const BASE_URL = process.env.REACT_APP_API_URL || '/api';

async function request(endpoint, options = {}) {
  const normalizedBase = BASE_URL.replace(/\/+$/, '');
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;

  const res = await fetch(`${normalizedBase}${normalizedEndpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || `Request failed with status ${res.status}`);
  }

  return res.json();
}

export const getItems = () => request('/items');
export const createItem = (data) => request('/items', { method: 'POST', body: JSON.stringify(data) });
export const updateItem = (id, data) => request(`/items/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteItem = (id) => request(`/items/${id}`, { method: 'DELETE' });

export const getTransactions = () => request('/transactions');
export const deleteTransaction = (id) => request(`/transactions/${id}`, { method: 'DELETE' });