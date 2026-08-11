import { lazy, Suspense, useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Footer from './components/Footer';
import { isAuthenticated } from './utils/auth';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import api from './utils/api';
import { jwtDecode } from 'jwt-decode';
import Seo from './components/Seo';

const Login = lazy(() => import('./components/Login'));
const Register = lazy(() => import('./components/Register'));
const ProductList = lazy(() => import('./components/ProductList'));
const ShoppingCart = lazy(() => import('./components/ShoppingCart'));
const OrderManagement = lazy(() => import('./components/OrderManagement'));
const CategoryPage = lazy(() => import('./components/CategoryPage'));
const AboutUs = lazy(() => import('./components/AboutUs'));
const Checkout = lazy(() => import('./components/Checkout'));
const ProductDetail = lazy(() => import('./components/ProductDetail'));
const UserProfile = lazy(() => import('./components/UserProfile'));
const LegalPage = lazy(() => import('./components/LegalPage'));
const NotFound = lazy(() => import('./components/NotFound'));
const Husqvarna272Landing = lazy(() => import('./components/Husqvarna272Landing'));

const RouteLoading = () => (
  <div className="flex min-h-[60vh] items-center justify-center bg-white" role="status" aria-live="polite">
    <div className="text-center">
      <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-orange-500" />
      <p className="mt-3 text-sm text-gray-500">Loading page…</p>
    </div>
  </div>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const UtilityRouteSeo = () => {
  const { pathname } = useLocation();
  const key = pathname.split('/')[1];
  const pages = {
    cart: ['Your Equipment Cart', 'Review equipment selected for your WhatsApp-assisted order.'],
    checkout: ['Delivery Details', 'Send equipment and delivery details for confirmation through WhatsApp.'],
    login: ['Customer Login', 'Sign in to your Sevco Machinery account.'],
    register: ['Create Account', 'Create a Sevco Machinery customer account.'],
    orders: ['Order Status', 'Review the status of an equipment order.'],
    profile: ['Customer Profile', 'Manage your Sevco Machinery customer profile.'],
  };
  if (!pages[key]) return null;
  return <Seo title={pages[key][0]} description={pages[key][1]} path={pathname} noIndex />;
};

const AppFrame = ({ isLoggedIn, user, onLogin, onLogout }) => {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const isStandaloneLanding = normalizedPath === '/husqvarna-272xp';

  return (
    <div className="flex min-h-screen flex-col">
      {!isStandaloneLanding && <Navbar isLoggedIn={isLoggedIn} onLogout={onLogout} />}
      <main className="flex-grow">
        <Suspense fallback={<RouteLoading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/privacy" element={<LegalPage page="privacy" />} />
            <Route path="/terms" element={<LegalPage page="terms" />} />
            <Route path="/cart" element={<ShoppingCart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/category/:id/*" element={<CategoryPage />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/husqvarna-272xp" element={<Husqvarna272Landing />} />
            <Route path="/login" element={<Login onLoginSuccess={onLogin} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/orders" element={<OrderManagement isLoggedIn={isLoggedIn} userEmail={user?.email} />} />
            {isLoggedIn ? (
              <Route path="/profile" element={<UserProfile />} />
            ) : (
              <Route path="/profile" element={<Navigate to="/login" />} />
            )}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!isStandaloneLanding && <Footer />}
    </div>
  );
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setIsLoggedIn(isAuthenticated());
  }, []);


  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        jwtDecode(token);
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
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <UtilityRouteSeo />
        <AppFrame isLoggedIn={isLoggedIn} user={user} onLogin={() => setIsLoggedIn(true)} onLogout={handleLogout} />
      </Router>
      <ToastContainer />
    </CartProvider>
  );
}

export default App;
