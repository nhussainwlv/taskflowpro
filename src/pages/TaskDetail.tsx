import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Container,
  TextField,
  Button,
  Box,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Switch,
  FormControlLabel,
  Chip
} from '@mui/material';
import { Save, Delete } from '@mui/icons-material';
import { createTask, updateTask, getTasks, Task } from '../db/database';
import { sanitizeInput } from '../utils/security';
import { useInstallPrompt } from '../hooks/useInstallPrompt';
import TimeTracker from '../components/TimeTracker';

export default function TaskDetail() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { trackTaskCompletion } = useInstallPrompt();
  const [task, setTask] = useState<Partial<Task>>({
    title: '',
    description: '',
    priority: 'medium',
    completed: false
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id && id !== 'new') {
      loadTask(id);
    }
  }, [id]);

  const loadTask = async (taskId: string) => {
    try {
      const userId = 'current-user';
      const tasks = await getTasks(userId);
      const found = tasks.find(t => t.id === taskId);
      if (found) {
        setTask(found);
      }
    } catch (error) {
      console.error('Failed to load task:', error);
    }
  };

  const handleSave = async () => {
    if (!task.title?.trim()) return;

    setLoading(true);
    try {
      const sanitizedTitle = sanitizeInput(task.title);
      const sanitizedDescription = task.description ? sanitizeInput(task.description) : undefined;

      if (id && id !== 'new') {
        await updateTask(id, {
          ...task,
          title: sanitizedTitle,
          description: sanitizedDescription
        } as Partial<Task>);
      } else {
        const newTask = await createTask({
          title: sanitizedTitle,
          description: sanitizedDescription,
          priority: task.priority || 'medium',
          completed: task.completed || false,
          userId: 'current-user'
        });
        trackTaskCompletion();
        navigate(`/tasks/${newTask.id}`);
      }
      navigate('/tasks');
    } catch (error) {
      console.error('Failed to save task:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!id || id === 'new') return;
    // In a real app, this would call deleteTask
    navigate('/tasks');
  };

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      <Typography 
        variant="h5" 
        gutterBottom
        sx={{ 
          fontWeight: 700,
          letterSpacing: '-0.02em',
          color: 'text.primary',
          mb: 3
        }}
      >
        {id === 'new' ? 'New Task' : 'Edit Task'}
      </Typography>

      {id && id !== 'new' && task.title && (
        <TimeTracker taskId={id} taskTitle={task.title} />
      )}

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
        <TextField
          label="Title"
          value={task.title}
          onChange={(e) => setTask({ ...task, title: e.target.value })}
          required
          fullWidth
          inputProps={{ maxLength: 200 }}
        />

        <TextField
          label="Description"
          value={task.description || ''}
          onChange={(e) => setTask({ ...task, description: e.target.value })}
          multiline
          rows={4}
          fullWidth
          inputProps={{ maxLength: 1000 }}
        />

        <FormControl fullWidth>
          <InputLabel>Priority</InputLabel>
          <Select
            value={task.priority || 'medium'}
            label="Priority"
            onChange={(e) => setTask({ ...task, priority: e.target.value as Task['priority'] })}
          >
            <MenuItem value="low">Low</MenuItem>
            <MenuItem value="medium">Medium</MenuItem>
            <MenuItem value="high">High</MenuItem>
          </Select>
        </FormControl>

        <TextField
          label="Due Date"
          type="date"
          value={task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ''}
          onChange={(e) => setTask({ ...task, dueDate: e.target.value ? new Date(e.target.value).getTime() : undefined })}
          InputLabelProps={{ shrink: true }}
          fullWidth
        />

        <FormControlLabel
          control={
            <Switch
              checked={task.completed || false}
              onChange={(e) => setTask({ ...task, completed: e.target.checked })}
            />
          }
          label="Completed"
        />

        <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
          <Button
            variant="contained"
            startIcon={<Save />}
            onClick={handleSave}
            disabled={loading || !task.title?.trim()}
            sx={{ minHeight: '44px', flex: 1 }}
          >
            Save
          </Button>
          {id && id !== 'new' && (
            <Button
              variant="outlined"
              color="error"
              startIcon={<Delete />}
              onClick={handleDelete}
              sx={{ minHeight: '44px' }}
            >
              Delete
            </Button>
          )}
        </Box>
      </Box>
    </Container>
  );
}

