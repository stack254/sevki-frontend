import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import ProductList from './components/ProductList';
import ShoppingCart from './components/ShoppingCart';
import OrderManagement from './components/OrderManagement';
import Footer from './components/Footer';
import CategoryPage from './components/CategoryPage';
import AboutUs from './components/AboutUs';
import { isAuthenticated } from './utils/auth';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Checkout from './components/Checkout';
import ProductDetail from './components/ProductDetail';
import UserProfile from './components/UserProfile';
import api from './utils/api';
import { jwtDecode } from 'jwt-decode';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setIsLoggedIn(isAuthenticated());
  }, []);


  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        setIsLoggedIn(true);
        fetchUserData();
      } catch (error) {
        console.error('Error decoding token:', error);
        handleLogout();
      }
    }
  }, []);

  const fetchUserData = async () => {
    try {
      const response = await api.get('/users/profile/');
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <CartProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<ProductList />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/cart" element={<ShoppingCart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/category/:id/*" element={<CategoryPage />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route 
                path="/login" 
                element={<Login onLoginSuccess={() => setIsLoggedIn(true)} />} 
              />
              <Route path="/register" element={<Register />} />
              <Route path="/orders" element={<OrderManagement isLoggedIn={isLoggedIn} userEmail={user?.email} />} />
              {isLoggedIn ? (
                <>
                  <Route path="/profile" element={<UserProfile />} />
                </>
              ) : (
                <>
                  <Route path="/profile" element={<Navigate to="/login" />} />
                </>
              )}
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
      <ToastContainer />
    </CartProvider>
  );
}

export default App;
