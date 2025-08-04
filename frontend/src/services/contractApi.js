// Serviço para consumir a API de contratos do backend
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

export async function getContracts(token) {
  const { data } = await axios.get(`${API_BASE}/contracts`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return data;
}

export async function createContract(contract, token) {
  const { data } = await axios.post(`${API_BASE}/contracts`, contract, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  return data;
}

export async function updateContract(id, contract, token) {
  const { data } = await axios.put(`${API_BASE}/contracts/${id}`, contract, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  return data;
}

export async function deleteContract(id, token) {
  const { data } = await axios.delete(`${API_BASE}/contracts/${id}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return data;
}
