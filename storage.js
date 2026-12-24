/* ==========================================
   Persistent Storage (IndexedDB + fallback)
   ========================================== */

(function () {
  const DB_NAME = 'KidsFunTimerDB';
  const DB_VERSION = 1;
  const STORE_NAME = 'state';
  const STATE_KEY = 'app_state_v1';
  const LS_FALLBACK_KEY = 'kids_fun_timer_fallback_v1';

  function openDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveState(data) {
    try {
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(data, STATE_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      db.close();
      return true;
    } catch (err) {
      try {
        localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(data));
        return true;
      } catch (_) {
        return false;
      }
    }
  }

  async function loadState() {
    try {
      const db = await openDB();
      const result = await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get(STATE_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
      db.close();
      if (result) return result;
    } catch (_) {
      // Fall through to localStorage
    }
    try {
      const raw = localStorage.getItem(LS_FALLBACK_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  async function clearState() {
    try {
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(STATE_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    } catch (_) {}
    try {
      localStorage.removeItem(LS_FALLBACK_KEY);
    } catch (_) {}
  }

  /**
   * Compress & convert an uploaded image file to a DataURL so it stays crisp
   * and fast in storage and JSON exports.
   */
  function processImageFile(file, maxDim = 1400, quality = 0.86) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('יש לבחור קובץ תמונה תקין'));
        return;
      }
      // Keep animated GIFs or SVGs intact
      if (file.type === 'image/gif' || file.type === 'image/svg+xml') {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('שגיאה בקריאת הקובץ'));
        reader.readAsDataURL(file);
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const outType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
          resolve(canvas.toDataURL(outType, quality));
        };
        img.onerror = () => reject(new Error('לא ניתן היה לטעון את התמונה'));
        img.src = reader.result;
      };
      reader.onerror = () => reject(new Error('שגיאה בקריאת הקובץ'));
      reader.readAsDataURL(file);
    });
  }

  function processAudioFile(file, maxBytes = 15 * 1024 * 1024) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('audio/')) {
        reject(new Error('יש לבחור קובץ שמע תקין (MP3, WAV, M4A, OGG)'));
        return;
      }
      if (file.size > maxBytes) {
        reject(new Error('קובץ השמע גדול מדי (מומלץ עד 15MB)'));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => resolve({ dataUrl: reader.result, name: file.name });
      reader.onerror = () => reject(new Error('שגיאה בקריאת קובץ השמע'));
      reader.readAsDataURL(file);
    });
  }

  window.KidsTimerStorage = {
    saveState,
    loadState,
    clearState,
    processImageFile,
    processAudioFile,
  };
})();
