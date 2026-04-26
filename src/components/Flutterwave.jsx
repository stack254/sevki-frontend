import React from 'react';
import { useFlutterwave, closePaymentModal } from 'flutterwave-react-v3';
import { FaCreditCard } from 'react-icons/fa';

const Flutterwave = ({ amount, customerInfo, onSuccess, onClose }) => {
  const config = {
    public_key: 'FLWPUBK-85377ccacb408061ca6a0d09bd2aaf7f-X',
    tx_ref: Date.now(),
    amount: amount,
    currency: 'KES',
    payment_options: 'card,mobilemoney,ussd',
    customer: {
      email: customerInfo.email,
      phone_number: customerInfo.phone,
      name: customerInfo.name,
    },
    customizations: {
      title: 'My store',
      description: 'Payment for items in cart',
      logo: 'https://st2.depositphotos.com/4403291/7418/v/450/depositphotos_74189661-stock-illustration-online-shop-log.jpg',
    },
  };

  const handleFlutterPayment = useFlutterwave(config);

  const handlePayment = () => {
    handleFlutterPayment({
      callback: (response) => {
        console.log(response);
        closePaymentModal();
        if (response.status === "successful") {
          onSuccess(response);
        } else {
          onClose();
        }
      },
      onClose: () => {
        onClose();
      },
    });
  };

  return (
    <button
      onClick={handlePayment}
      className="flex items-center justify-center w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition duration-300"
    >
      <FaCreditCard className="mr-2" />
      Pay with Flutterwave
    </button>
  );
};

export default Flutterwave;