import React, { useState, useEffect } from 'react';
import InputField from '../components/InputField';
import Button from '../components/Button';

// API base URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Llista de ciutats disponibles
const CITIES = ['Barcelona', 'Madrid', 'València', 'Sevilla', 'Bilbao', 'Saragossa', 'Màlaga'];

// Profile Page - Veure i editar informació de l'usuari
function ProfilePage({ user, setUser }) {
  // useState per gestionar les dades del perfil
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [role, setRole] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // useEffect per fer fetch del perfil quan es carrega la pàgina
  useEffect(() => {
    fetch(`${API_URL}/profile?user_id=${user.id}`)
      .then(res => res.json())
      .then(data => {
        setName(data.name);
        setEmail(data.email);
        setPhone(data.phone);
        setCity(data.city);
        setRole(data.role);
      })
      .catch(err => console.error('Error carregant perfil:', err));
  }, [user.id]);

  // Funció per guardar els canvis del perfil
  const handleSave = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Crida a PUT /profile per guardar canvis
    fetch(`${API_URL}/profile?user_id=${user.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, city })
    })
      .then(res => res.json().then(data => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (ok) {
          setSuccess('Perfil actualitzat correctament');
          // Actualitzar l'estat global de l'usuari
          setUser({ ...user, name: data.name, city: data.city });
        } else {
          setError('Error actualitzant el perfil');
        }
      })
      .catch(() => setError('Error de connexió amb el servidor'));
  };

  return (
    <div className="profile-container">
      <h2>El Meu Perfil</h2>
      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}
      <form onSubmit={handleSave}>
        {/* Nom - editable */}
        <InputField
          label="Nom"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        {/* Email - NO editable */}
        <div className="profile-field">
          <label>Email <span>(no editable)</span></label>
          <input type="email" value={email} disabled />
        </div>
        {/* Telèfon - editable */}
        <InputField
          label="Telèfon"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        {/* Ciutat - editable */}
        <InputField
          label="Ciutat"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
          options={CITIES}
        />
        {/* Rol - NO editable */}
        <div className="profile-field">
          <label>Rol <span>(no editable)</span></label>
          <input type="text" value={role === 'seller' ? 'Venedor' : 'Client'} disabled />
        </div>
        <Button text="Guardar Canvis" type="submit" variant="primary" />
      </form>
    </div>
  );
}

export default ProfilePage;
