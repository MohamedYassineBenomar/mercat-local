import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ReviewCard from '../components/ReviewCard';

// API base URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Store Page - Mostra productes d'un venedor + les seves ressenyes
function StorePage() {
  const { id } = useParams();
  // useState per gestionar les dades de la botiga
  const [products, setProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [storeName, setStoreName] = useState('');
  const [storeCity, setStoreCity] = useState('');
  const [storePhone, setStorePhone] = useState('');

  // useEffect per fer fetch dels productes i ressenyes del venedor
  useEffect(() => {
    // Fetch productes del venedor
    fetch(`${API_URL}/products?owner_id=${id}`)
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        // Obtenir informació del venedor del primer producte
        if (data.length > 0) {
          setStoreName(data[0].owner_name);
          setStoreCity(data[0].city);
          setStorePhone(data[0].owner_phone);
        }
      })
      .catch(err => console.error('Error carregant productes:', err));

    // Fetch ressenyes de la botiga
    fetch(`${API_URL}/reviews?store_id=${id}`)
      .then(res => res.json())
      .then(data => setReviews(data))
      .catch(err => console.error('Error carregant ressenyes:', err));
  }, [id]);

  return (
    <div className="page-container">
      {/* Capçalera de la botiga */}
      <div className="store-header">
        <h1>{storeName || 'Botiga'}</h1>
        {storeCity && <p><strong>Ciutat:</strong> {storeCity}</p>}
        {storePhone && <p><strong>Telèfon:</strong> {storePhone}</p>}
      </div>

      {/* Productes de la botiga */}
      <h2 style={{ color: '#2d6a4f', marginBottom: '20px' }}>Productes</h2>
      {products.length > 0 ? (
        <div className="products-grid">
          {products.map(product => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.title}
              description={product.description}
              image={product.image}
              price={product.price}
              city={product.city}
              storeName={product.owner_name}
              phone={product.owner_phone}
            />
          ))}
        </div>
      ) : (
        <p style={{ color: '#888' }}>Aquesta botiga encara no té productes.</p>
      )}

      {/* Ressenyes de la botiga */}
      <div className="reviews-section">
        <h3>Ressenyes</h3>
        {reviews.length > 0 ? (
          reviews.map(review => (
            <ReviewCard
              key={review.id}
              estrellas={review.estrellas}
              comentario={review.comentario}
              fecha={review.fecha}
            />
          ))
        ) : (
          <p style={{ color: '#888' }}>Encara no hi ha ressenyes per aquesta botiga.</p>
        )}
      </div>
    </div>
  );
}

export default StorePage;
