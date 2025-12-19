// Voice command service for hands-free task management

export interface VoiceCommand {
  command: string;
  action: string;
  params?: Record<string, any>;
}

class VoiceService {
  private recognition: any = null;
  private isListening = false;
  private onResultCallback?: (text: string) => void;

  constructor() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      this.recognition.lang = 'en-US';
      
      this.recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (this.onResultCallback) {
          this.onResultCallback(transcript);
        }
      };
      
      this.recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
      };
      
      this.recognition.onend = () => {
        this.isListening = false;
      };
    }
  }

  isSupported(): boolean {
    return this.recognition !== null;
  }

  async startListening(onResult: (text: string) => void): Promise<boolean> {
    if (!this.recognition) {
      return false;
    }
    
    if (this.isListening) {
      this.stopListening();
    }
    
    this.onResultCallback = onResult;
    this.isListening = true;
    
    try {
      this.recognition.start();
      return true;
    } catch (error) {
      console.error('Failed to start speech recognition:', error);
      this.isListening = false;
      return false;
    }
  }

  stopListening(): void {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
      this.isListening = false;
    }
  }

  parseCommand(text: string): VoiceCommand | null {
    const lowerText = text.toLowerCase().trim();
    
    // Create task commands
    if (lowerText.startsWith('create task') || lowerText.startsWith('add task') || lowerText.startsWith('new task')) {
      const taskText = text.replace(/^(create|add|new)\s+task\s+/i, '').trim();
      return {
        command: 'create_task',
        action: 'create',
        params: { text: taskText }
      };
    }
    
    // Complete task commands
    if (lowerText.includes('complete') || lowerText.includes('done') || lowerText.includes('finish')) {
      const taskMatch = lowerText.match(/(?:complete|done|finish)\s+(?:task\s+)?(.+)/);
      if (taskMatch) {
        return {
          command: 'complete_task',
          action: 'complete',
          params: { search: taskMatch[1] }
        };
      }
    }
    
    // Show tasks commands
    if (lowerText.includes('show tasks') || lowerText.includes('list tasks') || lowerText.includes('my tasks')) {
      return {
        command: 'show_tasks',
        action: 'navigate',
        params: { path: '/tasks' }
      };
    }
    
    // Show today's tasks
    if (lowerText.includes("today's tasks") || lowerText.includes('tasks today')) {
      return {
        command: 'show_today',
        action: 'navigate',
        params: { path: '/tasks/today' }
      };
    }
    
    return null;
  }
}

export const voiceService = new VoiceService();

