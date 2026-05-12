import React from 'react';

// Component reutilitzable per filtrar productes
function FilterBar({ cities, categories, onFilter, searchTerm, selectedCity, selectedCategory }) {
  return (
    <div className="filters-bar">
      {/* Barra de cerca per nom de producte */}
      <input
        type="text"
        placeholder="Cercar producte..."
        value={searchTerm}
        onChange={(e) => onFilter('search', e.target.value)}
      />
      {/* Dropdown per ciutat */}
      <select value={selectedCity} onChange={(e) => onFilter('city', e.target.value)}>
        <option value="">Totes les ciutats</option>
        {cities.map((city) => (
          <option key={city} value={city}>{city}</option>
        ))}
      </select>
      {/* Dropdown per categoria */}
      <select value={selectedCategory} onChange={(e) => onFilter('category', e.target.value)}>
        <option value="">Totes les categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
    </div>
  );
}

export default FilterBar;
