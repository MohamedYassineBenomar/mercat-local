import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import InputField from '../components/InputField';
import Button from '../components/Button';

// API base URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Login Page - Formulari d'inici de sessió
function LoginPage({ setUser }) {
  // useState per gestionar els camps del formulari
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Funció per gestionar el submit del formulari
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validació frontend: camps obligatoris
    if (!email || !password) {
      setError('Tots els camps són obligatoris');
      return;
    }

    // Validació format email
    if (!email.includes('@')) {
      setError('Format d\'email invàlid');
      return;
    }

    // Crida a POST /login
    fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
      .then(res => res.json().then(data => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (ok) {
          // Guardar l'usuari al state
          setUser(data);
          navigate('/products');
        } else {
          setError(data.error || 'Error d\'autenticació');
        }
      })
      .catch(() => setError('Error de connexió amb el servidor'));
  };

  return (
    <div className="form-container">
      <h2>Iniciar Sessió</h2>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={handleSubmit}>
        <InputField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <InputField
          label="Contrasenya"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button text="Entrar" type="submit" variant="primary" />
      </form>
      <p style={{ textAlign: 'center', marginTop: '15px' }}>
        No tens compte? <Link to="/register" style={{ color: '#2d6a4f' }}>Registra't</Link>
      </p>
    </div>
  );
}

export default LoginPage;
