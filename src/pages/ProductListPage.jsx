import { useState, useMemo, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X, Search, RotateCcw } from 'lucide-react';
import { BRANDS } from '../data/brands';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-15k', label: 'Under ₹15,000', min: 0, max: 15000 },
  { id: '15k-35k', label: '₹15,000 – ₹35,000', min: 15000, max: 35000 },
  { id: '35k-60k', label: '₹35,000 – ₹60,000', min: 35000, max: 60000 },
  { id: 'above-60k', label: 'Above ₹60,000', min: 60000, max: Infinity },
];

function FilterControls({
  categories,
  searchText,
  setSearchText,
  selectedCategory,
  setSelectedCategory,
  selectedBrands,
  toggleBrand,
  priceRangeId,
  setPriceRangeId,
  onlyInStock,
  setOnlyInStock,
  clearAllFilters,
}) {
  return (
    <div className="space-y-6">
      <div>
        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
          Search Catalogue
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Filter by keyword..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-navy-900 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
          Category
        </h3>
        <div className="space-y-1.5">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
            <input
              type="radio"
              name="category"
              checked={selectedCategory === 'all'}
              onChange={() => setSelectedCategory('all')}
              className="accent-navy-900"
            />
            <span>All Categories</span>
          </label>
          {categories.map((cat) => (
            <label
              key={cat.id}
              className="flex cursor-pointer items-center gap-2 text-sm text-slate-700"
            >
              <input
                type="radio"
                name="category"
                checked={selectedCategory === cat.slug}
                onChange={() => setSelectedCategory(cat.slug)}
                className="accent-navy-900"
              />
              <span>{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
          Brand (Sample)
        </h3>
        <div className="grid grid-cols-2 gap-1.5">
          {BRANDS.map((brand) => (
            <label
              key={brand.id}
              className="flex cursor-pointer items-center gap-2 text-sm text-slate-700"
            >
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand.name)}
                onChange={() => toggleBrand(brand.name)}
                className="rounded accent-navy-900"
              />
              <span className="truncate">{brand.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
          Price Range (Demo)
        </h3>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((range) => (
            <label
              key={range.id}
              className="flex cursor-pointer items-center gap-2 text-sm text-slate-700"
            >
              <input
                type="radio"
                name="priceRange"
                checked={priceRangeId === range.id}
                onChange={() => setPriceRangeId(range.id)}
                className="accent-navy-900"
              />
              <span>{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
          Availability (Demo Data)
        </h3>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => setOnlyInStock(e.target.checked)}
            className="rounded accent-navy-900"
          />
          <span>In Stock Only</span>
        </label>
      </div>

      <button
        type="button"
        onClick={clearAllFilters}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Clear All Filters
      </button>
    </div>
  );
}

export default function ProductListPage() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { visibleProducts, categories } = useStore();

  const initialQuery = searchParams.get('q') || '';
  const initialBrand = searchParams.get('brand') || '';

  const [searchText, setSearchText] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(slug || 'all');
  const [selectedBrands, setSelectedBrands] = useState(
    initialBrand ? [initialBrand] : []
  );
  const [priceRangeId, setPriceRangeId] = useState('all');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState('popularity');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync URL params when navigating between categories or searches
  useEffect(() => {
    setSelectedCategory(slug || 'all');
  }, [slug]);

  useEffect(() => {
    setSearchText(searchParams.get('q') || '');
    const brandParam = searchParams.get('brand');
    if (brandParam) {
      setSelectedBrands([brandParam]);
    }
  }, [searchParams]);

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);

  const toggleBrand = (brandName) => {
    setSelectedBrands((prev) =>
      prev.includes(brandName)
        ? prev.filter((b) => b !== brandName)
        : [...prev, brandName]
    );
  };

  const clearAllFilters = () => {
    setSearchText('');
    setSelectedCategory(slug || 'all');
    setSelectedBrands([]);
    setPriceRangeId('all');
    setOnlyInStock(false);
    setSortBy('popularity');
    if (searchParams.toString()) {
      setSearchParams({});
    }
  };

  const filteredProducts = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === priceRangeId) || PRICE_RANGES[0];
    const query = searchText.trim().toLowerCase();

    return visibleProducts.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
        return false;
      }
      if (product.price < range.min || product.price > range.max) {
        return false;
      }
      if (onlyInStock && !product.inStock) {
        return false;
      }
      if (query) {
        const match =
          product.name.toLowerCase().includes(query) ||
          product.brand.toLowerCase().includes(query) ||
          product.categoryName.toLowerCase().includes(query) ||
          product.shortDescription.toLowerCase().includes(query);
        if (!match) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return b.popularity - a.popularity;
    });
  }, [visibleProducts, selectedCategory, selectedBrands, priceRangeId, onlyInStock, searchText, sortBy]);

  const filterPanelProps = {
    categories,
    searchText,
    setSearchText,
    selectedCategory,
    setSelectedCategory,
    selectedBrands,
    toggleBrand,
    priceRangeId,
    setPriceRangeId,
    onlyInStock,
    setOnlyInStock,
    clearAllFilters,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
      {/* Breadcrumb & Header */}
      <div className="mb-6 border-b border-slate-200 pb-5">
        <nav className="mb-2 text-xs text-slate-500">
          <Link to="/" className="hover:text-navy-900">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="font-medium text-navy-950">
            {activeCategoryObj ? activeCategoryObj.name : 'All Products'}
          </span>
        </nav>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-2xl font-bold text-navy-950 sm:text-3xl">
              {activeCategoryObj ? activeCategoryObj.name : 'All Electronics & Appliances'}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {activeCategoryObj
                ? activeCategoryObj.description
                : 'Sample product catalogue for demonstration. Contact MRS showrooms for live stock and pricing.'}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-28 rounded-xl border border-slate-200 bg-white p-5">
            <FilterControls {...filterPanelProps} />
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-950 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>

            <div className="ml-auto flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs font-medium text-slate-600">
                Sort by:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-950 focus:border-navy-900 focus:outline-none"
              >
                <option value="popularity">Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
              <p className="font-display text-lg font-bold text-navy-950">
                No matching sample products found
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Try adjusting your search keywords, brand selection, or price range.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-navy-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5">
              <span className="font-display text-sm font-bold text-navy-950">
                Filter Products
              </span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <FilterControls {...filterPanelProps} />
            </div>
            <div className="border-t border-slate-200 p-4">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-full rounded-lg bg-navy-900 py-2.5 text-sm font-semibold text-white"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
