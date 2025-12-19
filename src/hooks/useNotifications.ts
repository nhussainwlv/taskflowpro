import { useState, useEffect, useCallback } from 'react';
import { getFeatureSupport } from '../utils/featureDetection';

export interface NotificationPreferences {
  enabled: boolean;
  scheduled: boolean;
  categories: {
    tasks: boolean;
    reminders: boolean;
    updates: boolean;
  };
}

export function useNotifications() {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [preferences, setPreferences] = useState<NotificationPreferences>(() => {
    const saved = localStorage.getItem('notificationPreferences');
    return saved ? JSON.parse(saved) : {
      enabled: false,
      scheduled: false,
      categories: {
        tasks: true,
        reminders: true,
        updates: true
      }
    };
  });
  const [showValueModal, setShowValueModal] = useState(false);
  const [showTimingModal, setShowTimingModal] = useState(false);

  const features = getFeatureSupport();

  useEffect(() => {
    if (features.pushNotifications && 'Notification' in window) {
      setPermission(Notification.permission);
    }
  }, [features.pushNotifications]);

  useEffect(() => {
    localStorage.setItem('notificationPreferences', JSON.stringify(preferences));
  }, [preferences]);

  const requestPermission = useCallback(async () => {
    if (!features.pushNotifications) {
      alert('Push notifications are not supported in this browser');
      return false;
    }

    if (Notification.permission === 'granted') {
      setPermission('granted');
      setPreferences(prev => ({ ...prev, enabled: true }));
      return true;
    }

    if (Notification.permission === 'denied') {
      setPermission('denied');
      return false;
    }

    // Show value explanation first
    setShowValueModal(true);
    return false;
  }, [features.pushNotifications]);

  const proceedToTiming = () => {
    setShowValueModal(false);
    setShowTimingModal(true);
  };

  const proceedToPermission = async () => {
    setShowTimingModal(false);
    const result = await Notification.requestPermission();
    setPermission(result);

    if (result === 'granted') {
      setPreferences(prev => ({ ...prev, enabled: true }));
    }
  };

  const sendNotification = useCallback((title: string, options?: NotificationOptions) => {
    if (!preferences.enabled || permission !== 'granted') return;

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(registration => {
        registration.showNotification(title, {
          ...options,
          icon: '/pwa-192x192.png',
          badge: '/pwa-192x192.png',
          tag: options?.tag || 'default',
          requireInteraction: false
        });
      });
    } else if (Notification.permission === 'granted') {
      new Notification(title, options);
    }
  }, [preferences.enabled, permission]);

  const unsubscribe = useCallback(() => {
    setPreferences(prev => ({ ...prev, enabled: false }));
    // In production, you would also unsubscribe from push subscription
  }, []);

  return {
    permission,
    preferences,
    showValueModal,
    showTimingModal,
    requestPermission,
    proceedToTiming,
    proceedToPermission,
    sendNotification,
    unsubscribe,
    setShowValueModal,
    setShowTimingModal,
    setPreferences
  };
}

