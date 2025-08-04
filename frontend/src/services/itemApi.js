// Serviço para consumir a API de itens do backend
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

export async function getItems(token) {
  const { data } = await axios.get(`${API_BASE}/items`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return data;
}

export async function getItemById(id, token) {
  const { data } = await axios.get(`${API_BASE}/items/${id}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return data;
}

export async function createItem(item, token) {
  const { data } = await axios.post(`${API_BASE}/items`, item, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  return data;
}

export async function updateItem(id, item, token) {
  const { data } = await axios.put(`${API_BASE}/items/${id}`, item, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  return data;
}

export async function deleteItem(id, token) {
  const { data } = await axios.delete(`${API_BASE}/items/${id}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return data;
}
