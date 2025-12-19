import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Chip,
  useTheme
} from '@mui/material';
import {
  TrendingUp,
  AccessTime,
  CheckCircle,
  Insights
} from '@mui/icons-material';
import { analyticsService } from '../services/analyticsService';
import { useAuth } from '../contexts/AuthContext';

export default function ProductivityDashboard() {
  const { user } = useAuth();
  const theme = useTheme();
  const [analytics, setAnalytics] = useState<any>(null);
  const [insights, setInsights] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [analyticsData, insightsData] = await Promise.all([
        analyticsService.getTaskAnalytics(user?.id || ''),
        analyticsService.getProductivityInsights(user?.id || '')
      ]);
      setAnalytics(analyticsData);
      setInsights(insightsData);
    } catch (error) {
      console.error('Failed to load analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !analytics) {
    return <LinearProgress sx={{ borderRadius: '8px', mb: 3 }} />;
  }

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
        Productivity Insights
      </Typography>
      
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: '12px', height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <CheckCircle sx={{ color: 'success.main' }} />
                <Typography variant="body2" color="text.secondary">
                  Completion Rate
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {Math.round(analytics.completionRate * 100)}%
              </Typography>
              <LinearProgress
                variant="determinate"
                value={analytics.completionRate * 100}
                sx={{ borderRadius: '4px', height: 8 }}
                color="success"
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: '12px', height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <AccessTime sx={{ color: 'primary.main' }} />
                <Typography variant="body2" color="text.secondary">
                  Avg. Time
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {analytics.averageCompletionTime}h
              </Typography>
              <Typography variant="caption" color="text.secondary">
                per task
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: '12px', height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <TrendingUp sx={{ color: 'warning.main' }} />
                <Typography variant="body2" color="text.secondary">
                  Productivity Score
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {analytics.productivityScore}
              </Typography>
              <LinearProgress
                variant="determinate"
                value={analytics.productivityScore}
                sx={{ borderRadius: '4px', height: 8 }}
                color="warning"
              />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: '12px', height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Insights sx={{ color: 'info.main' }} />
                <Typography variant="body2" color="text.secondary">
                  Peak Hours
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                {analytics.peakHours.map((hour: number) => (
                  <Chip
                    key={hour}
                    label={`${hour}:00`}
                    size="small"
                    sx={{ fontSize: '0.7rem' }}
                  />
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {insights && (
          <Grid item xs={12}>
            <Card sx={{ borderRadius: '12px', background: theme.palette.mode === 'dark' ? 'rgba(74, 158, 255, 0.1)' : 'rgba(25, 118, 210, 0.05)' }}>
              <CardContent>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                  💡 Insights & Recommendations
                </Typography>
                <Box component="ul" sx={{ m: 0, pl: 2 }}>
                  {insights.suggestions.map((suggestion: string, idx: number) => (
                    <li key={idx}>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        {suggestion}
                      </Typography>
                    </li>
                  ))}
                </Box>
                <Box sx={{ mt: 2, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Chip
                    label={`Best Day: ${insights.bestDay}`}
                    size="small"
                    color="primary"
                    variant="outlined"
                  />
                  <Chip
                    label={`Best Hour: ${insights.bestHour}:00`}
                    size="small"
                    color="primary"
                    variant="outlined"
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}

