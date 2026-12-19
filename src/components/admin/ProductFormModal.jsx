import { useState } from 'react';
import { X, Upload, Trash2, Plus, RefreshCw } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { BRANDS } from '../../data/brands';
import { saveMediaFile } from '../../services/mediaStorage';
import { calculateDiscountPercent } from '../../utils/formatters';
import MediaRenderer from '../MediaRenderer';

export default function ProductFormModal({ product, onClose, onSave }) {
  const { categories } = useStore();
  const isEditing = Boolean(product);

  const defaultCategory = categories[0] || { slug: 'televisions', name: 'Televisions' };

  const [name, setName] = useState(product?.name || '');
  const [sku, setSku] = useState(
    product?.sku || `MRS-${Math.floor(1000 + Math.random() * 9000)}`
  );
  const [brand, setBrand] = useState(product?.brand || BRANDS[0].name);
  const [categorySlug, setCategorySlug] = useState(
    product?.category || defaultCategory.slug
  );
  const [images, setImages] = useState(
    product?.images?.length ? product.images : []
  );
  const [originalPrice, setOriginalPrice] = useState(
    product?.originalPrice ? String(product.originalPrice) : ''
  );
  const [price, setPrice] = useState(product?.price ? String(product.price) : '');
  const [shortDescription, setShortDescription] = useState(
    product?.shortDescription || ''
  );
  const [description, setDescription] = useState(product?.description || '');
  const [featuresText, setFeaturesText] = useState(
    Array.isArray(product?.features) ? product.features.join('\n') : ''
  );
  const [specRows, setSpecRows] = useState(() => {
    const entries = Object.entries(product?.specifications || {});
    return entries.length > 0
      ? entries.map(([k, v]) => ({ key: k, value: String(v) }))
      : [{ key: '', value: '' }];
  });
  const [inStock, setInStock] = useState(product?.inStock !== false);
  const [isFeatured, setIsFeatured] = useState(Boolean(product?.isFeatured));
  const [isVisible, setIsVisible] = useState(product?.isVisible !== false);
  const [isDeal, setIsDeal] = useState(Boolean(product?.isDeal));

  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const mrpNum = Number(originalPrice) || 0;
  const sellNum = Number(price) || 0;
  const autoDiscount = calculateDiscountPercent(mrpNum, sellNum);

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploading(true);
    try {
      const savedRefs = await Promise.all(files.map((file) => saveMediaFile(file)));
      setImages((prev) => [...prev, ...savedRefs]);
    } catch {
      setError('Failed to store uploaded image in browser storage.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleReplaceImage = async (index, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const ref = await saveMediaFile(file);
      setImages((prev) => prev.map((img, i) => (i === index ? ref : img)));
    } catch {
      setError('Failed to replace image.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleRemoveImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSpecChange = (index, field, val) => {
    setSpecRows((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [field]: val } : row))
    );
  };

  const handleAddSpecRow = () => {
    setSpecRows((prev) => [...prev, { key: '', value: '' }]);
  };

  const handleRemoveSpecRow = (index) => {
    setSpecRows((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Product name is required.');
      return;
    }
    if (!sku.trim()) {
      setError('Product ID / SKU is required.');
      return;
    }
    if (sellNum <= 0) {
      setError('Selling price must be greater than 0.');
      return;
    }
    if (mrpNum > 0 && sellNum > mrpNum) {
      setError('Selling price cannot exceed MRP.');
      return;
    }

    const catObj = categories.find((c) => c.slug === categorySlug);
    const specifications = {};
    specRows.forEach((r) => {
      if (r.key.trim() && r.value.trim()) {
        specifications[r.key.trim()] = r.value.trim();
      }
    });

    const features = featuresText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const finalImages =
      images.length > 0 ? images : [catObj?.image || '/images/cat-tv.jpg'];

    onSave({
      name: name.trim(),
      sku: sku.trim(),
      brand: brand.trim(),
      category: categorySlug,
      categoryName: catObj?.name || categorySlug,
      images: finalImages,
      originalPrice: mrpNum > 0 ? mrpNum : sellNum,
      price: sellNum,
      shortDescription: shortDescription.trim(),
      description: description.trim() || shortDescription.trim(),
      features,
      specifications,
      inStock,
      isFeatured,
      isVisible,
      isDeal,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/60 p-2 backdrop-blur-xs sm:p-4"
      onClick={onClose}
    >
      <div
        className="my-2 w-full max-w-3xl rounded-2xl border border-slate-200 bg-white shadow-2xl sm:my-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="font-display text-lg font-bold text-navy-950">
            {isEditing ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {error && (
            <div className="rounded-lg border border-crimson-200 bg-crimson-50 px-4 py-2.5 text-xs font-semibold text-crimson-700">
              {error}
            </div>
          )}

          {/* 1 & 2: Name + SKU */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., 55-inch 4K QLED Smart TV"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Product ID / SKU *
              </label>
              <input
                type="text"
                required
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                placeholder="MRS-1001"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
              />
            </div>
          </div>

          {/* 3 & 4: Brand + Category */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Brand *
              </label>
              <input
                type="text"
                list="mrs-brands-list"
                required
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
              />
              <datalist id="mrs-brands-list">
                {BRANDS.map((b) => (
                  <option key={b.id} value={b.name} />
                ))}
              </datalist>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Category *
              </label>
              <select
                value={categorySlug}
                onChange={(e) => setCategorySlug(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 5: Multiple Product Images */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">
                Product Images (Stored in IndexedDB)
              </label>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-navy-950 hover:bg-slate-100">
                <Upload className="h-3.5 w-3.5" />
                {uploading ? 'Uploading...' : 'Upload Images'}
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>

            {images.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {images.map((img, idx) => (
                  <div
                    key={`${img}-${idx}`}
                    className="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2"
                  >
                    <MediaRenderer
                      src={img}
                      alt={`Product ${idx + 1}`}
                      className="h-24 w-full object-contain"
                    />
                    <div className="mt-2 flex items-center justify-between gap-1">
                      <label className="inline-flex cursor-pointer items-center gap-1 rounded bg-white px-2 py-1 text-[11px] font-medium text-slate-700 shadow-xs hover:bg-slate-100">
                        <RefreshCw className="h-3 w-3" />
                        Replace
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleReplaceImage(idx, e)}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        aria-label="Remove image"
                        className="rounded bg-white p-1 text-crimson-600 shadow-xs hover:bg-crimson-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-xs text-slate-500">
                No images uploaded yet. If left empty, the category default image will be used.
              </div>
            )}
          </div>

          {/* 6, 7, 8: MRP, Selling Price, Auto Discount */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                MRP (₹)
              </label>
              <input
                type="number"
                min="0"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                placeholder="e.g., 59900"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Selling Price (₹) *
              </label>
              <input
                type="number"
                min="1"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g., 44990"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Discount (Auto-Calculated)
              </label>
              <div className="flex h-[38px] items-center rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-bold text-emerald-700">
                {autoDiscount > 0 ? `${autoDiscount}% OFF` : '0%'}
              </div>
            </div>
          </div>

          {/* 9 & 10: Descriptions */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Short Description
            </label>
            <input
              type="text"
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="Concise 1-line product summary"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Detailed Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detailed overview of the product..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Key Features (One per line)
            </label>
            <textarea
              rows={3}
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              placeholder="4K Ultra HD Display&#10;Smart Inverter Compressor"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
            />
          </div>

          {/* 11: Product Specifications */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">
                Product Specifications
              </label>
              <button
                type="button"
                onClick={handleAddSpecRow}
                className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Spec Row
              </button>
            </div>
            <div className="space-y-2">
              {specRows.map((row, idx) => (
                <div key={idx} className="flex flex-col gap-2 rounded-lg border border-slate-100 bg-slate-50/70 p-2 sm:flex-row sm:items-center sm:border-0 sm:bg-transparent sm:p-0">
                  <input
                    type="text"
                    value={row.key}
                    onChange={(e) => handleSpecChange(idx, 'key', e.target.value)}
                    placeholder="Spec name (e.g., Capacity)"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs focus:border-navy-900 focus:outline-none sm:w-1/3"
                  />
                  <div className="flex flex-1 items-center gap-2">
                    <input
                      type="text"
                      value={row.value}
                      onChange={(e) => handleSpecChange(idx, 'value', e.target.value)}
                      placeholder="Value (e.g., 322 Litres)"
                      className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs focus:border-navy-900 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveSpecRow(idx)}
                      aria-label="Remove specification row"
                      className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-crimson-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 12, 13, 14: Stock, Featured, Visibility, Deal */}
          <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-4">
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
                className="rounded accent-navy-900"
              />
              In Stock
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={isVisible}
                onChange={(e) => setIsVisible(e.target.checked)}
                className="rounded accent-navy-900"
              />
              Visible on Site
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="rounded accent-navy-900"
              />
              Featured Product
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={isDeal}
                onChange={(e) => setIsDeal(e.target.checked)}
                className="rounded accent-navy-900"
              />
              Deal of the Day
            </label>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploading}
              className="rounded-lg bg-navy-900 px-6 py-2.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
            >
              {isEditing ? 'Save Changes' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

