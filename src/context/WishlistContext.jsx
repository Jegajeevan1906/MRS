import { createContext, useContext, useMemo, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from './ToastContext';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useLocalStorage('mrs_wishlist_items_v1', []);
  const { showToast } = useToast();

  const isInWishlist = useCallback(
    (productId) => items.some((item) => item.id === productId),
    [items]
  );

  const addToWishlist = useCallback(
    (product) => {
      setItems((prev) => {
        if (prev.some((item) => item.id === product.id)) return prev;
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
            inStock: product.inStock,
          },
        ];
      });
      showToast(`Saved "${product.name}" to wishlist`);
    },
    [setItems, showToast]
  );

  const removeFromWishlist = useCallback(
    (productId) => {
      setItems((prev) => prev.filter((item) => item.id !== productId));
      showToast('Removed from wishlist', 'info');
    },
    [setItems, showToast]
  );

  const toggleWishlist = useCallback(
    (product) => {
      if (isInWishlist(product.id)) {
        removeFromWishlist(product.id);
      } else {
        addToWishlist(product);
      }
    },
    [isInWishlist, removeFromWishlist, addToWishlist]
  );

  const value = useMemo(
    () => ({
      items,
      wishlistCount: items.length,
      isInWishlist,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
    }),
    [items, isInWishlist, addToWishlist, removeFromWishlist, toggleWishlist]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}

