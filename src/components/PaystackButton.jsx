import React from 'react';
import { usePaystackPayment } from 'react-paystack';

const PaystackButton = ({ amount, email, onSuccess, onClose }) => {
  const config = {
    reference: (new Date()).getTime().toString(),
    email: email,
    amount: Math.round(Number(amount || 0) * 100),
    publicKey: 'pk_live_054f2e8aef1991bd3e60f39c858be6563400cda2',
    currency: 'KES', 
  };

  const initializePayment = usePaystackPayment(config);

  const handlePaymentInitiation = () => {
    initializePayment(onSuccess, onClose);
  };

  return (
    <button 
      onClick={handlePaymentInitiation}
      className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
    >
      Pay with Paystack
    </button>
  );
};

export default PaystackButton;
