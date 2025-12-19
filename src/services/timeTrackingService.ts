/**
 * Time Tracking Service
 * 
 * Tracks time spent on tasks for productivity analysis.
 * Features:
 * - Start/stop timers for tasks
 * - Automatic time logging
 * - Time estimates vs actual time
 * - Productivity insights
 */

export interface TimeEntry {
  id: string;
  taskId: string;
  startTime: number;
  endTime?: number;
  duration?: number; // in seconds
  description?: string;
}

class TimeTrackingService {
  private activeTimers: Map<string, NodeJS.Timeout> = new Map();
  private activeEntries: Map<string, TimeEntry> = new Map();

  /**
   * Starts tracking time for a task
   * @param taskId - Task ID to track
   * @param description - Optional description
   * @returns Time entry ID
   */
  startTracking(taskId: string, description?: string): string {
    // Stop any existing timer for this task
    this.stopTracking(taskId);

    const entry: TimeEntry = {
      id: crypto.randomUUID(),
      taskId,
      startTime: Date.now(),
      description
    };

    this.activeEntries.set(taskId, entry);
    this.saveActiveEntry(entry);

    return entry.id;
  }

  /**
   * Stops tracking time for a task
   * @param taskId - Task ID to stop tracking
   * @returns Total time tracked in seconds
   */
  stopTracking(taskId: string): number {
    const entry = this.activeEntries.get(taskId);
    if (!entry) return 0;

    const endTime = Date.now();
    const duration = Math.floor((endTime - entry.startTime) / 1000);

    entry.endTime = endTime;
    entry.duration = duration;

    this.activeEntries.delete(taskId);
    this.saveTimeEntry(entry);
    this.clearActiveEntry(taskId);

    return duration;
  }

  /**
   * Gets current tracking status for a task
   * @param taskId - Task ID
   * @returns Time entry if tracking, null otherwise
   */
  getActiveEntry(taskId: string): TimeEntry | null {
    return this.activeEntries.get(taskId) || null;
  }

  /**
   * Gets elapsed time for currently tracking task
   * @param taskId - Task ID
   * @returns Elapsed seconds
   */
  getElapsedTime(taskId: string): number {
    const entry = this.activeEntries.get(taskId);
    if (!entry) return 0;
    return Math.floor((Date.now() - entry.startTime) / 1000);
  }

  /**
   * Gets all time entries for a task
   * @param taskId - Task ID
   * @returns Array of time entries
   */
  getTaskTimeEntries(taskId: string): TimeEntry[] {
    const allEntries = this.getTimeEntries();
    return allEntries.filter(e => e.taskId === taskId && e.duration);
  }

  /**
   * Gets total time spent on a task
   * @param taskId - Task ID
   * @returns Total seconds
   */
  getTotalTaskTime(taskId: string): number {
    const entries = this.getTaskTimeEntries(taskId);
    return entries.reduce((total, entry) => total + (entry.duration || 0), 0);
  }

  /**
   * Gets all time entries
   */
  getTimeEntries(): TimeEntry[] {
    const stored = localStorage.getItem('time_entries');
    return stored ? JSON.parse(stored) : [];
  }

  private saveTimeEntry(entry: TimeEntry): void {
    const entries = this.getTimeEntries();
    entries.push(entry);
    localStorage.setItem('time_entries', JSON.stringify(entries));
  }

  private saveActiveEntry(entry: TimeEntry): void {
    const active = Array.from(this.activeEntries.values());
    localStorage.setItem('active_time_entries', JSON.stringify(active));
  }

  private clearActiveEntry(taskId: string): void {
    const active = Array.from(this.activeEntries.values())
      .filter(e => e.taskId !== taskId);
    localStorage.setItem('active_time_entries', JSON.stringify(active));
  }
}

export const timeTrackingService = new TimeTrackingService();

