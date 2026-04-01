//const BASE = 'https://quantitymeasurementdeploy.onrender.com/api/auth';
const BASE = 'http://localhost:8080/api/auth';
const authService = {
  async register(data) {
    const res = await fetch(`${BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.text();
      throw new Error(err || 'Registration failed');
    }
    return res.json();
  },

  async login(data) {
    const res = await fetch(`${BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Invalid email or password.');
    return res.json();
  },

  saveSession(token, name, email) {
    localStorage.setItem('token', token);
    localStorage.setItem('name', name);
    localStorage.setItem('email', email);
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    localStorage.removeItem('email');
  },

  isLoggedIn() {
    return !!localStorage.getItem('token');
  },

  getToken() {
    return localStorage.getItem('token');
  },

  getUserName() {
    return localStorage.getItem('name') || '';
  },

  getUserEmail() {
    return localStorage.getItem('email') || '';
  },
};

export default authService;
