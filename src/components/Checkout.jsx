import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaWhatsapp, FaCheckCircle, FaArrowLeft } from 'react-icons/fa';
import { toast } from 'react-toastify';
import api from '../utils/api';
import { formatKes } from '../utils/format';
import { getWhatsAppUrl } from '../config/contact';

const shippingFields = [
  { key: 'fullName', label: 'Full Name', type: 'text', placeholder: 'John Doe', colSpan: 'full' },
  { key: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com', colSpan: 'full' },
  { key: 'Phone', label: 'Phone Number', type: 'tel', placeholder: '+254 700 000 000', colSpan: 'full' },
  { key: 'address', label: 'Street Address', type: 'text', placeholder: '123 Kenyatta Avenue', colSpan: 'full' },
  { key: 'city', label: 'City', type: 'text', placeholder: 'Nairobi', colSpan: 'half' },
  { key: 'postalCode', label: 'Postal Code', type: 'text', placeholder: '00100', colSpan: 'half' },
  { key: 'country', label: 'Country', type: 'text', placeholder: 'Kenya', colSpan: 'full' },
];

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const [shippingDetails, setShippingDetails] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    Phone: '',
  });
  const [errors, setErrors] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);

  const cartTotal = cart?.total || 0;
  const shippingFee = cartTotal >= 5000 ? 0 : 300;
  const orderTotal = cartTotal + shippingFee;

  const validateForm = () => {
    const newErrors = {};
    if (!shippingDetails.fullName.trim()) newErrors.fullName = 'Required';
    if (!shippingDetails.email.trim()) newErrors.email = 'Required';
    else if (!/\S+@\S+\.\S+/.test(shippingDetails.email)) newErrors.email = 'Invalid email';
    if (!shippingDetails.address.trim()) newErrors.address = 'Required';
    if (!shippingDetails.city.trim()) newErrors.city = 'Required';
    if (!shippingDetails.postalCode.trim()) newErrors.postalCode = 'Required';
    if (!shippingDetails.country.trim()) newErrors.country = 'Required';
    if (!shippingDetails.Phone.trim()) newErrors.Phone = 'Required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingDetails((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleContinue = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setCurrentStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOrderComplete = () => {
    clearCart();
    setOrderPlaced(true);
  };

  const handleCheckout = async () => {
    if (!validateForm()) {
      setCurrentStep(1);
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        items: cart.items.map((item) => ({
          product_id: item.product.id,
          quantity: item.quantity,
        })),
        shipping_details: {
          ...shippingDetails,
          shipping_fee: shippingFee,
        },
        status: 'Pending',
        email: shippingDetails.email,
      };

      const response = await api.post('/orders/', orderData);
      setOrder(response.data);

      const orderSummary = `Order Summary:\n\n${cart.items
        .map((item) => `${item.product.name} x ${item.quantity} - ${formatKes(item.product.price * item.quantity)}`)
        .join('\n')}\n\nSubtotal: ${formatKes(cartTotal)}\nShipping: ${
        shippingFee === 0 ? 'Free' : formatKes(shippingFee)
      }\nTotal: ${formatKes(orderTotal)}\nOrder ID: #${response.data?.id}\n\nShipping Details:\n${Object.entries(
        shippingDetails
      )
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n')}`;

      const whatsappUrl = getWhatsAppUrl(orderSummary);
      window.open(whatsappUrl, '_blank');
      toast.success('Order captured. Continue on WhatsApp to finalize.');
      handleOrderComplete();
    } catch (error) {
      console.error('Error placing order:', error);
      toast.error('There was an error processing your order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="bg-white min-h-screen">
        <div className="max-w-lg mx-auto px-4 py-16 sm:py-24 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Order Captured</h1>
          <p className="text-gray-500 mb-2">We have saved your order and opened WhatsApp for confirmation.</p>
          {order?.id && (
            <p className="text-sm text-gray-400 mb-8">
              Order ID: <span className="font-medium text-gray-700">#{order.id}</span>
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/products" className="inline-flex items-center justify-center bg-gray-900 text-white px-8 py-3 text-sm font-semibold rounded-lg hover:bg-gray-800">
              Continue Shopping
            </Link>
            <Link to="/orders" className="inline-flex items-center justify-center bg-white text-gray-900 px-8 py-3 text-sm font-semibold rounded-lg border border-gray-200 hover:border-gray-300">
              View Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isCartEmpty = !cart?.items || cart.items.length === 0;
  if (isCartEmpty) {
    return (
      <div className="bg-white min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Add some items before checking out.</p>
          <Link to="/products" className="inline-flex items-center bg-gray-900 text-white px-8 py-3 text-sm font-semibold rounded-lg hover:bg-gray-800">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-4 mb-6">
          {currentStep === 2 && (
            <button onClick={() => setCurrentStep(1)} className="text-gray-400 hover:text-gray-900">
              <FaArrowLeft className="h-4 w-4" />
            </button>
          )}
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Delivery Details</h1>
            <p className="mt-1 text-sm text-gray-500">Your order is finalized with our team on WhatsApp.</p>
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-7 xl:col-span-8">
            {currentStep === 1 && (
              <form onSubmit={handleContinue}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {shippingFields.map(({ key, label, type, placeholder, colSpan }) => (
                    <div key={key} className={colSpan === 'full' ? 'sm:col-span-2' : ''}>
                      <label htmlFor={key} className="block text-sm font-medium text-gray-700 mb-1.5">
                        {label}
                      </label>
                      <input
                        id={key}
                        type={type}
                        name={key}
                        value={shippingDetails[key]}
                        onChange={handleInputChange}
                        placeholder={placeholder}
                        className={`w-full px-4 py-3 text-sm bg-gray-50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 ${
                          errors[key] ? 'border-red-400 bg-red-50' : 'border-gray-200'
                        }`}
                      />
                      {errors[key] && <p className="mt-1 text-xs text-red-500">{errors[key]}</p>}
                    </div>
                  ))}
                </div>
                <button type="submit" className="mt-8 bg-gray-900 text-white px-10 py-3.5 rounded-lg text-sm font-semibold hover:bg-gray-800">
                  Continue
                </button>
              </form>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm font-semibold text-gray-900 mb-1">Confirmation channel</p>
                  <p className="text-sm text-gray-600">WhatsApp is mandatory for final confirmation and delivery coordination.</p>
                  <p className="text-xs text-gray-500 mt-2">No online payment is collected. Our team will confirm availability, delivery and payment instructions with you.</p>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  disabled={loading}
                  className={`w-full bg-[#25D366] text-white py-4 px-6 rounded-lg text-sm font-semibold hover:bg-[#1fb856] transition-colors flex items-center justify-center gap-2 ${
                    loading ? 'opacity-60 cursor-not-allowed' : ''
                  }`}
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <FaWhatsapp className="text-base" />
                  )}
                  {loading ? 'Processing...' : 'Place Order & Open WhatsApp'}
                </button>
                <p className="text-xs text-gray-500">Email receipt may take a few minutes. Please check spam/junk folder.</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 xl:col-span-4 mt-10 lg:mt-0">
            <div className="bg-gray-50 rounded-xl p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6">
                {cart.items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img src={item.product.image} alt={item.product.name} className="w-16 h-20 object-cover rounded-lg bg-white" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 line-clamp-2">{item.product.name}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        {formatKes(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-medium text-gray-900">{formatKes(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className="font-medium text-gray-900">{shippingFee === 0 ? 'Free' : formatKes(shippingFee)}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between">
                  <span className="text-base font-bold text-gray-900">Total</span>
                  <span className="text-lg font-bold text-gray-900">{formatKes(orderTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
