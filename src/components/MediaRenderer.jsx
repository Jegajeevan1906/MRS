import { useState, useEffect } from 'react';
import { isIndexedDbMediaRef, resolveMediaUrl } from '../services/mediaStorage';

export default function MediaRenderer({
  src,
  alt = '',
  type = 'image',
  className = '',
  loading = 'lazy',
  controls = true,
  autoPlay = false,
  muted = true,
  loop = true,
  playsInline = true,
}) {
  const [resolvedUrl, setResolvedUrl] = useState(() =>
    isIndexedDbMediaRef(src) ? '' : src || ''
  );

  useEffect(() => {
    let active = true;
    if (!src) {
      setResolvedUrl('');
      return () => {
        active = false;
      };
    }

    if (!isIndexedDbMediaRef(src)) {
      setResolvedUrl(src);
      return () => {
        active = false;
      };
    }

    resolveMediaUrl(src).then((url) => {
      if (active) setResolvedUrl(url || '');
    });

    return () => {
      active = false;
    };
  }, [src]);

  if (!resolvedUrl) {
    return (
      <div
        className={`flex items-center justify-center bg-slate-100 text-xs text-slate-400 ${className}`}
      >
        Loading media...
      </div>
    );
  }

  if (type === 'video') {
    return (
      <video
        src={resolvedUrl}
        controls={controls}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        playsInline={playsInline}
        className={className}
      />
    );
  }

  return (
    <img
      src={resolvedUrl}
      alt={alt}
      loading={loading}
      className={className}
    />
  );
}

