import React, { createContext, useState, useEffect, useContext } from "react";
import api from "../utils/api";

export const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    console.log("Initial cart from localStorage:", savedCart);
    return savedCart ? JSON.parse(savedCart) : { items: [], total: 0 };
  });

  useEffect(() => {
    console.log("CartProvider mounted, fetching cart...");
    fetchCart();
  }, []);

  useEffect(() => {
    console.log("Cart updated, saving to localStorage:", cart);
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const fetchCart = async () => {
    console.log("Fetching cart from API...");
    try {
      const response = await api.get("/cart/view_cart/");
      console.log("API response:", response.data);
      if (response.data && Array.isArray(response.data.items)) {
        const processedItems = response.data.items.map((item) => ({
          id: item.id,
          product: {
            id: item.product.id,
            name: item.product.name,
            price: parseFloat(item.product.price),
            image: item.product.image,
          },
          quantity: item.quantity,
        }));

        const total = processedItems.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        );

        console.log("Setting cart from API:", {
          items: processedItems,
          total: total,
        });
        setCart({
          items: processedItems,
          total: total,
        });
      } else {
        console.log("Invalid or empty cart data from API, using local storage");
        const savedCart = localStorage.getItem("cart");
        if (savedCart) {
          console.log("Using saved cart from localStorage:", savedCart);
          setCart(JSON.parse(savedCart));
        } else {
          console.log("No saved cart in localStorage, setting empty cart");
          setCart({ items: [], total: 0 });
        }
      }
    } catch (error) {
      console.error("Error fetching cart:", error);
      console.log("Using local storage due to API error");
      const savedCart = localStorage.getItem("cart");
      if (savedCart) {
        console.log("Using saved cart from localStorage:", savedCart);
        setCart(JSON.parse(savedCart));
      } else {
        console.log("No saved cart in localStorage, setting empty cart");
        setCart({ items: [], total: 0 });
      }
    }
  };
  const addToCart = async (productId, quantity) => {
    try {
      console.log(
        `Adding product ${productId} to cart with quantity ${quantity}`
      );
      const response = await api.post("/cart/add_to_cart/", {
        product_id: productId,
        quantity,
      });

      if (response.data) {
        console.log("Add to cart response:", response.data);

        setCart((prevCart) => {
          const updatedItems = [...prevCart.items];
          const existingItemIndex = updatedItems.findIndex(
            (item) => item.product.id === productId
          );

          if (existingItemIndex !== -1) {
            updatedItems[existingItemIndex] = {
              ...updatedItems[existingItemIndex],
              quantity: response.data.items.find(
                (item) => item.product.id === productId
              ).quantity,
            };
          } else {
            const newItem = response.data.items.find(
              (item) => item.product.id === productId
            );
            if (newItem) {
              updatedItems.push({
                id: newItem.id,
                product: {
                  id: newItem.product.id,
                  name: newItem.product.name,
                  price: parseFloat(newItem.product.price),
                  image: newItem.product.image,
                },
                quantity: newItem.quantity,
              });
            }
          }

          const newTotal = updatedItems.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
          );

          const newCart = {
            items: updatedItems,
            total: newTotal,
          };

          localStorage.setItem("cart", JSON.stringify(newCart));
          return newCart;
        });

        return { success: true, message: "Product added to cart successfully" };
      }
      return { success: false, message: "Failed to add product to cart" };
    } catch (error) {
      console.error("Error adding product to cart:", error);
      if (error.response) {
        console.error("Response data:", error.response.data);
        return {
          success: false,
          message:
            error.response.data.message || "Failed to add product to cart",
        };
      }
      return { success: false, message: "Failed to add product to cart" };
    }
  };

  const updateQuantity = async (itemId, newQuantity) => {
    try {
      console.log(`Updating item ${itemId} quantity to ${newQuantity}`);

      if (newQuantity <= 0) {
        return await removeFromCart(itemId);
      }
      const response = await api.put('/cart/update_quantity/', {
        item_id: itemId,
        quantity: newQuantity
      });
      
      if (response.data && Array.isArray(response.data.items)) {
        console.log('Update quantity response:', response.data);
        
        setCart(prevCart => {
          const updatedItems = prevCart.items.map(item => {
            const updatedItem = response.data.items.find(i => i.id === item.id);
            if (updatedItem) {
              return {
                ...item,
                quantity: updatedItem.quantity
              };
            }
            return item;
          });
  
          const newTotal = updatedItems.reduce((sum, item) => 
            sum + (item.product.price * item.quantity), 0
          );
  
          const newCart = {
            items: updatedItems,
            total: newTotal
          };
          
          localStorage.setItem('cart', JSON.stringify(newCart));
          return newCart;
        });
        
        return { success: true, message: 'Cart updated successfully' };
      }
      return { success: false, message: 'Failed to update cart' };
    } catch (error) {
      console.error('Error updating cart item:', error);
      return { success: false, message: 'Failed to update cart' };
    }
  };
 
 
  const removeFromCart = async (itemId) => {
    try {
      console.log('Removing item from cart:', itemId);
      
      // First check if the item exists in our local cart state
      const itemExists = cart.items.some(item => item.id === itemId);
      
      if (!itemExists) {
        console.error('Item not found in local cart state:', itemId);
        console.log('Current cart items:', cart.items.map(item => item.id));
        throw new Error('Item not found in cart');
      }
      
      // Fix the API endpoint path - it should be /cart/remove_from_cart/ not /api/cart/remove_from_cart/
      const response = await api.post('/cart/remove_from_cart/', {
        item_id: itemId
      });
      
      console.log('Remove from cart response:', response.data);
      
      // Update the local cart state based on the response
      if (response.data && Array.isArray(response.data.items)) {
        const processedItems = response.data.items.map(item => ({
          id: item.id,
          product: {
            id: item.product.id,
            name: item.product.name,
            price: parseFloat(item.product.price),
            image: item.product.image
          },
          quantity: item.quantity
        }));
  
        const total = processedItems.reduce((sum, item) => 
          sum + (item.product.price * item.quantity), 0
        );
  
        setCart({
          items: processedItems,
          total: total
        });
      } else {
        // If we don't get a valid response, update the cart locally
        setCart(prevCart => {
          const updatedItems = prevCart.items.filter(item => item.id !== itemId);
          const newTotal = updatedItems.reduce((sum, item) => 
            sum + (item.product.price * item.quantity), 0
          );
          
          return {
            items: updatedItems,
            total: newTotal
          };
        });
      }
      
      return { success: true, message: 'Item removed from cart successfully' };
    } catch (error) {
      console.error('Error removing from cart:', error);
      if (error.response) {
        console.error('Response data:', error.response.data);
        console.error('Response status:', error.response.status);
        console.error('Response headers:', error.response.headers);
      } else if (error.request) {
        console.error('No response received:', error.request);
      } else {
        console.error('Error setting up request:', error.message);
      }
      
      // Even if the API call fails, update the local cart state
      setCart(prevCart => {
        const updatedItems = prevCart.items.filter(item => item.id !== itemId);
        const newTotal = updatedItems.reduce((sum, item) => 
          sum + (item.product.price * item.quantity), 0
        );
        
        return {
          items: updatedItems,
          total: newTotal
        };
      });
      
      return { success: false, message: 'Failed to remove item from cart' };
    }
  };

  const clearCart = async () => {
    try {
      console.log('Clearing cart');
      await api.delete('/cart/clear_cart/');
      const emptyCart = { items: [], total: 0 };
      setCart(emptyCart);
      localStorage.setItem('cart', JSON.stringify(emptyCart));
      return { success: true, message: 'Cart cleared successfully' };
    } catch (error) {
      console.error('Error clearing cart:', error);
      return { success: false, message: 'Failed to clear cart' };
    }
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
