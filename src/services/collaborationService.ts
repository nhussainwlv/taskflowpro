// Real-time collaboration with role-based permissions

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'owner' | 'admin' | 'member' | 'viewer';
  joinedAt: number;
}

export interface Team {
  id: string;
  name: string;
  description?: string;
  members: TeamMember[];
  createdAt: number;
}

export interface Permission {
  canCreate: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canAssign: boolean;
  canView: boolean;
}

class CollaborationService {
  async getTeamPermissions(userId: string, teamId: string): Promise<Permission> {
    const team = await this.getTeam(teamId);
    const member = team.members.find(m => m.id === userId);
    
    if (!member) {
      return {
        canCreate: false,
        canEdit: false,
        canDelete: false,
        canAssign: false,
        canView: false
      };
    }
    
    switch (member.role) {
      case 'owner':
      case 'admin':
        return {
          canCreate: true,
          canEdit: true,
          canDelete: true,
          canAssign: true,
          canView: true
        };
      case 'member':
        return {
          canCreate: true,
          canEdit: true,
          canDelete: false,
          canAssign: true,
          canView: true
        };
      case 'viewer':
        return {
          canCreate: false,
          canEdit: false,
          canDelete: false,
          canAssign: false,
          canView: true
        };
      default:
        return {
          canCreate: false,
          canEdit: false,
          canDelete: false,
          canAssign: false,
          canView: false
        };
    }
  }

  async getTeam(teamId: string): Promise<Team> {
    // In production, this would fetch from backend
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return {
      id: teamId,
      name: 'My Team',
      description: 'Main collaboration team',
      members: [
        {
          id: 'user-1',
          name: 'You',
          email: 'you@example.com',
          role: 'owner',
          joinedAt: Date.now() - 30 * 24 * 60 * 60 * 1000
        }
      ],
      createdAt: Date.now() - 30 * 24 * 60 * 60 * 1000
    };
  }

  async inviteMember(teamId: string, email: string, role: TeamMember['role']): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 500));
    // In production, this would send an invitation
    return true;
  }

  async updateMemberRole(teamId: string, memberId: string, role: TeamMember['role']): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return true;
  }

  // Simulate real-time updates
  subscribeToUpdates(teamId: string, callback: (update: any) => void): () => void {
    // In production, this would use WebSockets or similar
    const interval = setInterval(() => {
      // Simulate updates
    }, 5000);
    
    return () => clearInterval(interval);
  }
}

export const collaborationService = new CollaborationService();

