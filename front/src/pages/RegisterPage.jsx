import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import InputField from '../components/InputField';
import Button from '../components/Button';

// API base URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Llista de ciutats disponibles
const CITIES = ['Barcelona', 'Madrid', 'València', 'Sevilla', 'Bilbao', 'Saragossa', 'Màlaga'];

// Register Page - Formulari de registre amb validació
function RegisterPage() {
  // useState per gestionar els camps del formulari
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [role, setRole] = useState('client');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  // Funció per gestionar el submit del formulari
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validació frontend: camps obligatoris
    if (!name || !email || !password || !phone || !city) {
      setError('Tots els camps són obligatoris');
      return;
    }

    // Validació format email
    if (!email.includes('@')) {
      setError('Format d\'email invàlid');
      return;
    }

    // Validació longitud contrasenya
    if (password.length < 6) {
      setError('La contrasenya ha de tenir mínim 6 caràcters');
      return;
    }

    // Crida a POST /register
    fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, phone, city, role })
    })
      .then(res => res.json().then(data => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (ok) {
          setSuccess('Registre correcte! Redirigint al login...');
          setTimeout(() => navigate('/login'), 1500);
        } else {
          // Mostrar error del servidor
          const errorMsg = Object.values(data).flat().join(', ');
          setError(errorMsg || 'Error en el registre');
        }
      })
      .catch(() => setError('Error de connexió amb el servidor'));
  };

  return (
    <div className="form-container">
      <h2>Crear Compte</h2>
      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}
      <form onSubmit={handleSubmit}>
        <InputField
          label="Nom"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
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
        <InputField
          label="Telèfon"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        <InputField
          label="Ciutat"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
          options={CITIES}
        />
        <InputField
          label="Rol"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
          options={[
            { value: 'client', label: 'Client' },
            { value: 'seller', label: 'Venedor (Seller)' }
          ]}
        />
        <Button text="Registrar-se" type="submit" variant="primary" />
      </form>
      <p style={{ textAlign: 'center', marginTop: '15px' }}>
        Ja tens compte? <Link to="/login" style={{ color: '#2d6a4f' }}>Inicia sessió</Link>
      </p>
    </div>
  );
}

export default RegisterPage;
