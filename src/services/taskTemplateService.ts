/**
 * Task Template Service
 * 
 * Provides pre-defined task templates for common workflows.
 * Users can create tasks from templates to save time.
 */

export interface TaskTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  tasks: Array<{
    title: string;
    description?: string;
    priority: 'low' | 'medium' | 'high';
    estimatedTime?: number; // in minutes
  }>;
  icon?: string;
}

class TaskTemplateService {
  private templates: TaskTemplate[] = [
    {
      id: 'meeting-prep',
      name: 'Meeting Preparation',
      description: 'Template for preparing for meetings',
      category: 'Meetings',
      icon: '📅',
      tasks: [
        {
          title: 'Review agenda',
          priority: 'high',
          estimatedTime: 15
        },
        {
          title: 'Prepare talking points',
          priority: 'high',
          estimatedTime: 20
        },
        {
          title: 'Review relevant documents',
          priority: 'medium',
          estimatedTime: 30
        }
      ]
    },
    {
      id: 'project-kickoff',
      name: 'Project Kickoff',
      description: 'Template for starting new projects',
      category: 'Projects',
      icon: '🚀',
      tasks: [
        {
          title: 'Define project goals',
          priority: 'high',
          estimatedTime: 60
        },
        {
          title: 'Create project plan',
          priority: 'high',
          estimatedTime: 90
        },
        {
          title: 'Set up project structure',
          priority: 'medium',
          estimatedTime: 30
        },
        {
          title: 'Schedule team meeting',
          priority: 'medium',
          estimatedTime: 15
        }
      ]
    },
    {
      id: 'code-review',
      name: 'Code Review',
      description: 'Template for code review process',
      category: 'Development',
      icon: '💻',
      tasks: [
        {
          title: 'Review code changes',
          priority: 'high',
          estimatedTime: 45
        },
        {
          title: 'Check for bugs',
          priority: 'high',
          estimatedTime: 30
        },
        {
          title: 'Verify tests',
          priority: 'medium',
          estimatedTime: 20
        },
        {
          title: 'Provide feedback',
          priority: 'medium',
          estimatedTime: 15
        }
      ]
    },
    {
      id: 'content-creation',
      name: 'Content Creation',
      description: 'Template for creating content',
      category: 'Content',
      icon: '✍️',
      tasks: [
        {
          title: 'Research topic',
          priority: 'high',
          estimatedTime: 60
        },
        {
          title: 'Create outline',
          priority: 'high',
          estimatedTime: 30
        },
        {
          title: 'Write first draft',
          priority: 'medium',
          estimatedTime: 120
        },
        {
          title: 'Edit and proofread',
          priority: 'medium',
          estimatedTime: 45
        }
      ]
    },
    {
      id: 'daily-standup',
      name: 'Daily Standup Prep',
      description: 'Template for daily standup preparation',
      category: 'Meetings',
      icon: '📊',
      tasks: [
        {
          title: 'Review yesterday\'s tasks',
          priority: 'high',
          estimatedTime: 10
        },
        {
          title: 'List today\'s priorities',
          priority: 'high',
          estimatedTime: 15
        },
        {
          title: 'Identify blockers',
          priority: 'medium',
          estimatedTime: 10
        }
      ]
    }
  ];

  /**
   * Gets all available templates
   */
  getTemplates(): TaskTemplate[] {
    const custom = this.getCustomTemplates();
    return [...this.templates, ...custom];
  }

  /**
   * Gets templates by category
   */
  getTemplatesByCategory(category: string): TaskTemplate[] {
    return this.getTemplates().filter(t => t.category === category);
  }

  /**
   * Gets a template by ID
   */
  getTemplate(id: string): TaskTemplate | undefined {
    return this.getTemplates().find(t => t.id === id);
  }

  /**
   * Creates tasks from a template
   * @param templateId - Template ID
   * @param userId - User ID
   * @returns Array of created task IDs
   */
  async createTasksFromTemplate(templateId: string, userId: string): Promise<string[]> {
    const template = this.getTemplate(templateId);
    if (!template) return [];

    const { createTask } = await import('../db/database');
    const taskIds: string[] = [];

    for (const taskData of template.tasks) {
      const task = await createTask({
        title: taskData.title,
        description: taskData.description,
        priority: taskData.priority,
        userId
      });
      taskIds.push(task.id);
    }

    return taskIds;
  }

  /**
   * Saves a custom template
   */
  saveCustomTemplate(template: TaskTemplate): void {
    const custom = this.getCustomTemplates();
    custom.push(template);
    localStorage.setItem('custom_templates', JSON.stringify(custom));
  }

  /**
   * Gets user-created custom templates
   */
  getCustomTemplates(): TaskTemplate[] {
    const stored = localStorage.getItem('custom_templates');
    return stored ? JSON.parse(stored) : [];
  }
}

export const taskTemplateService = new TaskTemplateService();

