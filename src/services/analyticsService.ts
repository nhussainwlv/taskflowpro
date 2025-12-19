// Predictive analytics and forecasting service

export interface TaskAnalytics {
  completionRate: number;
  averageCompletionTime: number;
  productivityScore: number;
  peakHours: number[];
  categoryBreakdown: Record<string, number>;
}

export interface ProjectForecast {
  estimatedCompletion: number;
  confidence: number;
  riskFactors: string[];
  recommendations: string[];
  timeline: {
    optimistic: number;
    realistic: number;
    pessimistic: number;
  };
}

class AnalyticsService {
  async getTaskAnalytics(userId: string, days: number = 30): Promise<TaskAnalytics> {
    // In production, this would analyze real task data
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return {
      completionRate: 0.78,
      averageCompletionTime: 2.5, // hours
      productivityScore: 85,
      peakHours: [9, 10, 14, 15], // Most productive hours
      categoryBreakdown: {
        'Work': 45,
        'Personal': 30,
        'Meetings': 15,
        'Other': 10
      }
    };
  }

  async forecastProject(projectId: string, tasks: any[]): Promise<ProjectForecast> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const completionRate = completedTasks / totalTasks;
    
    // Calculate average time per task
    const avgTimePerTask = 2.5; // hours (would be calculated from historical data)
    const remainingTasks = totalTasks - completedTasks;
    const estimatedHours = remainingTasks * avgTimePerTask;
    const estimatedDays = Math.ceil(estimatedHours / 8); // Assuming 8 hours per day
    
    // Risk factors
    const riskFactors: string[] = [];
    if (completionRate < 0.5) {
      riskFactors.push('Low completion rate may indicate scope issues');
    }
    if (tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()).length > 0) {
      riskFactors.push('Overdue tasks detected');
    }
    if (tasks.filter(t => t.priority === 'high' && !t.completed).length > 5) {
      riskFactors.push('High number of high-priority tasks remaining');
    }
    
    // Recommendations
    const recommendations: string[] = [];
    if (estimatedDays > 14) {
      recommendations.push('Consider breaking down large tasks into smaller subtasks');
    }
    if (riskFactors.length > 0) {
      recommendations.push('Review and reprioritize tasks to address risks');
    }
    recommendations.push('Focus on high-priority tasks first');
    
    return {
      estimatedCompletion: estimatedDays,
      confidence: Math.min(95, 70 + (completionRate * 25)),
      riskFactors,
      recommendations,
      timeline: {
        optimistic: Math.floor(estimatedDays * 0.7),
        realistic: estimatedDays,
        pessimistic: Math.ceil(estimatedDays * 1.5)
      }
    };
  }

  async getProductivityInsights(userId: string): Promise<{
    bestDay: string;
    bestHour: number;
    suggestions: string[];
  }> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return {
      bestDay: 'Tuesday',
      bestHour: 10,
      suggestions: [
        'You\'re most productive in the morning - schedule important tasks then',
        'Consider blocking time for deep work during your peak hours',
        'Your completion rate is highest on weekdays'
      ]
    };
  }
}

export const analyticsService = new AnalyticsService();

