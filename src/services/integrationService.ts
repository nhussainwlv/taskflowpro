// Integration service for Zapier, Google Drive, etc.

export interface Integration {
  id: string;
  name: string;
  icon: string;
  description: string;
  enabled: boolean;
  connected: boolean;
  config?: Record<string, any>;
}

export interface IntegrationAction {
  id: string;
  name: string;
  description: string;
  trigger: string;
  action: string;
}

class IntegrationService {
  private integrations: Integration[] = [
    {
      id: 'zapier',
      name: 'Zapier',
      icon: '⚡',
      description: 'Connect with 5000+ apps and automate workflows',
      enabled: false,
      connected: false
    },
    {
      id: 'google-drive',
      name: 'Google Drive',
      icon: '📁',
      description: 'Attach files and sync documents',
      enabled: false,
      connected: false
    },
    {
      id: 'slack',
      name: 'Slack',
      icon: '💬',
      description: 'Get notifications and updates in Slack',
      enabled: false,
      connected: false
    },
    {
      id: 'calendar',
      name: 'Google Calendar',
      icon: '📅',
      description: 'Sync tasks with calendar events',
      enabled: false,
      connected: false
    },
    {
      id: 'github',
      name: 'GitHub',
      icon: '💻',
      description: 'Link tasks to issues and pull requests',
      enabled: false,
      connected: false
    },
    {
      id: 'jira',
      name: 'Jira',
      icon: '🎯',
      description: 'Sync tasks with Jira tickets',
      enabled: false,
      connected: false
    }
  ];

  async getIntegrations(userId: string): Promise<Integration[]> {
    const stored = localStorage.getItem(`integrations_${userId}`);
    if (stored) {
      const saved = JSON.parse(stored);
      return this.integrations.map(integration => {
        const savedIntegration = saved.find((s: Integration) => s.id === integration.id);
        return savedIntegration || integration;
      });
    }
    return this.integrations;
  }

  async connectIntegration(userId: string, integrationId: string): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const integrations = await this.getIntegrations(userId);
    const integration = integrations.find(i => i.id === integrationId);
    
    if (integration) {
      integration.connected = true;
      integration.enabled = true;
      await this.saveIntegrations(userId, integrations);
      return true;
    }
    
    return false;
  }

  async disconnectIntegration(userId: string, integrationId: string): Promise<boolean> {
    const integrations = await this.getIntegrations(userId);
    const integration = integrations.find(i => i.id === integrationId);
    
    if (integration) {
      integration.connected = false;
      integration.enabled = false;
      await this.saveIntegrations(userId, integrations);
      return true;
    }
    
    return false;
  }

  private async saveIntegrations(userId: string, integrations: Integration[]): Promise<void> {
    localStorage.setItem(`integrations_${userId}`, JSON.stringify(integrations));
  }

  async getZapierActions(): Promise<IntegrationAction[]> {
    return [
      {
        id: 'task-created',
        name: 'New Task Created',
        description: 'Trigger when a new task is created',
        trigger: 'task.created',
        action: 'webhook'
      },
      {
        id: 'task-completed',
        name: 'Task Completed',
        description: 'Trigger when a task is marked as complete',
        trigger: 'task.completed',
        action: 'webhook'
      },
      {
        id: 'task-due',
        name: 'Task Due Soon',
        description: 'Trigger when a task is due within 24 hours',
        trigger: 'task.due_soon',
        action: 'webhook'
      }
    ];
  }
}

export const integrationService = new IntegrationService();

