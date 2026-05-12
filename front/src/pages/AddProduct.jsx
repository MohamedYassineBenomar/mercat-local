import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';
import Button from '../components/Button';

// API base URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Categories disponibles
const CATEGORIES = ['Fruits', 'Vegetables', 'Dairy', 'Bakery'];

// Add Product - Formulari per afegir un producte (només sellers)
function AddProduct({ user }) {
  // useState per gestionar els camps del formulari
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Funció per gestionar el submit del formulari
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validació frontend
    if (!title || !description || !image || !price || !category) {
      setError('Tots els camps són obligatoris');
      return;
    }

    // Crida a POST /products
    // La ciutat s'assigna automàticament de user.city (NO es demana)
    fetch(`${API_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        description,
        image,
        price: parseFloat(price),
        category,
        owner: user.id
      })
    })
      .then(res => res.json().then(data => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (ok) {
          navigate('/products');
        } else {
          const errorMsg = Object.values(data).flat().join(', ');
          setError(errorMsg || 'Error afegint el producte');
        }
      })
      .catch(() => setError('Error de connexió amb el servidor'));
  };

  return (
    <div className="form-container">
      <h2>Afegir Producte</h2>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={handleSubmit}>
        <InputField
          label="Títol"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <InputField
          label="Descripció"
          type="textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <InputField
          label="Imatge (URL)"
          type="url"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />
        <InputField
          label="Preu (EUR)"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <InputField
          label="Categoria"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          options={CATEGORIES}
        />
        {/* La ciutat s'assigna automàticament des de la ciutat de l'usuari */}
        <p style={{ color: '#888', fontSize: '0.85rem', marginBottom: '15px' }}>
          Ciutat: {user.city} (assignada automàticament del teu perfil)
        </p>
        <Button text="Afegir Producte" type="submit" variant="primary" />
      </form>
    </div>
  );
}

export default AddProduct;
