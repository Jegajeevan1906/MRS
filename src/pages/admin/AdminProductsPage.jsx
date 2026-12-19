import { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  LayoutGrid,
  List,
  Star,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import { formatINR } from '../../utils/formatters';
import MediaRenderer from '../../components/MediaRenderer';
import ProductFormModal from '../../components/admin/ProductFormModal';
import ConfirmDialog from '../../components/admin/ConfirmDialog';

export default function AdminProductsPage() {
  const {
    products,
    categories,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleProductVisibility,
    toggleProductFeatured,
  } = useStore();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'grid' : 'table'
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products
      .filter((p) => {
        if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
        if (q) {
          return (
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            (p.sku || '').toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return 0;
      });
  }, [products, search, categoryFilter, sortBy]);

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleSaveProduct = (data) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, data);
      showToast(`Updated "${data.name}"`);
    } else {
      addProduct(data);
      showToast(`Added "${data.name}" to storefront`);
    }
    setModalOpen(false);
    setEditingProduct(null);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    deleteProduct(deleteTarget.id);
    showToast(`Deleted "${deleteTarget.name}"`, 'info');
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-950">
            Product Management
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Changes sync immediately with the customer-facing MRS storefront.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 rounded-lg bg-crimson-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-crimson-700"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative min-w-[200px] flex-1 max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, brand, SKU..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-navy-900 focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by category"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-navy-950 focus:border-navy-900 focus:outline-none"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-navy-950 focus:border-navy-900 focus:outline-none"
          >
            <option value="newest">Default Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name (A-Z)</option>
          </select>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1">
          <button
            type="button"
            onClick={() => setViewMode('table')}
            aria-label="Table view"
            className={`rounded-md p-1.5 ${
              viewMode === 'table'
                ? 'bg-white text-navy-950 shadow-xs'
                : 'text-slate-500 hover:text-navy-950'
            }`}
          >
            <List className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
            className={`rounded-md p-1.5 ${
              viewMode === 'grid'
                ? 'bg-white text-navy-950 shadow-xs'
                : 'text-slate-500 hover:text-navy-950'
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Table View */}
      {viewMode === 'table' ? (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Brand</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">MRP</th>
                  <th className="px-4 py-3">Selling Price</th>
                  <th className="px-4 py-3">Availability</th>
                  <th className="px-4 py-3">Visibility</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProducts.map((product) => {
                  const visible = product.isVisible !== false;
                  return (
                    <tr key={product.id} className="hover:bg-slate-50/60">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <MediaRenderer
                            src={product.images[0]}
                            alt={product.name}
                            className="h-11 w-11 shrink-0 rounded-lg bg-slate-50 object-contain p-1"
                          />
                          <div className="min-w-0 max-w-xs">
                            <p className="truncate font-semibold text-navy-950">
                              {product.name}
                            </p>
                            <p className="text-[11px] text-slate-400">
                              SKU: {product.sku}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs font-medium text-slate-700">
                        {product.brand}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">
                        {product.categoryName}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-400 line-through">
                        {formatINR(product.originalPrice)}
                      </td>
                      <td className="px-4 py-3 font-display text-sm font-bold text-navy-950">
                        {formatINR(product.price)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                            product.inStock
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {product.inStock ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => {
                            toggleProductVisibility(product.id);
                            showToast(
                              visible
                                ? `Hid "${product.name}" from storefront`
                                : `Published "${product.name}" to storefront`,
                              'info'
                            );
                          }}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                            visible
                              ? 'bg-sky-50 text-sky-700 hover:bg-sky-100'
                              : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                          }`}
                        >
                          {visible ? (
                            <>
                              <Eye className="h-3 w-3" /> Visible
                            </>
                          ) : (
                            <>
                              <EyeOff className="h-3 w-3" /> Hidden
                            </>
                          )}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleProductFeatured(product.id)}
                            title="Toggle Featured"
                            className={`rounded-lg p-1.5 ${
                              product.isFeatured
                                ? 'bg-amber-50 text-amber-600'
                                : 'text-slate-400 hover:bg-slate-100'
                            }`}
                          >
                            <Star
                              className={`h-4 w-4 ${
                                product.isFeatured ? 'fill-current' : ''
                              }`}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(product)}
                            aria-label={`Edit ${product.name}`}
                            className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-navy-950"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(product)}
                            aria-label={`Delete ${product.name}`}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-crimson-50 hover:text-crimson-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Grid View with Empty "+ Add New Product" Card */
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <button
            type="button"
            onClick={handleOpenAdd}
            className="flex min-h-[280px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white p-6 text-center transition-colors hover:border-crimson-600 hover:bg-crimson-50/30"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-navy-900">
              <Plus className="h-7 w-7" />
            </div>
            <span className="mt-3 font-display text-base font-bold text-navy-950">
              Add New Product
            </span>
            <span className="mt-1 text-xs text-slate-500">
              Click to create a new storefront item
            </span>
          </button>

          {filteredProducts.map((product) => {
            const visible = product.isVisible !== false;
            return (
              <div
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="relative aspect-[4/3] rounded-lg bg-slate-50 p-3">
                  <MediaRenderer
                    src={product.images[0]}
                    alt={product.name}
                    className="h-full w-full object-contain"
                  />
                  <span
                    className={`absolute left-2 top-2 rounded px-2 py-0.5 text-[10px] font-bold ${
                      visible
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-600 text-white'
                    }`}
                  >
                    {visible ? 'Visible' : 'Hidden'}
                  </span>
                </div>

                <div className="mt-3 flex-1">
                  <p className="text-[11px] font-semibold uppercase text-slate-400">
                    {product.brand} • {product.categoryName}
                  </p>
                  <h3 className="mt-0.5 line-clamp-2 font-display text-sm font-bold text-navy-950">
                    {product.name}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-base font-bold text-navy-950">
                      {formatINR(product.price)}
                    </span>
                    <span className="text-xs text-slate-400 line-through">
                      {formatINR(product.originalPrice)}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(product)}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-slate-200 py-1.5 text-xs font-semibold text-navy-950 hover:bg-slate-50"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleProductVisibility(product.id)}
                    className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
                    title="Toggle visibility"
                  >
                    {visible ? (
                      <Eye className="h-4 w-4" />
                    ) : (
                      <EyeOff className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(product)}
                    className="rounded-lg border border-slate-200 p-1.5 text-crimson-600 hover:bg-crimson-50"
                    title="Delete product"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {modalOpen && (
        <ProductFormModal
          product={editingProduct}
          onClose={() => {
            setModalOpen(false);
            setEditingProduct(null);
          }}
          onSave={handleSaveProduct}
        />
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Product"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? It will be removed from the customer storefront immediately.`}
        confirmLabel="Delete Product"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

