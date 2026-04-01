import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import authService from '../services/authService.js';

export default function Navbar({ onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
    onLogout && onLogout();
    navigate('/login');
  };

  const linkStyle = (isActive) => ({
    fontSize: '15px',
    textDecoration: 'none',
    color: isActive ? '#4a6cf7' : '#555',
    fontWeight: isActive ? 600 : 400,
  });

  return (
    <nav style={styles.navbar}>
      <div>
        <NavLink to="/home" style={styles.brand}>
          <strong>Quanment</strong>
        </NavLink>
      </div>
      <div style={styles.navLinks}>
        <NavLink to="/home"       style={({ isActive }) => linkStyle(isActive)}>Home</NavLink>
        <NavLink to="/conversion" style={({ isActive }) => linkStyle(isActive)}>Conversion</NavLink>
        <NavLink to="/operations" style={({ isActive }) => linkStyle(isActive)}>Operations</NavLink>
        <NavLink to="/history"    style={({ isActive }) => linkStyle(isActive)}>History</NavLink>
        <span style={styles.navUser}>{authService.getUserName()}</span>
        <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '0 32px', height: '56px', background: '#fff',
    boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
    position: 'sticky', top: 0, zIndex: 100,
  },
  brand: { fontSize: '20px', fontWeight: 700, color: '#222', textDecoration: 'none' },
  navLinks: { display: 'flex', alignItems: 'center', gap: '28px' },
  navUser: { color: '#888', fontSize: '14px' },
  logoutBtn: {
    background: 'none', border: '1px solid #ddd', borderRadius: '6px',
    padding: '6px 14px', cursor: 'pointer', fontSize: '14px', color: '#555',
  },
};
