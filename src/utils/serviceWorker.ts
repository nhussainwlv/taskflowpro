import { Workbox } from 'workbox-window';

let wb: Workbox | null = null;

export function registerSW(): void {
  if ('serviceWorker' in navigator) {
    // Vite PWA plugin will handle service worker registration
    // This is a fallback for manual registration if needed
    const swUrl = `${import.meta.env.BASE_URL}sw.js`;
    
    wb = new Workbox(swUrl, { type: 'module' });

    wb.addEventListener('controlling', () => {
      window.location.reload();
    });

    wb.addEventListener('waiting', () => {
      // Show update available notification
      if (confirm('A new version is available. Reload to update?')) {
        wb?.messageSkipWaiting();
      }
    });

    wb.register().catch((error) => {
      console.error('Service Worker registration failed:', error);
    });
  }
}

export function getWorkbox(): Workbox | null {
  return wb;
}

