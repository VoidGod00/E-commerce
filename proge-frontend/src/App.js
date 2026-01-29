import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavigationBar from './components/NavigationBar';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import CategoryPage from './pages/CategoryPage';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
    const [cart, setCart] = useState([]);
    const [user, setUser] = useState(null); // Simple auth state

    const addToCart = (product) => {
        setCart([...cart, product]);
        alert("Added to cart!");
    };

    return (
        <Router>
            <NavigationBar cartCount={cart.length} user={user} />
            <div className="container mt-4">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/product/:id" element={<ProductPage addToCart={addToCart} />} />
                    <Route path="/cart" element={<CartPage cart={cart} user={user} />} />
                    <Route path="/login" element={<LoginPage setUser={setUser} />} />
                    <Route path="/category/:category" element={<CategoryPage />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;