import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

export async function loginUser(email, senha) {
  const { data } = await axios.post(`${API_BASE}/auth/login`, { email, senha });
  return data;
}
