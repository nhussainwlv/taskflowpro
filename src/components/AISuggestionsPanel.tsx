import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  LinearProgress,
  IconButton,
  Collapse
} from '@mui/material';
import {
  SmartToy,
  Add,
  Close,
  TrendingUp
} from '@mui/icons-material';
import { aiService, TaskSuggestion } from '../services/aiService';
import { useAuth } from '../contexts/AuthContext';
import { createTask } from '../db/database';

export default function AISuggestionsPanel() {
  const { user } = useAuth();
  const [suggestions, setSuggestions] = useState<TaskSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    loadSuggestions();
  }, []);

  const loadSuggestions = async () => {
    setLoading(true);
    try {
      const result = await aiService.getTaskSuggestions(user?.id || '');
      setSuggestions(result);
    } catch (error) {
      console.error('Failed to load suggestions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (suggestion: TaskSuggestion) => {
    try {
      await createTask({
        title: suggestion.title,
        description: suggestion.description,
        priority: suggestion.priority,
        userId: user?.id || 'current-user'
      });
      // Remove the suggestion
      setSuggestions(prev => prev.filter(s => s.id !== suggestion.id));
    } catch (error) {
      console.error('Failed to create task:', error);
    }
  };

  if (suggestions.length === 0 && !loading) {
    return null;
  }

  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <SmartToy sx={{ color: 'primary.main' }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            AI Suggestions
          </Typography>
          <Chip label={suggestions.length} size="small" color="primary" />
        </Box>
        <IconButton onClick={() => setOpen(!open)} size="small">
          {open ? <Close /> : <TrendingUp />}
        </IconButton>
      </Box>

      <Collapse in={open}>
        {loading ? (
          <LinearProgress sx={{ borderRadius: '8px' }} />
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {suggestions.map((suggestion) => (
              <Card
                key={suggestion.id}
                sx={{
                  borderRadius: '12px',
                  border: '1px solid',
                  borderColor: 'divider',
                  transition: 'all 0.3s',
                  '&:hover': {
                    boxShadow: 2,
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {suggestion.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        {suggestion.description}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 1 }}>
                        <Chip
                          label={suggestion.priority}
                          size="small"
                          color={suggestion.priority === 'high' ? 'error' : suggestion.priority === 'medium' ? 'warning' : 'default'}
                        />
                        <Chip
                          label={`${suggestion.estimatedTime} min`}
                          size="small"
                          variant="outlined"
                        />
                        <Chip
                          label={`${Math.round(suggestion.confidence * 100)}% match`}
                          size="small"
                          variant="outlined"
                          color="primary"
                        />
                      </Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                        {suggestion.reasoning}
                      </Typography>
                    </Box>
                  </Box>
                  <Button
                    startIcon={<Add />}
                    onClick={() => handleCreateTask(suggestion)}
                    size="small"
                    variant="contained"
                    sx={{ mt: 1 }}
                  >
                    Add Task
                  </Button>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </Collapse>
    </Box>
  );
}

