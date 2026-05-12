import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductCard.css';

// Component reutilitzable per mostrar un producte
function ProductCard({ id, title, description, image, price, city, storeName, phone }) {
  const navigate = useNavigate();

  return (
    <div className="product-card" onClick={() => navigate(`/products/${id}`)}>
      <img src={image} alt={title} className="product-card-image" />
      <div className="product-card-body">
        <h3 className="product-card-title">{title}</h3>
        <p className="product-card-desc">{description}</p>
        <p className="product-card-price">{price} EUR</p>
        <div className="product-card-info">
          <p><strong>Botiga:</strong> {storeName}</p>
          <p><strong>Ciutat:</strong> {city}</p>
          <p><strong>Tel:</strong> {phone}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
