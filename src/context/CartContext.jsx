import { createContext, useContext, useMemo, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from './ToastContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('mrs_cart_items_v1', []);
  const { showToast } = useToast();

  const addToCart = useCallback(
    (product, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: Math.min(item.quantity + quantity, 10) }
              : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            slug: product.slug,
            name: product.name,
            brand: product.brand,
            price: product.price,
            originalPrice: product.originalPrice,
            image: product.images[0],
            category: product.category,
            quantity: Math.min(Math.max(quantity, 1), 10),
          },
        ];
      });
      showToast(`Added "${product.name}" to cart`);
    },
    [setItems, showToast]
  );

  const removeFromCart = useCallback(
    (productId) => {
      setItems((prev) => prev.filter((item) => item.id !== productId));
      showToast('Item removed from cart', 'info');
    },
    [setItems, showToast]
  );

  const updateQuantity = useCallback(
    (productId, quantity) => {
      if (quantity <= 0) {
        removeFromCart(productId);
        return;
      }
      setItems((prev) =>
        prev.map((item) =>
          item.id === productId ? { ...item, quantity: Math.min(quantity, 10) } : item
        )
      );
    },
    [setItems, removeFromCart]
  );

  const clearCart = useCallback(() => {
    setItems([]);
    showToast('Cart cleared', 'info');
  }, [setItems, showToast]);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const totalSavings = useMemo(
    () =>
      items.reduce((sum, item) => {
        const mrp = item.originalPrice && item.originalPrice > item.price ? item.originalPrice : item.price;
        return sum + (mrp - item.price) * item.quantity;
      }, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      totalSavings,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [items, itemCount, subtotal, totalSavings, addToCart, removeFromCart, updateQuantity, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

