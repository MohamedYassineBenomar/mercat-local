import React from 'react';

// Component reutilitzable per botons
function Button({ text, onClick, variant, type }) {
  // variant pot ser 'primary', 'secondary' o 'donate'
  const className = variant === 'secondary' ? 'btn-secondary' :
                    variant === 'donate' ? 'btn-donate' : 'btn-primary';

  return (
    <button type={type || 'button'} className={className} onClick={onClick}>
      {text}
    </button>
  );
}

export default Button;
