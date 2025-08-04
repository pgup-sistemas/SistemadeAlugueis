// Serviço para consumir a API de usuário do backend
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

export async function getCurrentUser(token) {
  const { data } = await axios.get(`${API_BASE}/users/me`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return data;
}

export async function updateCurrentUser(userUpdate, token) {
  const { data } = await axios.put(`${API_BASE}/users/me`, userUpdate, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  return data;
}
