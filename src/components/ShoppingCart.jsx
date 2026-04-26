import { useCart } from '../context/CartContext';
import { FaTrash, FaMinus, FaPlus, FaArrowLeft, FaShoppingBag, FaLock } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const ShoppingCart = () => {
  const { cart, removeFromCart, updateQuantity } = useCart();

  if (!cart) {
    return (
      <div className="bg-white min-h-screen flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin" />
      </div>
    );
  }

  const cartItems = Array.isArray(cart.items) ? cart.items : [];
  const itemCount = cartItems.length;
  const cartTotal = cart.total || 0;
  const shippingFee = cartTotal >= 5000 ? 0 : 300;
  const orderTotal = cartTotal + shippingFee;

  if (itemCount === 0) {
    return (
      <div className="bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <FaShoppingBag className="h-8 w-8 text-gray-300" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h1>
            <p className="text-sm text-gray-500 mb-8 max-w-sm">
              Looks like you haven't added anything to your cart yet. Browse our collection and find something you love.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-3 text-sm font-semibold rounded-lg hover:bg-gray-800 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="py-6 sm:py-8 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
                Shopping Cart
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                {itemCount} {itemCount === 1 ? 'item' : 'items'}
              </p>
            </div>
            <Link
              to="/products"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
            >
              <FaArrowLeft className="text-xs" />
              Continue Shopping
            </Link>
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 py-8">
          {/* Cart Items */}
          <div className="lg:col-span-7 xl:col-span-8">
            {/* Table header (desktop) */}
            <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-gray-100">
              <div className="col-span-6">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Product</span>
              </div>
              <div className="col-span-2 text-center">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Quantity</span>
              </div>
              <div className="col-span-2 text-right">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Price</span>
              </div>
              <div className="col-span-2 text-right">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Total</span>
              </div>
            </div>

            {/* Items */}
            <AnimatePresence>
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.3 }}
                  className="py-6 border-b border-gray-100"
                >
                  {/* Mobile layout */}
                  <div className="md:hidden flex gap-4">
                    <Link to={`/products/${item.product.id}`} className="flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-24 h-28 object-cover rounded-lg bg-gray-100"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/products/${item.product.id}`}
                        className="text-sm font-medium text-gray-900 line-clamp-2 hover:text-gray-600 transition-colors"
                      >
                        {item.product.name}
                      </Link>
                      <p className="mt-1 text-sm font-semibold text-gray-900">
                        KES {Number(item.product.price || 0).toLocaleString()}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-gray-200 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors"
                          >
                            <FaMinus className="h-2 w-2" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium text-gray-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors"
                          >
                            <FaPlus className="h-2 w-2" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <FaTrash className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Desktop layout */}
                  <div className="hidden md:grid grid-cols-12 gap-4 items-center">
                    {/* Product */}
                    <div className="col-span-6 flex items-center gap-4">
                      <Link to={`/products/${item.product.id}`} className="flex-shrink-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-20 h-24 object-cover rounded-lg bg-gray-100"
                        />
                      </Link>
                      <div className="min-w-0">
                        <Link
                          to={`/products/${item.product.id}`}
                          className="text-sm font-medium text-gray-900 line-clamp-2 hover:text-gray-600 transition-colors"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="mt-2 text-xs text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1"
                        >
                          <FaTrash className="h-2.5 w-2.5" />
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="col-span-2 flex justify-center">
                      <div className="inline-flex items-center border border-gray-200 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-l-lg transition-colors"
                        >
                          <FaMinus className="h-2.5 w-2.5" />
                        </button>
                        <span className="w-10 text-center text-sm font-medium text-gray-900 border-x border-gray-200">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-r-lg transition-colors"
                        >
                          <FaPlus className="h-2.5 w-2.5" />
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="col-span-2 text-right">
                      <span className="text-sm font-medium text-gray-900">
                        KES {Number(item.product.price || 0).toLocaleString()}
                      </span>
                    </div>

                    {/* Line Total */}
                    <div className="col-span-2 text-right">
                      <span className="text-sm font-semibold text-gray-900">
                        KES {Number((item.product.price || 0) * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Continue shopping (mobile) */}
            <div className="mt-6 sm:hidden">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
              >
                <FaArrowLeft className="text-xs" />
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-5 xl:col-span-4 mt-10 lg:mt-0">
            <div className="bg-gray-50 rounded-xl p-6 lg:sticky lg:top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
                  <span className="font-medium text-gray-900">KES {Number(cartTotal).toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  {shippingFee === 0 ? (
                    <span className="font-medium text-green-600">Free</span>
                  ) : (
                    <span className="font-medium text-gray-900">KES {shippingFee.toLocaleString()}</span>
                  )}
                </div>

                {shippingFee > 0 && (
                  <div className="bg-white rounded-lg p-3 border border-gray-200">
                    <p className="text-xs text-gray-500">
                      Add <span className="font-semibold text-gray-900">KES {(5000 - cartTotal).toLocaleString()}</span> more for free shipping
                    </p>
                    <div className="mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gray-900 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(100, (cartTotal / 5000) * 100)}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200 mt-6 pt-6">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-base font-bold text-gray-900">Total</span>
                  <span className="text-xl font-bold text-gray-900">KES {Number(orderTotal).toLocaleString()}</span>
                </div>

                <Link to="/checkout">
                  <button className="w-full bg-gray-900 text-white py-4 px-6 rounded-lg text-sm font-semibold tracking-wide hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
                    Proceed to Checkout
                  </button>
                </Link>

                <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-400">
                  <FaLock className="h-2.5 w-2.5" />
                  <span>Secure checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
