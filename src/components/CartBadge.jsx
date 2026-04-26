import React from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

const CartBadge = () => {
  const { cart } = useCart();
  const itemCount = cart.items.reduce((count, item) => count + item.quantity, 0);
  
  return (
    <div className="relative">
      <FaShoppingCart className="h-6 w-6" />
      {itemCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full h-5 w-5 flex items-center justify-center text-xs">
          {itemCount}
        </span>
      )}
    </div>
  );
};

export default CartBadge;