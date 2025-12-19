import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Chip,
  useTheme
} from '@mui/material';
import {
  PlayArrow,
  Stop,
  AccessTime
} from '@mui/icons-material';
import { timeTrackingService } from '../services/timeTrackingService';
import { format } from 'date-fns';

interface TimeTrackerProps {
  taskId: string;
  taskTitle: string;
}

export default function TimeTracker({ taskId, taskTitle }: TimeTrackerProps) {
  const theme = useTheme();
  const [isTracking, setIsTracking] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [totalTime, setTotalTime] = useState(0);

  useEffect(() => {
    // Check if already tracking
    const active = timeTrackingService.getActiveEntry(taskId);
    setIsTracking(!!active);
    
    // Load total time
    setTotalTime(timeTrackingService.getTotalTaskTime(taskId));

    // Update elapsed time every second if tracking
    const interval = setInterval(() => {
      if (isTracking) {
        const elapsed = timeTrackingService.getElapsedTime(taskId);
        setElapsed(elapsed);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [taskId, isTracking]);

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${mins}m ${secs}s`;
    }
    return `${mins}m ${secs}s`;
  };

  const handleStart = () => {
    timeTrackingService.startTracking(taskId);
    setIsTracking(true);
    setElapsed(0);
  };

  const handleStop = () => {
    const duration = timeTrackingService.stopTracking(taskId);
    setIsTracking(false);
    setElapsed(0);
    setTotalTime(timeTrackingService.getTotalTaskTime(taskId));
  };

  return (
    <Card sx={{ borderRadius: '12px', mb: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AccessTime sx={{ color: 'primary.main' }} />
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              Time Tracker
            </Typography>
          </Box>
          {totalTime > 0 && (
            <Chip
              label={`Total: ${formatTime(totalTime)}`}
              size="small"
              color="primary"
              variant="outlined"
            />
          )}
        </Box>

        {isTracking && (
          <Box sx={{ mb: 2, textAlign: 'center' }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                fontFamily: 'monospace',
                color: theme.palette.mode === 'dark' ? '#E8EAED' : '#1A1A1A',
                mb: 1
              }}
            >
              {formatTime(elapsed)}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Tracking time for: {taskTitle}
            </Typography>
          </Box>
        )}

        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
          {!isTracking ? (
            <Button
              variant="contained"
              startIcon={<PlayArrow />}
              onClick={handleStart}
              sx={{ minHeight: '44px' }}
            >
              Start Timer
            </Button>
          ) : (
            <Button
              variant="contained"
              color="error"
              startIcon={<Stop />}
              onClick={handleStop}
              sx={{ minHeight: '44px' }}
            >
              Stop Timer
            </Button>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}

