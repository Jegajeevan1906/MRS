import { useState } from 'react';
import { X, Upload, Trash2, Eye } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { saveMediaFile } from '../../services/mediaStorage';
import { AdPopupContent } from '../AdPopupModal';
import MediaRenderer from '../MediaRenderer';

export default function AdEditorModal({ ad, onClose, onSave }) {
  const { products } = useStore();
  const isEditing = Boolean(ad);

  const [name, setName] = useState(ad?.name || '');
  const [title, setTitle] = useState(ad?.title || '');
  const [description, setDescription] = useState(ad?.description || '');
  const [imageRef, setImageRef] = useState(ad?.imageRef || '');
  const [videoRef, setVideoRef] = useState(ad?.videoRef || '');
  const [redirectUrl, setRedirectUrl] = useState(ad?.redirectUrl || '');
  const [productSlug, setProductSlug] = useState(ad?.productSlug || '');
  const [whatsappNumber, setWhatsappNumber] = useState(ad?.whatsappNumber || '');
  const [phoneNumber, setPhoneNumber] = useState(ad?.phoneNumber || '');
  const [mapsUrl, setMapsUrl] = useState(ad?.mapsUrl || '');
  const [ctaText, setCtaText] = useState(ad?.ctaText ?? 'SEE');
  const [displayDuration, setDisplayDuration] = useState(
    ad?.displayDuration ? String(ad.displayDuration) : ''
  );
  const [isActive, setIsActive] = useState(ad?.isActive ?? true);
  const [frequency, setFrequency] = useState(ad?.frequency || 'every_visit');
  const [priority, setPriority] = useState(ad?.priority ? String(ad.priority) : '1');

  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [mobileTab, setMobileTab] = useState('form');

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const ref = await saveMediaFile(file);
      setImageRef(ref);
    } catch {
      setError('Failed to save promotional image.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleVideoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const ref = await saveMediaFile(file);
      setVideoRef(ref);
    } catch {
      setError('Failed to save promotional video.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Advertisement name is required.');
      return;
    }
    if (!imageRef && !videoRef && !title.trim()) {
      setError('Provide at least an image, video, or advertisement title.');
      return;
    }

    onSave({
      name: name.trim(),
      title: title.trim(),
      description: description.trim(),
      imageRef,
      videoRef,
      redirectUrl: redirectUrl.trim(),
      productSlug: productSlug.trim(),
      whatsappNumber: whatsappNumber.trim(),
      phoneNumber: phoneNumber.trim(),
      mapsUrl: mapsUrl.trim(),
      ctaText: ctaText.trim(),
      displayDuration: Number(displayDuration) || 0,
      isActive,
      frequency,
      priority: Number(priority) || 1,
    });
  };

  const livePreviewAd = {
    id: ad?.id || 'preview',
    name,
    title,
    description,
    imageRef,
    videoRef,
    redirectUrl,
    productSlug,
    whatsappNumber,
    phoneNumber,
    mapsUrl,
    ctaText,
    displayDuration: Number(displayDuration) || 0,
    isActive,
    frequency,
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/65 p-2 backdrop-blur-xs sm:p-4"
      onClick={onClose}
    >
      <div
        className="my-2 w-full max-w-6xl rounded-2xl border border-slate-200 bg-white shadow-2xl sm:my-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5 sm:px-6 sm:py-4">
          <h2 className="font-display text-base font-bold text-navy-950 sm:text-lg">
            {isEditing ? 'Edit Advertisement' : 'Create Advertisement'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close advertisement editor"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile Tab Switcher (Form vs Live Preview) */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-4 py-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileTab('form')}
            className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-colors ${
              mobileTab === 'form'
                ? 'bg-white text-navy-950 shadow-xs'
                : 'text-slate-500'
            }`}
          >
            Edit Details
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('preview')}
            className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-colors ${
              mobileTab === 'preview'
                ? 'bg-white text-navy-950 shadow-xs'
                : 'text-slate-500'
            }`}
          >
            Live Preview
          </button>
        </div>

        <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-12">
          {/* Left: Form */}
          <form
            onSubmit={handleSubmit}
            className={`space-y-4 lg:col-span-7 ${
              mobileTab === 'preview' ? 'hidden lg:block' : 'block'
            }`}
          >
            {error && (
              <div className="rounded-lg border border-crimson-200 bg-crimson-50 px-4 py-2.5 text-xs font-semibold text-crimson-700">
                {error}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Advertisement Name (Internal) *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Pongal AC Showcase"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Popup Title (Optional)
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Headline shown to customers"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Short Description (Optional)
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief promotional message..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-900 focus:outline-none"
              />
            </div>

            {/* Media Uploads */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700">
                    Promotional Image
                  </span>
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-navy-950 shadow-xs hover:bg-slate-100">
                    <Upload className="h-3 w-3" />
                    {imageRef ? 'Replace' : 'Upload'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                {imageRef ? (
                  <div className="mt-2.5">
                    <MediaRenderer
                      src={imageRef}
                      alt="Promo preview"
                      className="h-28 w-full rounded-lg object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setImageRef('')}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-crimson-600 hover:underline"
                    >
                      <Trash2 className="h-3 w-3" /> Remove Image
                    </button>
                  </div>
                ) : (
                  <p className="mt-3 text-[11px] text-slate-400">
                    No image selected (optional)
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700">
                    Promotional Video
                  </span>
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-navy-950 shadow-xs hover:bg-slate-100">
                    <Upload className="h-3 w-3" />
                    {videoRef ? 'Replace' : 'Upload'}
                    <input
                      type="file"
                      accept="video/*"
                      onChange={handleVideoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                {videoRef ? (
                  <div className="mt-2.5">
                    <MediaRenderer
                      src={videoRef}
                      type="video"
                      controls
                      muted
                      className="h-28 w-full rounded-lg bg-black object-contain"
                    />
                    <button
                      type="button"
                      onClick={() => setVideoRef('')}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-crimson-600 hover:underline"
                    >
                      <Trash2 className="h-3 w-3" /> Remove Video
                    </button>
                  </div>
                ) : (
                  <p className="mt-3 text-[11px] text-slate-400">
                    No video selected (optional)
                  </p>
                )}
              </div>
            </div>

            {/* Destinations (All Optional) */}
            <div className="space-y-3 rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Optional Destination &amp; Contact Actions
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Link to Product (Optional)
                  </label>
                  <select
                    value={productSlug}
                    onChange={(e) => setProductSlug(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
                  >
                    <option value="">None</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.slug}>
                        {p.brand} — {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Redirect URL (Optional)
                  </label>
                  <input
                    type="text"
                    value={redirectUrl}
                    onChange={(e) => setRedirectUrl(e.target.value)}
                    placeholder="/offers or https://..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    WhatsApp Number (Optional)
                  </label>
                  <input
                    type="text"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="e.g., 919876543210"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Phone Number (Optional)
                  </label>
                  <input
                    type="text"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="e.g., +91 98765 43210"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Google Maps Location URL (Optional)
                </label>
                <input
                  type="url"
                  value={mapsUrl}
                  onChange={(e) => setMapsUrl(e.target.value)}
                  placeholder="https://maps.google.com/..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
                />
              </div>
            </div>

            {/* CTA, Duration, Frequency, Priority, Active */}
            <div className="grid gap-3 sm:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  CTA Button Text
                </label>
                <input
                  type="text"
                  value={ctaText}
                  onChange={(e) => setCtaText(e.target.value)}
                  placeholder="SEE (leave empty to hide)"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Auto-Close (sec)
                </label>
                <input
                  type="number"
                  min="0"
                  value={displayDuration}
                  onChange={(e) => setDisplayDuration(e.target.value)}
                  placeholder="0 = manual"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Frequency
                </label>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs focus:border-navy-900 focus:outline-none"
                >
                  <option value="every_visit">Every Visit</option>
                  <option value="once_per_session">Once Per Session</option>
                  <option value="once_per_day">Once Per Day</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Priority (1 = Top)
                </label>
                <input
                  type="number"
                  min="1"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-navy-900 focus:outline-none"
                />
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-navy-950">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="rounded accent-crimson-600"
              />
              Active (Show on customer homepage when highest priority)
            </label>

            <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={uploading}
                className="rounded-lg bg-crimson-600 px-6 py-2.5 text-xs font-semibold text-white hover:bg-crimson-700 disabled:opacity-60"
              >
                {isEditing ? 'Save Advertisement' : 'Publish Advertisement'}
              </button>
            </div>
          </form>

          {/* Right: Live Advertisement Preview */}
          <div
            className={`flex flex-col rounded-2xl border border-slate-200 bg-slate-900 p-4 sm:p-5 lg:col-span-5 ${
              mobileTab === 'form' ? 'hidden lg:flex' : 'flex'
            }`}
          >
            <div className="mb-4 flex items-center justify-between text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                <Eye className="h-4 w-4 text-emerald-400" />
                Live Customer Popup Preview
              </span>
              <span className="rounded bg-white/10 px-2 py-0.5 text-[10px]">
                Updates Live
              </span>
            </div>

            <div className="flex flex-1 items-center justify-center">
              <AdPopupContent
                ad={livePreviewAd}
                isPreview
                onClose={() => {}}
                onSee={() => {}}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

