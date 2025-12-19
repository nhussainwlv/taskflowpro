import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Chip,
  Avatar,
  Tooltip,
  Snackbar,
  Alert
} from '@mui/material';
import {
  EmojiEvents,
  LocalFireDepartment,
  Star
} from '@mui/icons-material';
import { gamificationService, UserStats } from '../services/gamificationService';
import { useAuth } from '../contexts/AuthContext';

export default function GamificationDisplay() {
  const { user } = useAuth();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [levelUp, setLevelUp] = useState(false);
  const [newAchievement, setNewAchievement] = useState<string | null>(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    if (!user) return;
    const userStats = await gamificationService.getUserStats(user.id);
    setStats(userStats);
  };

  if (!stats) {
    return null;
  }

  const progress = (stats.xp / stats.xpToNextLevel) * 100;
  const recentAchievements = stats.achievements.filter(a => a.unlockedAt).slice(-3);

  return (
    <Box sx={{ mb: 3 }}>
      <Card sx={{ borderRadius: '12px', background: 'linear-gradient(135deg, rgba(255, 193, 7, 0.1) 0%, rgba(255, 152, 0, 0.1) 100%)' }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar
                sx={{
                  width: 56,
                  height: 56,
                  background: 'linear-gradient(135deg, #FFC107 0%, #FF9800 100%)',
                  fontSize: '1.5rem',
                  fontWeight: 700
                }}
              >
                {stats.level}
              </Avatar>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Level {stats.level}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stats.xp} / {stats.xpToNextLevel} XP
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              {stats.streak > 0 && (
                <Tooltip title={`${stats.streak} day streak!`}>
                  <Chip
                    icon={<LocalFireDepartment />}
                    label={stats.streak}
                    color="error"
                    sx={{ fontWeight: 600 }}
                  />
                </Tooltip>
              )}
            </Box>
          </Box>

          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              borderRadius: '8px',
              height: 8,
              mb: 2,
              background: 'rgba(0,0,0,0.1)',
              '& .MuiLinearProgress-bar': {
                background: 'linear-gradient(90deg, #FFC107 0%, #FF9800 100%)'
              }
            }}
          />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {stats.tasksCompleted}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Tasks Done
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {stats.achievements.filter(a => a.unlockedAt).length}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Achievements
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {stats.badges.length}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Badges
              </Typography>
            </Box>
          </Box>

          {recentAchievements.length > 0 && (
            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                Recent Achievements
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {recentAchievements.map((achievement) => (
                  <Tooltip key={achievement.id} title={achievement.description}>
                    <Chip
                      icon={<span>{achievement.icon}</span>}
                      label={achievement.name}
                      size="small"
                      sx={{ fontWeight: 600 }}
                    />
                  </Tooltip>
                ))}
              </Box>
            </Box>
          )}
        </CardContent>
      </Card>

      <Snackbar
        open={levelUp}
        autoHideDuration={5000}
        onClose={() => setLevelUp(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity="success" sx={{ borderRadius: '12px' }}>
          🎉 Level Up! You're now level {stats.level}!
        </Alert>
      </Snackbar>

      <Snackbar
        open={!!newAchievement}
        autoHideDuration={5000}
        onClose={() => setNewAchievement(null)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity="info" sx={{ borderRadius: '12px' }}>
          🏆 Achievement Unlocked: {newAchievement}!
        </Alert>
      </Snackbar>
    </Box>
  );
}

