import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X,
  ExternalLink,
  Phone,
  MapPin,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import MediaRenderer from './MediaRenderer';

const AD_FREQ_SESSION_PREFIX = 'mrs_ad_seen_session_';
const AD_FREQ_DAY_PREFIX = 'mrs_ad_seen_day_';

export function hasAdDestination(ad) {
  if (!ad) return false;
  return Boolean(
    ad.redirectUrl?.trim() ||
      ad.productSlug?.trim() ||
      ad.whatsappNumber?.trim() ||
      ad.phoneNumber?.trim() ||
      ad.mapsUrl?.trim()
  );
}

export function AdPopupContent({
  ad,
  onClose,
  onSee,
  isPreview = false,
}) {
  const hasMediaVideo = Boolean(ad.videoRef);
  const hasMediaImage = Boolean(ad.imageRef);
  const ctaText = (ad.ctaText ?? '').trim();
  const hasDest = hasAdDestination(ad);
  const showSeeButton = ctaText.length > 0;

  return (
    <div className="relative max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
      {/* Top-right X close icon */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close advertisement"
        className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/75 text-white backdrop-blur transition-colors hover:bg-slate-950"
      >
        <X className="h-4 w-4" />
      </button>

      {/* Media Section */}
      {(hasMediaVideo || hasMediaImage) && (
        <div className="relative max-h-[220px] w-full overflow-hidden bg-slate-950 sm:max-h-[340px]">
          {hasMediaVideo ? (
            <MediaRenderer
              src={ad.videoRef}
              type="video"
              controls
              autoPlay={!isPreview}
              muted
              loop
              playsInline
              className="max-h-[220px] w-full object-contain sm:max-h-[340px]"
            />
          ) : (
            <MediaRenderer
              src={ad.imageRef}
              alt={ad.title || ad.name || 'Promotional Advertisement'}
              className="max-h-[220px] w-full object-cover sm:max-h-[340px]"
            />
          )}
        </div>
      )}

      {/* Body */}
      <div className="p-5 sm:p-6">
        {ad.title && (
          <h3 className="font-display text-xl font-bold text-navy-950 sm:text-2xl">
            {ad.title}
          </h3>
        )}
        {ad.description && (
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {ad.description}
          </p>
        )}

        {/* Quick Destination Pills when multiple contact channels exist */}
        {(ad.whatsappNumber || ad.phoneNumber || ad.mapsUrl) && (
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {ad.whatsappNumber && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700">
                <MessageCircle className="h-3 w-3" />
                WhatsApp Available
              </span>
            )}
            {ad.phoneNumber && (
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-1 font-medium text-sky-700">
                <Phone className="h-3 w-3" />
                Call Support
              </span>
            )}
            {ad.mapsUrl && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 font-medium text-amber-800">
                <MapPin className="h-3 w-3" />
                Showroom Directions
              </span>
            )}
          </div>
        )}

        {/* Bottom Actions */}
        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-700 transition-colors hover:bg-slate-100"
          >
            CLOSE
          </button>

          {showSeeButton && (
            <button
              type="button"
              disabled={!hasDest}
              onClick={onSee}
              title={
                hasDest
                  ? 'Open promotional destination'
                  : 'No destination configured'
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-crimson-600 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-crimson-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <span>{ctaText}</span>
              {hasDest && <ExternalLink className="h-3.5 w-3.5" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function shouldShowByFrequency(ad) {
  if (!ad) return false;
  const freq = ad.frequency || 'every_visit';

  if (freq === 'once_per_session') {
    try {
      return !window.sessionStorage.getItem(`${AD_FREQ_SESSION_PREFIX}${ad.id}`);
    } catch {
      return true;
    }
  }

  if (freq === 'once_per_day') {
    try {
      const today = new Date().toISOString().slice(0, 10);
      return window.localStorage.getItem(`${AD_FREQ_DAY_PREFIX}${ad.id}`) !== today;
    } catch {
      return true;
    }
  }

  return true;
}

function markAdSeen(ad) {
  if (!ad) return;
  const freq = ad.frequency || 'every_visit';
  if (freq === 'once_per_session') {
    try {
      window.sessionStorage.setItem(`${AD_FREQ_SESSION_PREFIX}${ad.id}`, '1');
    } catch {
      // Ignore
    }
  } else if (freq === 'once_per_day') {
    try {
      const today = new Date().toISOString().slice(0, 10);
      window.localStorage.setItem(`${AD_FREQ_DAY_PREFIX}${ad.id}`, today);
    } catch {
      // Ignore
    }
  }
}

export default function AdPopupModal() {
  const { activeAds } = useStore();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const eligibleAds = activeAds.filter((ad) => shouldShowByFrequency(ad));
  const safeIndex = eligibleAds.length > 0 ? currentIndex % eligibleAds.length : 0;
  const currentAd = eligibleAds[safeIndex] || null;

  useEffect(() => {
    if (eligibleAds.length === 0) {
      setIsOpen(false);
      return;
    }
    const timer = setTimeout(() => {
      setIsOpen(true);
      eligibleAds.forEach((ad) => markAdSeen(ad));
    }, 350);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeAds.length]);

  // Auto-close after displayDuration seconds if configured > 0 (does NOT disable ad in admin)
  useEffect(() => {
    if (!isOpen || !currentAd) return;
    const durationSec = Number(currentAd.displayDuration) || 0;
    if (durationSec <= 0) return;

    const timer = setTimeout(() => {
      setIsOpen(false);
    }, durationSec * 1000);
    return () => clearTimeout(timer);
  }, [isOpen, currentAd]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleSee = useCallback(() => {
    if (!currentAd || !hasAdDestination(currentAd)) return;
    setIsOpen(false);

    if (currentAd.productSlug?.trim()) {
      navigate(`/product/${currentAd.productSlug.trim()}`);
      return;
    }

    if (currentAd.redirectUrl?.trim()) {
      const url = currentAd.redirectUrl.trim();
      if (url.startsWith('/')) {
        navigate(url);
      } else {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
      return;
    }

    if (currentAd.whatsappNumber?.trim()) {
      const digits = currentAd.whatsappNumber.replace(/[^\d]/g, '');
      window.open(`https://wa.me/${digits}`, '_blank', 'noopener,noreferrer');
      return;
    }

    if (currentAd.phoneNumber?.trim()) {
      const tel = currentAd.phoneNumber.replace(/[^\d+]/g, '');
      window.location.href = `tel:${tel}`;
      return;
    }

    if (currentAd.mapsUrl?.trim()) {
      window.open(currentAd.mapsUrl.trim(), '_blank', 'noopener,noreferrer');
    }
  }, [currentAd, navigate]);

  if (!isOpen || !currentAd) return null;

  const hasMultiple = eligibleAds.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentAd.title || currentAd.name || 'Promotional Advertisement'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple && (
          <div className="mb-2 flex items-center justify-between px-1 text-xs font-semibold text-white">
            <span className="rounded-full bg-slate-900/85 px-3 py-1 backdrop-blur">
              Offer {safeIndex + 1} of {eligibleAds.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex(
                    (prev) => (prev - 1 + eligibleAds.length) % eligibleAds.length
                  )
                }
                aria-label="Previous advertisement"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/85 text-white hover:bg-slate-900"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((prev) => (prev + 1) % eligibleAds.length)
                }
                aria-label="Next advertisement"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/85 text-white hover:bg-slate-900"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        <AdPopupContent
          ad={currentAd}
          onClose={handleClose}
          onSee={handleSee}
        />
      </div>
    </div>
  );
}

