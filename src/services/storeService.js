// Shared data service layer for MRS products, categories, advertisements, and website settings.
// Currently backed by LocalStorage; structured so methods can be swapped to REST/GraphQL API calls.

import { PRODUCTS as INITIAL_PRODUCTS } from '../data/products';
import { CATEGORIES as INITIAL_CATEGORIES } from '../data/categories';

const KEYS = {
  PRODUCTS: 'mrs_products_v1',
  CATEGORIES: 'mrs_categories_v1',
  ADS: 'mrs_ads_v1',
  SETTINGS: 'mrs_settings_v1',
};

const DEFAULT_SETTINGS = {
  announcementText:
    'Sample Promotional Banner: Explore our curated electronics & home appliance showcase for Kumbakonam.',
  showAnnouncementBar: true,
  demoNoticeText:
    'Sample product prices, offers & availability are for demo purposes only. No live payments processed.',
};

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}

function normalizeProduct(product, idx = 0) {
  return {
    ...product,
    sku: product.sku || `MRS-${String(idx + 101).padStart(4, '0')}`,
    isVisible: product.isVisible !== false,
    isFeatured: Boolean(product.isFeatured),
    isDeal: Boolean(product.isDeal),
    inStock: product.inStock !== false,
    images: Array.isArray(product.images) && product.images.length > 0 ? product.images : ['/images/cat-tv.jpg'],
    features: Array.isArray(product.features) ? product.features : [],
    specifications: product.specifications && typeof product.specifications === 'object' ? product.specifications : {},
  };
}

export const storeService = {
  getProducts() {
    const stored = readJson(KEYS.PRODUCTS, null);
    if (Array.isArray(stored)) {
      return stored.map((p, idx) => normalizeProduct(p, idx));
    }
    const seeded = INITIAL_PRODUCTS.map((p, idx) => normalizeProduct(p, idx));
    writeJson(KEYS.PRODUCTS, seeded);
    return seeded;
  },

  saveProducts(products) {
    writeJson(KEYS.PRODUCTS, products);
  },

  getCategories() {
    const stored = readJson(KEYS.CATEGORIES, null);
    if (Array.isArray(stored)) {
      return stored;
    }
    writeJson(KEYS.CATEGORIES, INITIAL_CATEGORIES);
    return INITIAL_CATEGORIES;
  },

  saveCategories(categories) {
    writeJson(KEYS.CATEGORIES, categories);
  },

  getAds() {
    const stored = readJson(KEYS.ADS, null);
    return Array.isArray(stored) ? stored : [];
  },

  saveAds(ads) {
    writeJson(KEYS.ADS, ads);
  },

  getSettings() {
    const stored = readJson(KEYS.SETTINGS, null);
    if (stored && typeof stored === 'object') {
      return { ...DEFAULT_SETTINGS, ...stored };
    }
    writeJson(KEYS.SETTINGS, DEFAULT_SETTINGS);
    return DEFAULT_SETTINGS;
  },

  saveSettings(settings) {
    writeJson(KEYS.SETTINGS, settings);
  },

  resetDemoData() {
    const seededProducts = INITIAL_PRODUCTS.map((p, idx) => normalizeProduct(p, idx));
    writeJson(KEYS.PRODUCTS, seededProducts);
    writeJson(KEYS.CATEGORIES, INITIAL_CATEGORIES);
    writeJson(KEYS.ADS, []);
    writeJson(KEYS.SETTINGS, DEFAULT_SETTINGS);
    return {
      products: seededProducts,
      categories: INITIAL_CATEGORIES,
      ads: [],
      settings: DEFAULT_SETTINGS,
    };
  },
};

