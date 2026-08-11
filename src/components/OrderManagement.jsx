import { useCallback, useEffect, useState } from 'react';
import { FaBoxOpen, FaCheckCircle, FaSearch, FaShieldAlt } from 'react-icons/fa';
import api from '../utils/api';
import { formatKes } from '../utils/format';

const getStatusClasses = (status = '') => {
  const normalizedStatus = status.toLowerCase();
  if (normalizedStatus.includes('complete') || normalizedStatus.includes('delivered')) {
    return 'bg-green-100 text-green-800';
  }
  if (normalizedStatus.includes('cancel')) return 'bg-red-100 text-red-800';
  if (normalizedStatus.includes('confirm') || normalizedStatus.includes('process')) {
    return 'bg-blue-100 text-blue-800';
  }
  return 'bg-orange-100 text-orange-800';
};

const formatOrderDate = (value) => {
  if (!value) return '';
  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
};

const OrderManagement = ({ isLoggedIn, userEmail }) => {
  const [orders, setOrders] = useState([]);
  const [email, setEmail] = useState(userEmail || '');
  const [orderNumber, setOrderNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState('');

  const fetchOrders = useCallback(async (lookup = {}) => {
    setLoading(true);
    setError('');
    try {
      if (isLoggedIn) {
        const response = await api.get('/orders/');
        setOrders(Array.isArray(response.data) ? response.data : []);
      } else {
        const response = await api.get(
          `/orders/track/?order_id=${encodeURIComponent(lookup.orderNumber)}&email=${encodeURIComponent(lookup.email)}`
        );
        setOrders([response.data]);
      }
    } catch (requestError) {
      setOrders([]);
      if (requestError.response?.status === 404) {
        setError('We could not match that order number and email. Check your confirmation email and try again.');
      } else {
        setError('We could not load the order right now. Please try again shortly.');
      }
    } finally {
      setLoading(false);
      setHasSearched(true);
    }
  }, [isLoggedIn]);

  useEffect(() => {
    if (isLoggedIn) fetchOrders();
  }, [fetchOrders, isLoggedIn]);

  const handleLookup = async (event) => {
    event.preventDefault();
    if (!orderNumber.trim() || !email.trim()) {
      setError('Enter both the order number and checkout email.');
      return;
    }
    await fetchOrders({ orderNumber: orderNumber.trim().replace(/^#/, ''), email: email.trim() });
  };

  return (
    <div className="min-h-[70vh] bg-stone-50">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">Order support</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
            {isLoggedIn ? 'Your Orders' : 'Track Your Order'}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            {isLoggedIn
              ? 'Review your latest equipment orders and their current status.'
              : 'Enter the order number from your confirmation email and the email used at checkout.'}
          </p>
        </div>

        {!isLoggedIn && (
          <form onSubmit={handleLookup} className="mt-10 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="order-number" className="mb-1.5 block text-sm font-semibold text-gray-800">
                  Order Number
                </label>
                <input
                  id="order-number"
                  type="text"
                  inputMode="numeric"
                  value={orderNumber}
                  onChange={(event) => setOrderNumber(event.target.value)}
                  placeholder="e.g. 1042"
                  autoComplete="off"
                  className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:bg-white"
                />
              </div>
              <div>
                <label htmlFor="order-email" className="mb-1.5 block text-sm font-semibold text-gray-800">
                  Checkout Email
                </label>
                <input
                  id="order-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:bg-white"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gray-950 px-5 py-3.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:cursor-wait disabled:opacity-60 sm:w-auto"
            >
              <FaSearch className="h-3 w-3" /> {loading ? 'Finding order…' : 'Find My Order'}
            </button>
            <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-gray-500">
              <FaShieldAlt className="mt-0.5 flex-shrink-0 text-green-600" />
              We use both details to match your order. Delivery and contact information are never shown here.
            </p>
          </form>
        )}

        {error && (
          <div className="mt-6 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
            {error}
          </div>
        )}

        {loading && isLoggedIn && <p className="mt-8 text-center text-sm text-gray-500">Loading orders…</p>}

        {!loading && hasSearched && orders.length === 0 && !error && (
          <div className="mt-8 rounded-2xl border border-gray-200 bg-white px-6 py-12 text-center">
            <FaBoxOpen className="mx-auto h-7 w-7 text-gray-300" />
            <p className="mt-3 text-sm text-gray-600">No orders found.</p>
          </div>
        )}

        <div className="mt-8 space-y-5">
          {orders.map((order) => (
            <article key={order.id} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Order number</p>
                  <h2 className="mt-1 text-xl font-bold text-gray-950">#{order.id}</h2>
                  {order.created_at && <p className="mt-1 text-xs text-gray-500">Placed {formatOrderDate(order.created_at)}</p>}
                </div>
                <span className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${getStatusClasses(order.status)}`}>
                  <FaCheckCircle className="h-3 w-3" /> {order.status}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="space-y-4">
                  {(order.items || []).map((item) => (
                    <div key={item.id} className="flex items-center gap-4">
                      {item.product?.image ? (
                        <img src={item.product.image} alt="" className="h-14 w-14 rounded-lg bg-stone-100 object-contain p-1" />
                      ) : (
                        <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-stone-100">
                          <FaBoxOpen className="text-gray-300" />
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-gray-900">{item.product?.name || 'Equipment item'}</p>
                        <p className="mt-1 text-sm text-gray-500">Quantity: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">{formatKes(item.price)}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                  <span className="text-sm text-gray-500">Order total</span>
                  <span className="text-lg font-bold text-gray-950">{formatKes(order.total_price)}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderManagement;
