/**
 * AI Service - Handles AI-powered features for task management
 * 
 * This service provides:
 * - Intelligent task suggestions based on user patterns
 * - Smart prioritization using urgency and importance
 * - Natural language processing for task creation
 * 
 * In production, these methods would call actual AI APIs (OpenAI, Claude, etc.)
 */

export interface TaskSuggestion {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  estimatedTime: number; // in minutes
  category: string;
  confidence: number; // 0-1
  reasoning: string;
}

export interface PrioritizationResult {
  taskId: string;
  priority: 'low' | 'medium' | 'high';
  urgency: number; // 0-100
  importance: number; // 0-100
  score: number; // calculated score
  reasoning: string;
}

class AIService {
  /**
   * Generates intelligent task suggestions based on user behavior and patterns
   * 
   * In production, this would:
   * - Analyze user's task history
   * - Consider time of day, day of week patterns
   * - Use machine learning models to predict needed tasks
   * - Call AI API for contextual suggestions
   * 
   * @param userId - Current user's ID
   * @param context - Optional context (e.g., "morning", "weekend")
   * @returns Array of suggested tasks with confidence scores
   */
  async getTaskSuggestions(userId: string, context?: string): Promise<TaskSuggestion[]> {
    // In production, this would call an AI API
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const suggestions: TaskSuggestion[] = [
      {
        id: 'suggestion-1',
        title: 'Review and respond to emails',
        description: 'Based on your schedule, you typically handle emails in the morning',
        priority: 'high',
        estimatedTime: 30,
        category: 'Communication',
        confidence: 0.85,
        reasoning: 'High frequency task, usually done daily'
      },
      {
        id: 'suggestion-2',
        title: 'Prepare for team meeting',
        description: 'Upcoming meeting in 2 hours - prepare agenda and talking points',
        priority: 'high',
        estimatedTime: 45,
        category: 'Meetings',
        confidence: 0.92,
        reasoning: 'Time-sensitive, scheduled event'
      },
      {
        id: 'suggestion-3',
        title: 'Update project documentation',
        description: 'Documentation hasn\'t been updated in 3 days',
        priority: 'medium',
        estimatedTime: 60,
        category: 'Documentation',
        confidence: 0.75,
        reasoning: 'Regular maintenance task'
      }
    ];

    return suggestions;
  }

  /**
   * Intelligently prioritizes tasks using Eisenhower Matrix and AI analysis
   * 
   * Combines:
   * - Urgency: Based on due dates and time sensitivity
   * - Importance: Based on task priority and category
   * - AI scoring: Calculates final priority score
   * 
   * @param tasks - Array of tasks to prioritize
   * @returns Prioritized tasks with scores and reasoning
   */
  async prioritizeTasks(tasks: any[]): Promise<PrioritizationResult[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return tasks.map(task => {
      const dueDate = task.dueDate ? new Date(task.dueDate) : null;
      const now = new Date();
      const daysUntilDue = dueDate ? Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)) : 999;
      
      // Calculate urgency (0-100)
      let urgency = 50;
      if (daysUntilDue < 0) urgency = 100; // Overdue
      else if (daysUntilDue === 0) urgency = 90; // Due today
      else if (daysUntilDue <= 1) urgency = 80; // Due tomorrow
      else if (daysUntilDue <= 3) urgency = 60;
      else if (daysUntilDue <= 7) urgency = 40;
      
      // Calculate importance based on priority
      const importanceMap = { high: 90, medium: 60, low: 30 };
      const importance = importanceMap[task.priority] || 50;
      
      // Calculate final score (weighted average)
      const score = (urgency * 0.4) + (importance * 0.6);
      
      // Determine priority
      let priority: 'low' | 'medium' | 'high' = 'medium';
      if (score >= 75) priority = 'high';
      else if (score >= 45) priority = 'medium';
      else priority = 'low';
      
      return {
        taskId: task.id,
        priority,
        urgency,
        importance,
        score,
        reasoning: this.generateReasoning(task, urgency, importance, daysUntilDue)
      };
    });
  }

  private generateReasoning(task: any, urgency: number, importance: number, daysUntilDue: number): string {
    if (daysUntilDue < 0) {
      return 'This task is overdue and requires immediate attention.';
    }
    if (daysUntilDue === 0) {
      return 'Due today - high urgency.';
    }
    if (urgency >= 80 && importance >= 80) {
      return 'High urgency and importance - prioritize this task.';
    }
    if (importance >= 80) {
      return 'Important task that contributes to long-term goals.';
    }
    if (urgency >= 80) {
      return 'Time-sensitive but less critical.';
    }
    return 'Standard priority task.';
  }

  /**
   * Parses natural language input to extract task details
   * 
   * Extracts:
   * - Task title (cleaned from keywords)
   * - Priority (from keywords like "urgent", "important")
   * - Due date (from phrases like "today", "tomorrow", "next week")
   * - Time estimates (from phrases like "30 minutes", "2 hours")
   * - Tags/categories (from context)
   * 
   * In production, this would use NLP libraries or AI APIs for better accuracy
   * 
   * @param input - Natural language task description
   * @returns Parsed task data with extracted information
   */
  async parseNaturalLanguage(input: string): Promise<{
    title: string;
    description?: string;
    priority: 'low' | 'medium' | 'high';
    dueDate?: number;
    estimatedTime?: number;
    tags?: string[];
  }> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const lowerInput = input.toLowerCase();
    
    // Extract priority keywords
    let priority: 'low' | 'medium' | 'high' = 'medium';
    if (lowerInput.includes('urgent') || lowerInput.includes('asap') || lowerInput.includes('important')) {
      priority = 'high';
    } else if (lowerInput.includes('low priority') || lowerInput.includes('whenever')) {
      priority = 'low';
    }
    
    // Extract due date
    let dueDate: number | undefined;
    const today = new Date();
    if (lowerInput.includes('today')) {
      dueDate = today.getTime();
    } else if (lowerInput.includes('tomorrow')) {
      dueDate = new Date(today.getTime() + 24 * 60 * 60 * 1000).getTime();
    } else if (lowerInput.includes('next week')) {
      dueDate = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000).getTime();
    }
    
    // Extract time estimates
    let estimatedTime: number | undefined;
    const timeMatch = input.match(/(\d+)\s*(min|minute|hour|hr)/i);
    if (timeMatch) {
      const value = parseInt(timeMatch[1]);
      const unit = timeMatch[2].toLowerCase();
      estimatedTime = unit.includes('hour') || unit.includes('hr') ? value * 60 : value;
    }
    
    // Extract tags
    const tags: string[] = [];
    const tagKeywords = ['work', 'personal', 'urgent', 'meeting', 'project', 'email'];
    tagKeywords.forEach(keyword => {
      if (lowerInput.includes(keyword)) {
        tags.push(keyword);
      }
    });
    
    // Clean title (remove keywords)
    let title = input
      .replace(/\b(urgent|asap|important|low priority|today|tomorrow|next week)\b/gi, '')
      .replace(/\b(\d+)\s*(min|minute|hour|hr)\b/gi, '')
      .trim();
    
    return {
      title: title || input,
      priority,
      dueDate,
      estimatedTime,
      tags
    };
  }
}

export const aiService = new AIService();

