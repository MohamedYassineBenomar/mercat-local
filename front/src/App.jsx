import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import ProductListing from './pages/ProductListing';
import ProductDetail from './pages/ProductDetail';
import AddProduct from './pages/AddProduct';
import StorePage from './pages/StorePage';
import './App.css';

// Component principal de l'aplicació
function App() {
  // useState per gestionar l'usuari autenticat
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <BrowserRouter>
      <div className="app">
        {/* Barra de navegació */}
        <nav className="navbar">
          <Link to="/" className="nav-logo">Mercat Local</Link>
          <div className="nav-links">
            <Link to="/products">Productes</Link>
            {user ? (
              <>
                <Link to="/profile">Perfil</Link>
                {user.role === 'seller' && <Link to="/add-product">+ Afegir Producte</Link>}
                <button onClick={handleLogout} className="btn-logout">Tancar Sessió</button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Registre</Link>
              </>
            )}
          </div>
        </nav>

        {/* Rutes de l'aplicació */}
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage setUser={setUser} />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={user ? <ProfilePage user={user} setUser={setUser} /> : <Navigate to="/login" />} />
          <Route path="/products" element={<ProductListing user={user} />} />
          <Route path="/products/:id" element={<ProductDetail user={user} />} />
          <Route path="/add-product" element={user && user.role === 'seller' ? <AddProduct user={user} /> : <Navigate to="/login" />} />
          <Route path="/store/:id" element={<StorePage user={user} />} />
        </Routes>

        <footer className="footer">
          <p>Mercat Local — Promovem el consum local i sostenible</p>
          <p>ODS 11 i ODS 12 — Ciutats sostenibles i consum responsable</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
