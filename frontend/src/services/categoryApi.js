// Serviço para consumir a API de categorias do backend
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

export async function getCategories(token) {
  const { data } = await axios.get(`${API_BASE}/categories`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return data;
}

export async function createCategory(category, token) {
  const { data } = await axios.post(`${API_BASE}/categories`, category, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  return data;
}

export async function updateCategory(id, category, token) {
  const { data } = await axios.put(`${API_BASE}/categories/${id}`, category, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  return data;
}

export async function deleteCategory(id, token) {
  const { data } = await axios.delete(`${API_BASE}/categories/${id}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return data;
}
