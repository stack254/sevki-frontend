import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaArrowRight, FaWhatsapp } from 'react-icons/fa';
import api from '../../utils/api';
import { useCart } from '../../context/CartContext';
import { toast } from 'react-toastify';
import { formatKes } from '../../utils/format';
import { getWhatsAppUrl } from '../../config/contact';

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products/?featured=true');
        const productsData = response.data.results || response.data;
        setProducts(Array.isArray(productsData) ? productsData.slice(0, 4) : []);
      } catch (err) {
        console.error('Error fetching featured products:', err);
        setError('Failed to load featured products.');
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = async (product) => {
    try {
      const result = await addToCart(product.id, 1);
      if (result && result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message || 'Failed to add to cart');
      }
    } catch {
      toast.error('Failed to add to cart. Please try again.');
    }
  };

  if (loading) {
    return (
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 rounded-lg aspect-[3/4]" />
                <div className="mt-4 h-4 bg-gray-200 rounded w-3/4" />
                <div className="mt-2 h-4 bg-gray-200 rounded w-1/4" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-sm font-semibold text-orange-600 uppercase tracking-wider">Featured equipment</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-gray-900">
              Built for Serious Work
            </h2>
          </div>
          <Link
            to="/products"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
          >
            View all <FaArrowRight className="text-xs" />
          </Link>
        </div>

        {error && (
          <p className="mb-6 text-sm text-red-600">{error}</p>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => {
            const contactForPrice = Number(product.price) <= 0;
            const whatsappUrl = getWhatsAppUrl(
              `Hello Sevco Machinery, I would like the price and availability for ${product.name} (ID: ${product.id}).`
            );

            return (
            <div key={product.id} className="group">
              <Link to={`/products/${product.id}`} className="block">
                <div className="relative aspect-[4/5] bg-stone-100 rounded-lg overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain object-center p-3 group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  {product.discount_price && (
                    <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-semibold px-2.5 py-1 rounded">
                      Sale
                    </span>
                  )}
                </div>
              </Link>
              <div className="mt-3">
                <Link to={`/products/${product.id}`}>
                  <h3 className="text-sm font-medium text-gray-900 truncate group-hover:text-gray-600 transition-colors">
                    {product.name}
                  </h3>
                </Link>
                <div className="mt-1 flex items-center gap-2">
                  {contactForPrice ? (
                    <span className="text-sm font-semibold text-orange-600">
                      Contact for price
                    </span>
                  ) : product.discount_price ? (
                    <>
                      <span className="text-sm font-semibold text-gray-900">
                        {formatKes(product.discount_price)}
                      </span>
                      <span className="text-sm text-gray-400 line-through">
                        {formatKes(product.price)}
                      </span>
                    </>
                  ) : (
                    <span className="text-sm font-semibold text-gray-900">
                      {formatKes(product.price)}
                    </span>
                  )}
                </div>
                {contactForPrice ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 w-full flex items-center justify-center gap-2 bg-[#25D366] text-white text-sm font-medium py-2.5 rounded-lg hover:bg-[#22c55e] transition-colors"
                  >
                    <FaWhatsapp className="text-sm" />
                    Ask on WhatsApp
                  </a>
                ) : (
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="mt-3 w-full flex items-center justify-center gap-2 bg-gray-900 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-orange-600 transition-colors"
                  >
                    <FaShoppingCart className="text-xs" />
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
            );
          })}
        </div>

        {/* Mobile view-all link */}
        <div className="mt-10 text-center sm:hidden">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-900"
          >
            View all products <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
