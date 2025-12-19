import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  LinearProgress,
  Chip,
  useTheme
} from '@mui/material';
import {
  PlayArrow,
  Pause,
  Stop,
  Timer
} from '@mui/icons-material';
import { pomodoroService } from '../services/pomodoroService';

export default function PomodoroTimer() {
  const theme = useTheme();
  const [remaining, setRemaining] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionType, setSessionType] = useState<'work' | 'short-break' | 'long-break'>('work');
  const [todayCount, setTodayCount] = useState(0);

  useEffect(() => {
    setTodayCount(pomodoroService.getTotalPomodorosToday());
    const interval = setInterval(() => {
      setIsRunning(pomodoroService.getIsRunning());
      setRemaining(pomodoroService.getRemainingSeconds());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = (type: 'work' | 'short-break' | 'long-break') => {
    setSessionType(type);
    if (type === 'work') {
      pomodoroService.startWorkSession(
        undefined,
        (remaining) => {
          setRemaining(remaining);
          setIsRunning(true);
        },
        () => {
          setIsRunning(false);
          setRemaining(0);
          setTodayCount(pomodoroService.getTotalPomodorosToday());
          // Show notification
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Pomodoro Complete! 🎉', {
              body: 'Time for a break!',
              icon: '/pwa-192x192.png'
            });
          }
        }
      );
    } else if (type === 'short-break') {
      pomodoroService.startShortBreak(
        (remaining) => {
          setRemaining(remaining);
          setIsRunning(true);
        },
        () => {
          setIsRunning(false);
          setRemaining(0);
        }
      );
    } else {
      pomodoroService.startLongBreak(
        (remaining) => {
          setRemaining(remaining);
          setIsRunning(true);
        },
        () => {
          setIsRunning(false);
          setRemaining(0);
        }
      );
    }
  };

  const handlePause = () => {
    pomodoroService.pauseTimer();
    setIsRunning(false);
  };

  const handleResume = () => {
    pomodoroService.resumeTimer();
    setIsRunning(true);
  };

  const handleStop = () => {
    pomodoroService.stopTimer();
    setIsRunning(false);
    setRemaining(0);
  };

  const getProgress = (): number => {
    const total = sessionType === 'work' ? 25 * 60 : sessionType === 'long-break' ? 15 * 60 : 5 * 60;
    return total > 0 ? ((total - remaining) / total) * 100 : 0;
  };

  return (
    <Card sx={{ borderRadius: '12px', mb: 3 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Timer sx={{ color: 'primary.main' }} />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Pomodoro Timer
            </Typography>
          </Box>
          <Chip label={`${todayCount} today`} size="small" color="primary" />
        </Box>

        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              fontFamily: 'monospace',
              color: theme.palette.mode === 'dark' ? '#E8EAED' : '#1A1A1A',
              mb: 2
            }}
          >
            {formatTime(remaining)}
          </Typography>
          <LinearProgress
            variant="determinate"
            value={getProgress()}
            sx={{
              height: 8,
              borderRadius: '4px',
              mb: 2
            }}
            color={sessionType === 'work' ? 'primary' : 'success'}
          />
        </Box>

        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap', mb: 2 }}>
          {!isRunning && remaining === 0 && (
            <>
              <Button
                variant="contained"
                onClick={() => handleStart('work')}
                startIcon={<PlayArrow />}
                sx={{ minHeight: '44px' }}
              >
                Work (25min)
              </Button>
              <Button
                variant="outlined"
                onClick={() => handleStart('short-break')}
                startIcon={<PlayArrow />}
                sx={{ minHeight: '44px' }}
              >
                Break (5min)
              </Button>
              <Button
                variant="outlined"
                onClick={() => handleStart('long-break')}
                startIcon={<PlayArrow />}
                sx={{ minHeight: '44px' }}
              >
                Long Break (15min)
              </Button>
            </>
          )}

          {isRunning && (
            <>
              <IconButton
                onClick={handlePause}
                color="primary"
                sx={{ minWidth: '44px', minHeight: '44px' }}
              >
                <Pause />
              </IconButton>
              <IconButton
                onClick={handleStop}
                color="error"
                sx={{ minWidth: '44px', minHeight: '44px' }}
              >
                <Stop />
              </IconButton>
            </>
          )}

          {!isRunning && remaining > 0 && (
            <>
              <Button
                variant="contained"
                onClick={handleResume}
                startIcon={<PlayArrow />}
                sx={{ minHeight: '44px' }}
              >
                Resume
              </Button>
              <Button
                variant="outlined"
                onClick={handleStop}
                startIcon={<Stop />}
                sx={{ minHeight: '44px' }}
              >
                Stop
              </Button>
            </>
          )}
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center' }}>
          {sessionType === 'work' && 'Focus time - work on your tasks'}
          {sessionType === 'short-break' && 'Take a short break'}
          {sessionType === 'long-break' && 'Take a longer break - you earned it!'}
        </Typography>
      </CardContent>
    </Card>
  );
}

