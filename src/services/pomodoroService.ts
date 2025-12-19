/**
 * Pomodoro Timer Service
 * 
 * Implements the Pomodoro Technique for productivity:
 * - 25-minute work sessions
 * - 5-minute short breaks
 * - 15-minute long breaks (after 4 pomodoros)
 * 
 * Helps users maintain focus and take regular breaks.
 */

export interface PomodoroSession {
  id: string;
  type: 'work' | 'short-break' | 'long-break';
  duration: number; // in minutes
  startTime: number;
  endTime: number;
  taskId?: string;
  completed: boolean;
}

class PomodoroService {
  private currentTimer: NodeJS.Timeout | null = null;
  private onTickCallback?: (remaining: number) => void;
  private onCompleteCallback?: () => void;
  private remainingSeconds: number = 0;
  private isRunning: boolean = false;

  /**
   * Starts a Pomodoro work session (25 minutes)
   * @param taskId - Optional task ID to associate with session
   * @param onTick - Callback called every second with remaining seconds
   * @param onComplete - Callback called when timer completes
   */
  startWorkSession(
    taskId?: string,
    onTick?: (remaining: number) => void,
    onComplete?: () => void
  ): void {
    this.startTimer(25 * 60, 'work', taskId, onTick, onComplete);
  }

  /**
   * Starts a short break (5 minutes)
   */
  startShortBreak(
    onTick?: (remaining: number) => void,
    onComplete?: () => void
  ): void {
    this.startTimer(5 * 60, 'short-break', undefined, onTick, onComplete);
  }

  /**
   * Starts a long break (15 minutes)
   */
  startLongBreak(
    onTick?: (remaining: number) => void,
    onComplete?: () => void
  ): void {
    this.startTimer(15 * 60, 'long-break', undefined, onTick, onComplete);
  }

  private startTimer(
    duration: number,
    type: PomodoroSession['type'],
    taskId?: string,
    onTick?: (remaining: number) => void,
    onComplete?: () => void
  ): void {
    this.stopTimer();
    this.remainingSeconds = duration;
    this.isRunning = true;
    this.onTickCallback = onTick;
    this.onCompleteCallback = onComplete;

    this.currentTimer = setInterval(() => {
      this.remainingSeconds--;
      
      if (this.onTickCallback) {
        this.onTickCallback(this.remainingSeconds);
      }

      if (this.remainingSeconds <= 0) {
        this.stopTimer();
        if (this.onCompleteCallback) {
          this.onCompleteCallback();
        }
        this.saveSession(type, taskId);
      }
    }, 1000);
  }

  /**
   * Stops the current timer
   */
  stopTimer(): void {
    if (this.currentTimer) {
      clearInterval(this.currentTimer);
      this.currentTimer = null;
    }
    this.isRunning = false;
  }

  /**
   * Pauses the current timer
   */
  pauseTimer(): void {
    this.stopTimer();
  }

  /**
   * Resumes a paused timer
   */
  resumeTimer(): void {
    if (this.remainingSeconds > 0 && !this.isRunning) {
      // Restart with remaining time
      const type = this.getCurrentType();
      this.startTimer(
        this.remainingSeconds,
        type,
        undefined,
        this.onTickCallback,
        this.onCompleteCallback
      );
    }
  }

  getRemainingSeconds(): number {
    return this.remainingSeconds;
  }

  getIsRunning(): boolean {
    return this.isRunning;
  }

  private getCurrentType(): PomodoroSession['type'] {
    // Determine type based on duration
    if (this.remainingSeconds === 25 * 60) return 'work';
    if (this.remainingSeconds === 15 * 60) return 'long-break';
    return 'short-break';
  }

  private saveSession(type: PomodoroSession['type'], taskId?: string): void {
    const session: PomodoroSession = {
      id: crypto.randomUUID(),
      type,
      duration: type === 'work' ? 25 : type === 'long-break' ? 15 : 5,
      startTime: Date.now() - (this.remainingSeconds * 1000),
      endTime: Date.now(),
      taskId,
      completed: true
    };

    const sessions = this.getSessions();
    sessions.push(session);
    localStorage.setItem('pomodoro_sessions', JSON.stringify(sessions));
  }

  getSessions(): PomodoroSession[] {
    const stored = localStorage.getItem('pomodoro_sessions');
    return stored ? JSON.parse(stored) : [];
  }

  getTodaySessions(): PomodoroSession[] {
    const sessions = this.getSessions();
    const today = new Date().toDateString();
    return sessions.filter(s => new Date(s.startTime).toDateString() === today);
  }

  getTotalPomodorosToday(): number {
    return this.getTodaySessions().filter(s => s.type === 'work').length;
  }
}

export const pomodoroService = new PomodoroService();

