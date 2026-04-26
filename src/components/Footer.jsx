import { FaInstagram, FaTwitter, FaTiktok } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-lg font-bold text-white tracking-tight">MACDs</h3>
            <p className="mt-3 text-sm leading-relaxed max-w-xs">
              Curated clothing, sneakers & accessories for everyday style. Based in Nairobi, Kenya.
            </p>
            <div className="mt-5 flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors" aria-label="Instagram">
                <FaInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors" aria-label="Twitter">
                <FaTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors" aria-label="TikTok">
                <FaTiktok className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Shop</h4>
            <ul className="mt-4 space-y-3">
              <li><Link to="/products" className="text-sm hover:text-white transition-colors">All Products</Link></li>
              <li><Link to="/products" className="text-sm hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link to="/products" className="text-sm hover:text-white transition-colors">Sneakers</Link></li>
              <li><Link to="/products" className="text-sm hover:text-white transition-colors">Clothing</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Help</h4>
            <ul className="mt-4 space-y-3">
              <li><Link to="/about-us" className="text-sm hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/cart" className="text-sm hover:text-white transition-colors">Cart</Link></li>
              <li><a href="#" className="text-sm hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="text-sm hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Stay Updated</h4>
            <p className="mt-4 text-sm">New drops, restocks & offers. No spam.</p>
            <form className="mt-4 flex" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="you@email.com"
                className="flex-1 min-w-0 bg-gray-800 text-sm text-white placeholder-gray-500 px-3.5 py-2.5 rounded-l-lg border border-gray-700 focus:outline-none focus:ring-1 focus:ring-gray-600 focus:border-gray-600"
              />
              <button
                type="submit"
                className="bg-white text-gray-900 text-sm font-medium px-4 py-2.5 rounded-r-lg hover:bg-gray-100 transition-colors flex-shrink-0"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} MACDs Fashion. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Privacy</a>
            <a href="#" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
