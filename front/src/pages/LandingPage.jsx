import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

// API base URL
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Landing Page - Mostra nom del projecte, descripció i productes destacats
function LandingPage() {
  // useState per gestionar els productes destacats
  const [featuredProducts, setFeaturedProducts] = useState([]);

  // useEffect per fer fetch dels últims 3 productes quan es carrega la pàgina
  useEffect(() => {
    fetch(`${API_URL}/products`)
      .then(res => res.json())
      .then(data => {
        // Agafar els últims 3 productes
        setFeaturedProducts(data.slice(-3));
      })
      .catch(err => console.error('Error carregant productes:', err));
  }, []);

  return (
    <div>
      {/* Secció hero principal */}
      <div className="landing-hero">
        <h1>Mercat Local</h1>
        <p>
          Connecta amb venedors locals d'alimentació a Espanya.
          Descobreix productes frescos i de proximitat a la teva ciutat.
        </p>
        <div className="hero-buttons">
          <Link to="/login" className="btn-hero-primary">Inicia Sessió</Link>
          <Link to="/register" className="btn-hero-secondary">Registra't</Link>
        </div>
      </div>

      {/* Secció sostenibilitat - Projecte lliure per a la comunitat */}
      <div className="sustainability-section">
        <h2>Un projecte lliure i sostenible per a la comunitat</h2>
        <p className="subtitle">
          Mercat Local és una plataforma completament gratuïta i de codi obert, creada per
          promoure el consum local i responsable. Qualsevol persona, botiga o comunitat pot
          utilitzar-la sense cap cost.
        </p>
        <div className="sustainability-cards">
          <div className="sustainability-card">
            <h3>100% Gratuït</h3>
            <p>
              No hi ha cap cost per als usuaris ni per als venedors. Creiem que la tecnologia
              ha de ser accessible per a tothom, especialment quan es tracta de promoure
              el comerç local.
            </p>
          </div>
          <div className="sustainability-card">
            <h3>Codi Obert</h3>
            <p>
              Tot el codi és públic i obert. La comunitat pot contribuir, millorar i adaptar
              la plataforma a les seves necessitats locals.
            </p>
          </div>
          <div className="sustainability-card">
            <h3>Impacte Local</h3>
            <p>
              Cada compra local redueix emissions de transport, dona suport a famílies
              de la teva ciutat i enforteix l'economia de proximitat.
            </p>
          </div>
        </div>
      </div>

      {/* Secció donació */}
      <div className="donation-section">
        <h2>Ajuda'ns a mantenir el projecte</h2>
        <p>
          Mercat Local funciona gràcies a la comunitat. Les teves donacions ens ajuden a
          pagar els servidors, mantenir la plataforma actualitzada i seguir oferint un
          servei gratuït per a tothom.
        </p>
        <a
          href="https://www.buymeacoffee.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-donate"
        >
          Fer una donació
        </a>
      </div>

      {/* Secció ODS */}
      <div className="landing-section">
        <h2>Objectius de Desenvolupament Sostenible</h2>
        <div className="ods-cards">
          <div className="ods-card">
            <h3>ODS 11 — Ciutats Sostenibles</h3>
            <p>
              Promovem el comerç local dins les ciutats, reduint la necessitat de transport
              de productes i fomentant comunitats més sostenibles.
            </p>
          </div>
          <div className="ods-card">
            <h3>ODS 12 — Consum Responsable</h3>
            <p>
              Facilitem el consum responsable connectant directament consumidors amb
              productors locals, reduint intermediaris i residus.
            </p>
          </div>
        </div>
      </div>

      {/* Secció productes destacats */}
      <div className="landing-section">
        <h2>Productes Destacats</h2>
        {featuredProducts.length > 0 ? (
          <div className="products-grid">
            {featuredProducts.map(product => (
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
          <p style={{ textAlign: 'center', color: '#888' }}>
            Encara no hi ha productes disponibles. Sigues el primer en afegir-ne!
          </p>
        )}
      </div>
    </div>
  );
}

export default LandingPage;
