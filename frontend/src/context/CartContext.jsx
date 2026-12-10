import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const localData = localStorage.getItem('dk_kicks_cart');
      return localData ? JSON.parse(localData) : [];
    } catch {
      return [];
    }
  });

  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    localStorage.setItem('dk_kicks_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const addToCart = (product, selectedSize = 'UK 8', quantity = 1) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => (item.product === product._id || item.product === product.id) && item.size === selectedSize
      );

      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        showToast(`Updated quantity for ${product.name} (Size: ${selectedSize}) in cart!`);
        return updated;
      } else {
        const newItem = {
          product: product._id || product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          originalPrice: product.originalPrice || product.price,
          size: selectedSize,
          quantity: quantity,
          category: product.category,
        };
        showToast(`Added ${product.name} (Size: ${selectedSize}) to your cart!`);
        return [...prevItems, newItem];
      }
    });
  };

  const removeFromCart = (productId, size) => {
    setCartItems((prevItems) => {
      const filtered = prevItems.filter(
        (item) => !(item.product === productId && item.size === size)
      );
      showToast('Item removed from cart.');
      return filtered;
    });
  };

  const updateQuantity = (productId, size, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId, size);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.product === productId && item.size === size) {
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Calculations
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  // Free delivery for orders >= ₹999
  const deliveryFee = subtotal === 0 || subtotal >= 999 ? 0 : 99;
  const totalAmount = subtotal + deliveryFee;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        subtotal,
        deliveryFee,
        totalAmount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toastMessage,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div className="toast-container">
          <div className="toast">
            <span style={{ fontSize: '1.2rem' }}>👟</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>DK KICKS Notification</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{toastMessage}</div>
            </div>
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
