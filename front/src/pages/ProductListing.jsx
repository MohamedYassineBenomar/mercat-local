import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import FilterBar from '../components/FilterBar';

// API base URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Categories disponibles
const CATEGORIES = ['Fruits', 'Vegetables', 'Dairy', 'Bakery'];

// Product Listing - Llista tots els productes amb filtres
function ProductListing({ user }) {
  // useState per gestionar la llista de productes
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [cities, setCities] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // useEffect per fer fetch dels productes quan es carrega la pàgina
  useEffect(() => {
    fetch(`${API_URL}/products`)
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setFilteredProducts(data);
        // Extreure ciutats úniques per al filtre
        const uniqueCities = [...new Set(data.map(p => p.city))];
        setCities(uniqueCities);
      })
      .catch(err => console.error('Error carregant productes:', err));
  }, []);

  // Funció per aplicar filtres (JavaScript frontend)
  const handleFilter = (type, value) => {
    let newSearch = searchTerm;
    let newCity = selectedCity;
    let newCategory = selectedCategory;

    if (type === 'search') { newSearch = value; setSearchTerm(value); }
    if (type === 'city') { newCity = value; setSelectedCity(value); }
    if (type === 'category') { newCategory = value; setSelectedCategory(value); }

    // Aplicar tots els filtres
    let result = products;
    if (newSearch) {
      result = result.filter(p => p.title.toLowerCase().includes(newSearch.toLowerCase()));
    }
    if (newCity) {
      result = result.filter(p => p.city === newCity);
    }
    if (newCategory) {
      result = result.filter(p => p.category === newCategory);
    }

    setFilteredProducts(result);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Productes</h1>
        {/* Botó "+ Afegir Producte" visible només per sellers */}
        {user && user.role === 'seller' && (
          <Link to="/add-product" className="btn-secondary">+ Afegir Producte</Link>
        )}
      </div>

      {/* Component FilterBar amb props */}
      <FilterBar
        cities={cities}
        categories={CATEGORIES}
        onFilter={handleFilter}
        searchTerm={searchTerm}
        selectedCity={selectedCity}
        selectedCategory={selectedCategory}
      />

      {/* Grid de productes */}
      {filteredProducts.length > 0 ? (
        <div className="products-grid">
          {filteredProducts.map(product => (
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
        <p style={{ textAlign: 'center', color: '#888', marginTop: '30px' }}>
          No s'han trobat productes amb aquests filtres.
        </p>
      )}
    </div>
  );
}

export default ProductListing;
