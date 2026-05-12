import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReviewCard from '../components/ReviewCard';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';
const API_BASE = API_URL.replace(/\/api\/?$/, '');

// Product Detail - Detall d'un producte + ressenyes de la botiga
function ProductDetail({ user }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [estrellas, setEstrellas] = useState(5);
  const [comentario, setComentario] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');

  const loadReviews = (ownerId) => {
    fetch(`${API_URL}/reviews?store_id=${ownerId}`)
      .then(res => res.json())
      .then(data => setReviews(data.slice(0, 2)))
      .catch(err => console.error('Error carregant ressenyes:', err));
  };

  useEffect(() => {
    fetch(`${API_URL}/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        loadReviews(data.owner);
      })
      .catch(err => console.error('Error carregant producte:', err));
  }, [id]);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    setReviewError('');
    setReviewSuccess('');

    if (!comentario.trim()) {
      setReviewError('Escriu un comentari');
      return;
    }

    fetch(`${API_URL}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ estrellas, comentario, store: product.owner })
    })
      .then(res => res.json().then(data => ({ ok: res.ok, data })))
      .then(({ ok }) => {
        if (ok) {
          setReviewSuccess('Ressenya enviada correctament!');
          setComentario('');
          setEstrellas(5);
          loadReviews(product.owner);
        } else {
          setReviewError('Error enviant la ressenya');
        }
      })
      .catch(() => setReviewError('Error de connexió amb el servidor'));
  };

  if (!product) {
    return <div className="page-container"><p>Carregant producte...</p></div>;
  }

  return (
    <div className="page-container">
      <div className="product-detail">
        <img
          src={product.image && product.image.startsWith('http') ? product.image : `${API_BASE}${product.image}`}
          alt={product.title}
        />
        <h1>{product.title}</h1>
        <p className="price">{product.price} EUR</p>
        <p className="info"><strong>Descripció:</strong> {product.description}</p>
        <p className="info"><strong>Categoria:</strong> {product.category}</p>
        <p className="info"><strong>Ciutat:</strong> {product.city}</p>
        <p className="info"><strong>Botiga:</strong> {product.owner_name}</p>
        <p className="info"><strong>Telèfon:</strong> {product.owner_phone}</p>

        <Link to={`/store/${product.owner}`} className="store-link">
          Veure tots els productes d'aquesta botiga →
        </Link>

        <div className="reviews-section">
          <h3>Ressenyes de la botiga</h3>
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

        {user && user.role === 'client' && (
          <div className="review-form">
            <h3>Deixa una ressenya</h3>
            {reviewError && <p className="error-message">{reviewError}</p>}
            {reviewSuccess && <p className="success-message">{reviewSuccess}</p>}
            <form onSubmit={handleReviewSubmit}>
              <div className="form-group">
                <label>Puntuació</label>
                <select value={estrellas} onChange={(e) => setEstrellas(Number(e.target.value))}>
                  <option value={5}>★★★★★ (5)</option>
                  <option value={4}>★★★★☆ (4)</option>
                  <option value={3}>★★★☆☆ (3)</option>
                  <option value={2}>★★☆☆☆ (2)</option>
                  <option value={1}>★☆☆☆☆ (1)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Comentari</label>
                <textarea
                  value={comentario}
                  onChange={(e) => setComentario(e.target.value)}
                  rows="3"
                  placeholder="Escriu la teva ressenya..."
                  required
                />
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>
                Enviar Ressenya
              </button>
            </form>
          </div>
        )}

        {!user && (
          <p style={{ color: '#888', marginTop: '20px' }}>
            <Link to="/login" style={{ color: '#2d6a4f' }}>Inicia sessió</Link> com a client per deixar una ressenya.
          </p>
        )}
      </div>
    </div>
  );
}

export default ProductDetail;
