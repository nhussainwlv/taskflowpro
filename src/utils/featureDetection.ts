export interface FeatureSupport {
  serviceWorker: boolean;
  backgroundSync: boolean;
  pushNotifications: boolean;
  indexedDB: boolean;
  webp: boolean;
}

let featureSupport: FeatureSupport | null = null;

export function checkFeatureSupport(): FeatureSupport {
  if (featureSupport) {
    return featureSupport;
  }

  // Check for background sync support
  // We can't access self.registration from main thread, so check if API exists
  let backgroundSyncSupported = false;
  if ('serviceWorker' in navigator) {
    // Background Sync API is available if service worker registration has sync method
    // We'll check this asynchronously when needed, but for now just check if service worker exists
    backgroundSyncSupported = 'serviceWorker' in navigator;
    // Note: Actual sync support will be checked when service worker is registered
  }

  featureSupport = {
    serviceWorker: 'serviceWorker' in navigator,
    backgroundSync: backgroundSyncSupported,
    pushNotifications: 'Notification' in window && 'PushManager' in window,
    indexedDB: 'indexedDB' in window,
    webp: checkWebPSupport()
  };

  // Load polyfills if needed
  if (!featureSupport.indexedDB) {
    console.warn('IndexedDB not supported, loading polyfill');
    // In production, you would load a polyfill here
  }

  return featureSupport;
}

function checkWebPSupport(): boolean {
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
}

export function getFeatureSupport(): FeatureSupport {
  return featureSupport || checkFeatureSupport();
}

export function isIOS(): boolean {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
}

export function isAndroid(): boolean {
  return /Android/.test(navigator.userAgent);
}

