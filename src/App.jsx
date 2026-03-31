import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import authService from './services/authService.js';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/auth/Login.jsx';
import Register from './pages/auth/Register.jsx';
import Home from './pages/home/Home.jsx';
import Conversion from './pages/conversion/Conversion.jsx';
import Operations from './pages/operations/Operations.jsx';
import History from './pages/history/History.jsx';

export default function App() {
  return (
    <BrowserRouter>
      {authService.isLoggedIn() && <Navbar />}
      <Routes>
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home"       element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/conversion" element={<ProtectedRoute><Conversion /></ProtectedRoute>} />
        <Route path="/operations" element={<ProtectedRoute><Operations /></ProtectedRoute>} />
        <Route path="/history"    element={<ProtectedRoute><History /></ProtectedRoute>} />
        <Route path="/"  element={<Navigate to="/home" replace />} />
        <Route path="*"  element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
