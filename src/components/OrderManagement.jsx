import { useEffect, useState } from 'react';
import api from '../utils/api';

const OrderManagement = ({ isLoggedIn, userEmail }) => {
  const [orders, setOrders] = useState([]);
  const [email, setEmail] = useState(userEmail || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchOrders = async (lookupEmail) => {
    setLoading(true);
    setError('');
    try {
      const url = isLoggedIn
        ? '/orders/'
        : `/orders/?email=${encodeURIComponent(lookupEmail || '')}`;
      const response = await api.get(url);
      setOrders(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setOrders([]);
      setError('Could not load orders. Please check your email and try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchOrders();
    }
  }, [isLoggedIn]);

  const handleLookup = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter the email used for checkout.');
      return;
    }
    await fetchOrders(email.trim());
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Your Orders</h1>
      <p className="text-gray-500 mb-6">
        {isLoggedIn
          ? 'Here are your latest orders.'
          : 'Enter your checkout email to view your order history.'}
      </p>

      {!isLoggedIn && (
        <form onSubmit={handleLookup} className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
          <label htmlFor="order-email" className="block text-sm font-medium text-gray-700 mb-2">
            Checkout Email
          </label>
          <div className="flex gap-2">
            <input
              id="order-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
            <button
              type="submit"
              className="bg-gray-900 text-white px-4 py-2 text-sm font-semibold rounded-md hover:bg-gray-800"
            >
              View Orders
            </button>
          </div>
        </form>
      )}

      {error && <p className="text-sm text-red-600 mb-4">{error}</p>}
      {loading && <p className="text-sm text-gray-500">Loading orders...</p>}

      {!loading && orders.length === 0 && (
        <p className="text-sm text-gray-600">No orders found.</p>
      )}

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="border border-gray-200 rounded-lg p-4 bg-white">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-gray-900">Order #{order.id}</h2>
              <span className="text-sm text-gray-500">{order.status}</span>
            </div>
            <p className="text-sm text-gray-700 mb-3">
              Total: <span className="font-semibold">KES {Number(order.total_price || 0).toFixed(2)}</span>
            </p>
            <ul className="space-y-1">
              {(order.items || []).map((item) => (
                <li key={item.id} className="text-sm text-gray-600">
                  {item.product?.name || 'Product'} x {item.quantity} - KES {Number(item.price || 0).toFixed(2)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderManagement;
