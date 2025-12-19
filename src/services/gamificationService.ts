// Gamification service for user engagement

export interface UserStats {
  level: number;
  xp: number;
  xpToNextLevel: number;
  streak: number;
  tasksCompleted: number;
  achievements: Achievement[];
  badges: Badge[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: number;
  progress: number;
  maxProgress: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt?: number;
}

class GamificationService {
  private achievements: Achievement[] = [
    {
      id: 'first-task',
      name: 'Getting Started',
      description: 'Complete your first task',
      icon: '🎯',
      progress: 0,
      maxProgress: 1
    },
    {
      id: 'task-master',
      name: 'Task Master',
      description: 'Complete 10 tasks',
      icon: '⭐',
      progress: 0,
      maxProgress: 10
    },
    {
      id: 'streak-7',
      name: 'Week Warrior',
      description: 'Maintain a 7-day streak',
      icon: '🔥',
      progress: 0,
      maxProgress: 7
    },
    {
      id: 'early-bird',
      name: 'Early Bird',
      description: 'Complete 5 tasks before 9 AM',
      icon: '🌅',
      progress: 0,
      maxProgress: 5
    },
    {
      id: 'night-owl',
      name: 'Night Owl',
      description: 'Complete 5 tasks after 9 PM',
      icon: '🦉',
      progress: 0,
      maxProgress: 5
    },
    {
      id: 'speed-demon',
      name: 'Speed Demon',
      description: 'Complete 3 tasks in one hour',
      icon: '⚡',
      progress: 0,
      maxProgress: 3
    }
  ];

  async getUserStats(userId: string): Promise<UserStats> {
    const stored = localStorage.getItem(`gamification_${userId}`);
    if (stored) {
      return JSON.parse(stored);
    }

    return {
      level: 1,
      xp: 0,
      xpToNextLevel: 100,
      streak: 0,
      tasksCompleted: 0,
      achievements: this.achievements,
      badges: []
    };
  }

  async completeTask(userId: string): Promise<{ xp: number; levelUp: boolean; achievements: Achievement[] }> {
    const stats = await this.getUserStats(userId);
    
    // Award XP
    const xpGained = 10;
    stats.xp += xpGained;
    stats.tasksCompleted += 1;
    
    // Check for level up
    let levelUp = false;
    if (stats.xp >= stats.xpToNextLevel) {
      stats.level += 1;
      stats.xp -= stats.xpToNextLevel;
      stats.xpToNextLevel = Math.floor(stats.xpToNextLevel * 1.5);
      levelUp = true;
    }
    
    // Update achievements
    const newAchievements: Achievement[] = [];
    stats.achievements.forEach(achievement => {
      if (!achievement.unlockedAt) {
        if (achievement.id === 'first-task' && stats.tasksCompleted >= 1) {
          achievement.unlockedAt = Date.now();
          achievement.progress = 1;
          newAchievements.push(achievement);
        } else if (achievement.id === 'task-master' && stats.tasksCompleted >= 10) {
          achievement.unlockedAt = Date.now();
          achievement.progress = 10;
          newAchievements.push(achievement);
        } else if (achievement.id === 'task-master') {
          achievement.progress = stats.tasksCompleted;
        }
      }
    });
    
    // Save stats
    localStorage.setItem(`gamification_${userId}`, JSON.stringify(stats));
    
    return { xp: xpGained, levelUp, achievements: newAchievements };
  }

  async updateStreak(userId: string): Promise<number> {
    const stats = await this.getUserStats(userId);
    const lastActive = localStorage.getItem(`last_active_${userId}`);
    const today = new Date().toDateString();
    
    if (lastActive === today) {
      return stats.streak; // Already counted today
    }
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();
    
    if (lastActive === yesterdayStr) {
      stats.streak += 1;
    } else {
      stats.streak = 1;
    }
    
    localStorage.setItem(`last_active_${userId}`, today);
    localStorage.setItem(`gamification_${userId}`, JSON.stringify(stats));
    
    return stats.streak;
  }
}

export const gamificationService = new GamificationService();

