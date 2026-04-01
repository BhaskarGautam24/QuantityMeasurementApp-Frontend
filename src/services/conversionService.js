import authService from './authService.js';

//const BASE = 'https://quantitymeasurementdeploy.onrender.com/api/v1/quantities';
const BASE = 'http://localhost:8080/api/v1/quantities';

function authHeaders() {
  const token = authService.getToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

const conversionService = {
  async convert(payload) {
    const res = await fetch(`${BASE}/convert`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Conversion failed');
    return res.json();
  },

  async arithmetic(payload) {
    const res = await fetch(`${BASE}/arithmetic`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error('Arithmetic operation failed');
    return res.json();
  },

  async getHistory() {
    const res = await fetch(`${BASE}/history`, {
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error('Failed to load history');
    return res.json();
  },
};

export default conversionService;
