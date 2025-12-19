import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  IconButton,
  Tooltip,
  useTheme
} from '@mui/material';
import {
  Add,
  Today,
  FilterList,
  Sort,
  Refresh,
  Download,
  Upload
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  action: () => void;
  color: string;
}

export default function QuickActions() {
  const navigate = useNavigate();
  const theme = useTheme();
  const mode = theme.palette.mode;
  
  const iconColor = mode === 'dark' ? '#E8EAED' : '#1A1A1A';

  const actions: QuickAction[] = [
    {
      id: 'new-task',
      label: 'New Task',
      icon: <Add />,
      action: () => navigate('/tasks/new'),
      color: theme.palette.primary.main
    },
    {
      id: 'today',
      label: "Today's Tasks",
      icon: <Today />,
      action: () => navigate('/tasks/today'),
      color: theme.palette.warning.main
    },
    {
      id: 'filter',
      label: 'Filter Tasks',
      icon: <FilterList />,
      action: () => {
        // In production, this would open filter dialog
        console.log('Filter tasks');
      },
      color: theme.palette.info.main
    },
    {
      id: 'sort',
      label: 'Sort Tasks',
      icon: <Sort />,
      action: () => {
        // In production, this would open sort dialog
        console.log('Sort tasks');
      },
      color: theme.palette.secondary.main
    },
    {
      id: 'refresh',
      label: 'Refresh',
      icon: <Refresh />,
      action: () => window.location.reload(),
      color: theme.palette.success.main
    },
    {
      id: 'export',
      label: 'Export Tasks',
      icon: <Download />,
      action: () => {
        // In production, this would export tasks
        console.log('Export tasks');
      },
      color: theme.palette.text.secondary
    }
  ];

  return (
    <Card sx={{ borderRadius: '12px', mb: 3 }}>
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Quick Actions
        </Typography>
        <Grid container spacing={2}>
          {actions.map((action) => (
            <Grid item xs={4} sm={3} md={2} key={action.id}>
              <Tooltip title={action.label}>
                <IconButton
                  onClick={action.action}
                  sx={{
                    width: '100%',
                    aspectRatio: '1',
                    minHeight: '64px',
                    background: mode === 'dark' 
                      ? 'rgba(255,255,255,0.05)' 
                      : 'rgba(0,0,0,0.02)',
                    border: `1px solid ${mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
                    borderRadius: '12px',
                    color: iconColor,
                    '&:hover': {
                      background: mode === 'dark' 
                        ? 'rgba(255,255,255,0.1)' 
                        : 'rgba(0,0,0,0.04)',
                      transform: 'translateY(-2px)',
                      borderColor: action.color
                    },
                    transition: 'all 0.3s'
                  }}
                >
                  {action.icon}
                </IconButton>
              </Tooltip>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
}

