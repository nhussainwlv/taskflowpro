import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  IconButton
} from '@mui/material';
import {
  Add,
  Close,
  Description
} from '@mui/icons-material';
import { taskTemplateService, TaskTemplate } from '../services/taskTemplateService';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function TaskTemplates() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [templates, setTemplates] = useState<TaskTemplate[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<TaskTemplate | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = () => {
    const allTemplates = taskTemplateService.getTemplates();
    setTemplates(allTemplates);
  };

  const handleUseTemplate = async (template: TaskTemplate) => {
    setSelectedTemplate(template);
    setOpen(true);
  };

  const handleConfirm = async () => {
    if (!selectedTemplate || !user) return;

    try {
      await taskTemplateService.createTasksFromTemplate(selectedTemplate.id, user.id);
      setOpen(false);
      setSelectedTemplate(null);
      navigate('/tasks');
    } catch (error) {
      console.error('Failed to create tasks from template:', error);
    }
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Description sx={{ color: 'primary.main' }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Task Templates
          </Typography>
        </Box>
      </Box>

      <Grid container spacing={2}>
        {templates.map((template) => (
          <Grid item xs={12} sm={6} md={4} key={template.id}>
            <Card
              sx={{
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 3
                }
              }}
              onClick={() => handleUseTemplate(template)}
            >
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  {template.icon && (
                    <Typography variant="h5">{template.icon}</Typography>
                  )}
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, flex: 1 }}>
                    {template.name}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {template.description}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 1 }}>
                  <Chip label={template.category} size="small" />
                  <Chip label={`${template.tasks.length} tasks`} size="small" variant="outlined" />
                </Box>
                <Button
                  size="small"
                  variant="contained"
                  startIcon={<Add />}
                  fullWidth
                  sx={{ mt: 1 }}
                >
                  Use Template
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {selectedTemplate?.name}
            </Typography>
            <IconButton onClick={() => setOpen(false)} size="small">
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {selectedTemplate?.description}
          </Typography>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            Tasks that will be created:
          </Typography>
          <List>
            {selectedTemplate?.tasks.map((task, idx) => (
              <ListItem key={idx} sx={{ px: 0 }}>
                <ListItemText
                  primary={task.title}
                  secondary={
                    <Box sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
                      <Chip
                        label={task.priority}
                        size="small"
                        color={task.priority === 'high' ? 'error' : task.priority === 'medium' ? 'warning' : 'default'}
                      />
                      {task.estimatedTime && (
                        <Chip
                          label={`${task.estimatedTime} min`}
                          size="small"
                          variant="outlined"
                        />
                      )}
                    </Box>
                  }
                />
              </ListItem>
            ))}
          </List>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleConfirm} variant="contained" sx={{ minHeight: '44px' }}>
            Create Tasks
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

