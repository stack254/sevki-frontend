import api from '../utils/api';
import { toast } from 'react-toastify';

const CashOnDeliveryHandler = ({ order, onOrderComplete }) => {
  const handleConfirmOrder = async () => {
    try {
      // Send order data to backend
      const response = await api.post('/orders/create', {
        ...order,
        payment_method: 'cod'
      });
      
      // Check if response exists and has a status
      if (response && response.status === 201) {
        // Order created successfully
        const createdOrder = response.data;
        
        // Generate order summary
        const summary = `Order #${createdOrder.id} confirmed:\n` +
          `Total: KES ${createdOrder.total_price.toFixed(2)}\n` +
          `Items: ${createdOrder.items.map(item => `${item.product.name} (${item.quantity})`).join(', ')}`;
        
        // Log order summary to console (for buyer)
        console.log('Order Summary:', summary);
        
        // Show confirmation notification to buyer
        toast.success('Order confirmed! The seller has been notified.');
        
        // Call the onOrderComplete callback
        onOrderComplete();
      } else {
        throw new Error('Unexpected response from server');
      }
    } catch (error) {
      console.error('Error confirming order:', error);
      
      // Provide more detailed error information
      if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        console.error('Error data:', error.response.data);
        console.error('Error status:', error.response.status);
        console.error('Error headers:', error.response.headers);
      } else if (error.request) {
        // The request was made but no response was received
        console.error('No response received:', error.request);
      } else {
        // Something happened in setting up the request that triggered an Error
        console.error('Error message:', error.message);
      }
      
      toast.error('Failed to confirm order. Please try again.');
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 mt-4">
      <h3 className="text-xl font-semibold mb-4">Cash on Delivery</h3>
      <p className="mb-4">Confirm your order for Cash on Delivery</p>
      <button
        onClick={handleConfirmOrder}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Confirm Order
      </button>
    </div>
  );
};

export default CashOnDeliveryHandler;