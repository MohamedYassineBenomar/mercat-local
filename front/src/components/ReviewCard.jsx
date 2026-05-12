import React from 'react';
import './ReviewCard.css';

// Component reutilitzable per mostrar una ressenya
function ReviewCard({ estrellas, comentario, fecha }) {
  // Generar estrelles visuals
  const stars = '★'.repeat(estrellas) + '☆'.repeat(5 - estrellas);

  return (
    <div className="review-card">
      <div className="review-stars">{stars}</div>
      <p className="review-comment">{comentario}</p>
      <p className="review-date">{fecha}</p>
    </div>
  );
}

export default ReviewCard;
