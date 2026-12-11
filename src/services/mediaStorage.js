// IndexedDB storage service for uploaded product images and advertisement media (images/videos).
// Designed so it can be replaced with cloud object storage (e.g. S3/GCS) when a backend is added.

const DB_NAME = 'mrs_media_db';
const DB_VERSION = 1;
const STORE_NAME = 'media';

const objectUrlCache = new Map();

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not supported in this browser.'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open IndexedDB.'));
  });
}

export function isIndexedDbMediaRef(value) {
  return typeof value === 'string' && value.startsWith('idb:');
}

export async function saveMediaFile(file) {
  const id = `idb:${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  const db = await openDatabase();

  const record = {
    id,
    name: file.name || 'media',
    type: file.type || 'application/octet-stream',
    size: file.size || 0,
    blob: file,
    createdAt: Date.now(),
  };

  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error('Failed to save media file.'));
  });

  const url = URL.createObjectURL(file);
  objectUrlCache.set(id, url);
  return id;
}

export async function resolveMediaUrl(mediaRef) {
  if (!mediaRef) return '';
  if (!isIndexedDbMediaRef(mediaRef)) return mediaRef;

  if (objectUrlCache.has(mediaRef)) {
    return objectUrlCache.get(mediaRef);
  }

  try {
    const db = await openDatabase();
    const record = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(mediaRef);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });

    if (!record || !record.blob) return '';
    const url = URL.createObjectURL(record.blob);
    objectUrlCache.set(mediaRef, url);
    return url;
  } catch {
    return '';
  }
}

export async function deleteMediaFile(mediaRef) {
  if (!isIndexedDbMediaRef(mediaRef)) return;

  if (objectUrlCache.has(mediaRef)) {
    URL.revokeObjectURL(objectUrlCache.get(mediaRef));
    objectUrlCache.delete(mediaRef);
  }

  try {
    const db = await openDatabase();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(mediaRef);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore cleanup errors
  }
}

