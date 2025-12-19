import { useState, useEffect } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function useInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [taskCount, setTaskCount] = useState(0);
  const [engagementTime, setEngagementTime] = useState(0);

  useEffect(() => {
    // Load engagement metrics from localStorage
    const savedTaskCount = parseInt(localStorage.getItem('taskCount') || '0', 10);
    const savedEngagementTime = parseInt(localStorage.getItem('engagementTime') || '0', 10);
    setTaskCount(savedTaskCount);
    setEngagementTime(savedEngagementTime);

    // Track engagement time
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const total = savedEngagementTime + elapsed;
      setEngagementTime(total);
      localStorage.setItem('engagementTime', total.toString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      
      // Show prompt after engagement threshold
      if (taskCount >= 3 || engagementTime >= 60000) {
        setShowInstallPrompt(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, [taskCount, engagementTime]);

  const trackTaskCompletion = () => {
    const newCount = taskCount + 1;
    setTaskCount(newCount);
    localStorage.setItem('taskCount', newCount.toString());

    // Track conversion
    if (newCount === 3) {
      // Analytics: user reached engagement threshold
      console.log('User reached 3 tasks - install prompt eligible');
    }
  };

  const installApp = async () => {
    if (!deferredPrompt) return false;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === 'accepted') {
      // Track conversion
      console.log('User accepted install prompt');
      setDeferredPrompt(null);
      setShowInstallPrompt(false);
      return true;
    }

    setShowInstallPrompt(false);
    return false;
  };

  const dismissInstallPrompt = () => {
    setShowInstallPrompt(false);
  };

  return {
    showInstallPrompt,
    installApp,
    dismissInstallPrompt,
    trackTaskCompletion
  };
}

