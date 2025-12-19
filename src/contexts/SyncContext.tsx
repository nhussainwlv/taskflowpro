/**
 * Sync Context - Manages offline sync and background synchronization
 * 
 * Features:
 * - Monitors online/offline status
 * - Queues actions when offline
 * - Automatically syncs when connection restored
 * - Uses exponential backoff for retry logic
 * - Integrates with Background Sync API when available
 * 
 * Provides sync status to UI components for user feedback.
 */

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { getSyncQueue, removeSyncItem, updateSyncItem, SyncQueue } from '../db/database';
import { getFeatureSupport } from '../utils/featureDetection';

interface SyncContextType {
  isOnline: boolean;
  isSyncing: boolean;
  pendingCount: number;
  syncNow: () => Promise<void>;
}

const SyncContext = createContext<SyncContextType | undefined>(undefined);

export function useSync() {
  const context = useContext(SyncContext);
  if (!context) {
    throw new Error('useSync must be used within SyncProvider');
  }
  return context;
}

export function SyncProvider({ children }: { children: React.ReactNode }) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    updatePendingCount();
    const interval = setInterval(updatePendingCount, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isOnline && pendingCount > 0) {
      syncNow();
    }
  }, [isOnline]);

  const updatePendingCount = async () => {
    const queue = await getSyncQueue();
    setPendingCount(queue.length);
  };

  /**
   * Syncs all pending items in the queue
   * 
   * Process:
   * 1. Gets all queued items from IndexedDB
   * 2. Applies exponential backoff (prevents overwhelming server)
   * 3. Attempts to sync each item
   * 4. Removes successful items, retries failed ones
   * 5. Uses Background Sync API if available for automatic retries
   * 
   * Exponential backoff formula: min(1000 * 2^retryCount, 30000ms)
   * This means: 1s, 2s, 4s, 8s, 16s, 30s (max)
   */
  const syncNow = useCallback(async () => {
    if (isSyncing || !isOnline) return;

    setIsSyncing(true);
    try {
      const queue = await getSyncQueue();
      const features = getFeatureSupport();

      for (const item of queue) {
        try {
          // Exponential backoff: prevents server overload and handles temporary failures
          // Formula: delay = min(1000ms * 2^retryCount, 30000ms max)
          const backoffDelay = Math.min(1000 * Math.pow(2, item.retryCount), 30000);
          const timeSinceLastAttempt = Date.now() - item.lastAttempt;

          // Skip if not enough time has passed since last attempt
          if (timeSinceLastAttempt < backoffDelay) {
            continue;
          }

          // Attempt to sync item with backend API
          // In production, this would be a real API call
          const success = await syncItem(item);

          if (success) {
            // Remove from queue on success
            await removeSyncItem(item.id);
          } else {
            // Increment retry count and update timestamp for next attempt
            await updateSyncItem(item.id, {
              retryCount: item.retryCount + 1,
              lastAttempt: Date.now()
            });
          }
        } catch (error) {
          console.error('Sync error for item:', item.id, error);
          // On error, increment retry count for next attempt
          await updateSyncItem(item.id, {
            retryCount: item.retryCount + 1,
            lastAttempt: Date.now()
          });
        }
      }

      // Use Background Sync API if available for automatic retries
      // This allows the browser to retry sync even when app is closed
      if (features.backgroundSync && 'serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.ready;
        if ('sync' in registration) {
          await (registration as any).sync.register('sync-tasks');
        }
      }
    } catch (error) {
      console.error('Sync failed:', error);
    } finally {
      setIsSyncing(false);
      updatePendingCount();
    }
  }, [isOnline, isSyncing]);

  /**
   * Attempts to sync a single item with the backend
   * 
   * In production, this would:
   * - Make HTTP request to appropriate API endpoint
   * - Handle authentication tokens
   * - Process response and handle errors
   * - Return true on success, false on failure
   * 
   * @param item - Sync queue item to process
   * @returns Promise<boolean> - True if sync successful
   */
  async function syncItem(item: SyncQueue): Promise<boolean> {
    // Simulate API call - in production, this would be a real API endpoint
    // Example: POST /api/tasks, PUT /api/tasks/:id, DELETE /api/tasks/:id
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate network success/failure (90% success rate for demo)
        // In production, this would be based on actual API response
        resolve(Math.random() > 0.1);
      }, 500);
    });
  }

  return (
    <SyncContext.Provider value={{ isOnline, isSyncing, pendingCount, syncNow }}>
      {children}
    </SyncContext.Provider>
  );
}

