import { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react';
import { storeService } from '../services/storeService';
import { deleteMediaFile } from '../services/mediaStorage';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => storeService.getProducts());
  const [categories, setCategories] = useState(() => storeService.getCategories());
  const [ads, setAds] = useState(() => storeService.getAds());
  const [settings, setSettings] = useState(() => storeService.getSettings());

  // Sync across tabs if LocalStorage is updated in another tab
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === 'mrs_products_v1') setProducts(storeService.getProducts());
      if (e.key === 'mrs_categories_v1') setCategories(storeService.getCategories());
      if (e.key === 'mrs_ads_v1') setAds(storeService.getAds());
      if (e.key === 'mrs_settings_v1') setSettings(storeService.getSettings());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // --- Products CRUD ---
  const addProduct = useCallback((productData) => {
    const id = productData.id || `prod-${Date.now()}`;
    const slug =
      productData.slug ||
      `${productData.brand}-${productData.name}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
        '-' +
        Date.now().toString(36).slice(-4);

    const newProduct = {
      ...productData,
      id,
      slug,
      popularity: productData.popularity ?? 80,
      rating: productData.rating ?? 4.5,
      isVisible: productData.isVisible !== false,
      inStock: productData.inStock !== false,
    };

    setProducts((prev) => {
      const next = [newProduct, ...prev];
      storeService.saveProducts(next);
      return next;
    });
    return newProduct;
  }, []);

  const updateProduct = useCallback((productId, updates) => {
    setProducts((prev) => {
      const next = prev.map((p) => (p.id === productId ? { ...p, ...updates } : p));
      storeService.saveProducts(next);
      return next;
    });
  }, []);

  const deleteProduct = useCallback((productId) => {
    setProducts((prev) => {
      const target = prev.find((p) => p.id === productId);
      if (target && Array.isArray(target.images)) {
        target.images.forEach((img) => deleteMediaFile(img));
      }
      const next = prev.filter((p) => p.id !== productId);
      storeService.saveProducts(next);
      return next;
    });
  }, []);

  const toggleProductVisibility = useCallback((productId) => {
    setProducts((prev) => {
      const next = prev.map((p) =>
        p.id === productId ? { ...p, isVisible: p.isVisible === false } : p
      );
      storeService.saveProducts(next);
      return next;
    });
  }, []);

  const toggleProductFeatured = useCallback((productId) => {
    setProducts((prev) => {
      const next = prev.map((p) =>
        p.id === productId ? { ...p, isFeatured: !p.isFeatured } : p
      );
      storeService.saveProducts(next);
      return next;
    });
  }, []);

  // --- Categories CRUD ---
  const addCategory = useCallback((categoryData) => {
    const slug =
      categoryData.slug ||
      categoryData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    const newCat = {
      ...categoryData,
      id: categoryData.id || slug || `cat-${Date.now()}`,
      slug,
    };
    setCategories((prev) => {
      const next = [...prev, newCat];
      storeService.saveCategories(next);
      return next;
    });
    return newCat;
  }, []);

  const updateCategory = useCallback((catId, updates) => {
    setCategories((prev) => {
      const next = prev.map((c) => (c.id === catId ? { ...c, ...updates } : c));
      storeService.saveCategories(next);
      return next;
    });
  }, []);

  const deleteCategory = useCallback((catId) => {
    setCategories((prev) => {
      const target = prev.find((c) => c.id === catId);
      if (target?.image) deleteMediaFile(target.image);
      const next = prev.filter((c) => c.id !== catId);
      storeService.saveCategories(next);
      return next;
    });
  }, []);

  // --- Advertisements CRUD ---
  const addAd = useCallback((adData) => {
    const newAd = {
      ...adData,
      id: adData.id || `ad-${Date.now()}`,
      priority: Number(adData.priority) || 1,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setAds((prev) => {
      const next = [newAd, ...prev];
      storeService.saveAds(next);
      return next;
    });
    return newAd;
  }, []);

  const updateAd = useCallback((adId, updates) => {
    setAds((prev) => {
      const next = prev.map((ad) =>
        ad.id === adId ? { ...ad, ...updates, updatedAt: Date.now() } : ad
      );
      storeService.saveAds(next);
      return next;
    });
  }, []);

  const deleteAd = useCallback((adId) => {
    setAds((prev) => {
      const target = prev.find((a) => a.id === adId);
      if (target?.imageRef) deleteMediaFile(target.imageRef);
      if (target?.videoRef) deleteMediaFile(target.videoRef);
      const next = prev.filter((a) => a.id !== adId);
      storeService.saveAds(next);
      return next;
    });
  }, []);

  const toggleAdActive = useCallback((adId) => {
    setAds((prev) => {
      const next = prev.map((ad) =>
        ad.id === adId ? { ...ad, isActive: !ad.isActive, updatedAt: Date.now() } : ad
      );
      storeService.saveAds(next);
      return next;
    });
  }, []);

  const selectSingleActiveAd = useCallback((adId) => {
    setAds((prev) => {
      const next = prev.map((ad) => ({
        ...ad,
        isActive: ad.id === adId,
        updatedAt: ad.id === adId ? Date.now() : ad.updatedAt,
      }));
      storeService.saveAds(next);
      return next;
    });
  }, []);

  // --- Settings ---
  const updateSettings = useCallback((updates) => {
    setSettings((prev) => {
      const next = { ...prev, ...updates };
      storeService.saveSettings(next);
      return next;
    });
  }, []);

  const resetDemoData = useCallback(() => {
    const reset = storeService.resetDemoData();
    setProducts(reset.products);
    setCategories(reset.categories);
    setAds(reset.ads);
    setSettings(reset.settings);
  }, []);

  const visibleProducts = useMemo(
    () => products.filter((p) => p.isVisible !== false),
    [products]
  );

  // All active ads sorted by priority (lowest priority number = highest priority)
  const activeAds = useMemo(() => {
    const activeOnes = ads.filter((ad) => ad.isActive);
    return [...activeOnes].sort((a, b) => {
      const pa = Number(a.priority) || 99;
      const pb = Number(b.priority) || 99;
      if (pa !== pb) return pa - pb;
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });
  }, [ads]);

  const activeAd = activeAds[0] || null;

  const value = useMemo(
    () => ({
      products,
      visibleProducts,
      categories,
      ads,
      activeAd,
      activeAds,
      settings,
      addProduct,
      updateProduct,
      deleteProduct,
      toggleProductVisibility,
      toggleProductFeatured,
      addCategory,
      updateCategory,
      deleteCategory,
      addAd,
      updateAd,
      deleteAd,
      toggleAdActive,
      selectSingleActiveAd,
      updateSettings,
      resetDemoData,
    }),
    [
      products,
      visibleProducts,
      categories,
      ads,
      activeAd,
      activeAds,
      settings,
      addProduct,
      updateProduct,
      deleteProduct,
      toggleProductVisibility,
      toggleProductFeatured,
      addCategory,
      updateCategory,
      deleteCategory,
      addAd,
      updateAd,
      deleteAd,
      toggleAdActive,
      selectSingleActiveAd,
      updateSettings,
      resetDemoData,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}

