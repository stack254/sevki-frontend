import { FaPhoneAlt, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import sevcoLogo from '../assets/sevco-machinery-logo.webp';
import { SALES_PHONE_DISPLAY, SALES_TEL_HREF } from '../config/contact';

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <img src={sevcoLogo} alt="Sevco Machinery" className="h-14 w-auto" />
            <p className="mt-3 text-sm leading-relaxed max-w-xs">
              Industrial equipment, power tools, water pumps and workshop machinery backed by practical guidance.
            </p>
            <div className="mt-5">
              <a href={SALES_TEL_HREF} className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-orange-400 transition-colors">
                <FaPhoneAlt className="w-3.5 h-3.5" />
                Call {SALES_PHONE_DISPLAY}
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Shop</h4>
            <ul className="mt-4 space-y-3">
              <li><Link to="/products" className="text-sm hover:text-white transition-colors">All Products</Link></li>
              <li><Link to="/products?search=drill" className="text-sm hover:text-white transition-colors">Power Tools</Link></li>
              <li><Link to="/products?search=pump" className="text-sm hover:text-white transition-colors">Water Pumps</Link></li>
              <li><Link to="/products?search=compressor" className="text-sm hover:text-white transition-colors">Workshop Equipment</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Help</h4>
            <ul className="mt-4 space-y-3">
              <li><Link to="/about-us" className="text-sm hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/cart" className="text-sm hover:text-white transition-colors">Cart</Link></li>
              <li><Link to="/orders" className="text-sm hover:text-white transition-colors">Track Order</Link></li>
              <li><a href={SALES_TEL_HREF} className="text-sm hover:text-white transition-colors">Call sales</a></li>
            </ul>
          </div>

          {/* Sales support */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Need the right machine?</h4>
            <p className="mt-4 text-sm">Tell us the job, power requirement or capacity you need and we will help narrow the options.</p>
            <Link to="/products" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 transition-colors">
              Browse Equipment <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Sevco Machinery. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Privacy</Link>
            <Link to="/terms" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
