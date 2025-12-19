import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Fab,
  List,
  ListItem,
  ListItemText,
  Checkbox,
  IconButton,
  Typography,
  Box,
  Chip,
  TextField,
  InputAdornment,
  useTheme
} from '@mui/material';
import { Add, Search, FilterList, TaskAlt } from '@mui/icons-material';
import { FixedSizeList } from 'react-window';
import AutoSizer from 'react-virtualized-auto-sizer';
import { format, isToday, isPast } from 'date-fns';
import { getTasks, Task } from '../db/database';
import { useInstallPrompt } from '../hooks/useInstallPrompt';
import { sanitizeInput } from '../utils/security';
import NaturalLanguageInput from '../components/NaturalLanguageInput';
import AISuggestionsPanel from '../components/AISuggestionsPanel';
import ProductivityDashboard from '../components/ProductivityDashboard';
import GamificationDisplay from '../components/GamificationDisplay';
import PomodoroTimer from '../components/PomodoroTimer';
import TaskTemplates from '../components/TaskTemplates';
import QuickActions from '../components/QuickActions';
import FocusMode from '../components/FocusMode';
import { gamificationService } from '../services/gamificationService';
import { useAuth } from '../contexts/AuthContext';

interface TaskListProps {
  filter?: 'today' | 'all';
}

export default function TaskList({ filter = 'all' }: TaskListProps) {
  const navigate = useNavigate();
  const theme = useTheme();
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const { trackTaskCompletion } = useInstallPrompt();

  useEffect(() => {
    loadTasks();
  }, [filter]);

  const loadTasks = async () => {
    try {
      // In a real app, this would get the current user ID
      const userId = 'current-user';
      const allTasks = await getTasks(userId);
      
      let filtered = allTasks;
      if (filter === 'today') {
        filtered = allTasks.filter(task => 
          task.dueDate && isToday(new Date(task.dueDate))
        );
      }

      setTasks(filtered);
    } catch (error) {
      console.error('Failed to load tasks:', error);
    }
  };

  const filteredTasks = useMemo(() => {
    if (!searchQuery) return tasks;
    const query = sanitizeInput(searchQuery).toLowerCase();
    return tasks.filter(task =>
      task.title.toLowerCase().includes(query) ||
      task.description?.toLowerCase().includes(query)
    );
  }, [tasks, searchQuery]);

  /**
   * Toggles task completion status with optimistic UI update
   * 
   * Process:
   * 1. Immediately updates UI (optimistic update for better UX)
   * 2. Tracks task completion for install prompt eligibility
   * 3. Awards XP and updates streak if completing (gamification)
   * 4. In production, would also persist to database via updateTask()
   * 
   * @param task - Task to toggle completion for
   */
  const handleToggleComplete = async (task: Task) => {
    // Optimistic update: Update UI immediately for instant feedback
    // If sync fails, the UI will be corrected when data reloads
    setTasks(prev => prev.map(t =>
      t.id === task.id ? { ...t, completed: !t.completed } : t
    ));

    // Only process completion (not uncompletion)
    if (!task.completed) {
      // Track for install prompt eligibility (3+ tasks triggers prompt)
      trackTaskCompletion();
      
      // Award XP and update streak for gamification
      if (user) {
        await gamificationService.completeTask(user.id);
        await gamificationService.updateStreak(user.id);
      }
    }

    // In production, persist to database:
    // await updateTask(task.id, { completed: !task.completed });
  };

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'default';
    }
  };

  const TaskRow = ({ index, style }: { index: number; style: React.CSSProperties }) => {
    const task = filteredTasks[index];
    if (!task) return null;

    const isOverdue = task.dueDate && isPast(new Date(task.dueDate)) && !task.completed;

    return (
      <ListItem
        style={style}
        secondaryAction={
          <Checkbox
            edge="end"
            checked={task.completed}
            onChange={() => handleToggleComplete(task)}
            inputProps={{ 'aria-label': 'task completed' }}
            sx={{ minWidth: '44px', minHeight: '44px' }}
          />
        }
        onClick={() => navigate(`/tasks/${task.id}`)}
        sx={{
          borderBottom: 1,
          borderColor: 'divider',
          cursor: 'pointer',
          minHeight: '64px'
        }}
      >
        <ListItemText
          primary={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
              <Typography
                variant="body1"
                sx={{
                  textDecoration: task.completed ? 'line-through' : 'none',
                  color: task.completed 
                    ? theme.palette.text.secondary 
                    : theme.palette.text.primary,
                  fontWeight: task.completed ? 400 : 500
                }}
              >
                {sanitizeInput(task.title)}
              </Typography>
              <Chip
                label={task.priority}
                size="small"
                color={getPriorityColor(task.priority) as any}
              />
              {isOverdue && (
                <Chip label="Overdue" size="small" color="error" />
              )}
            </Box>
          }
          secondary={
            <Box>
              {task.description && (
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: theme.palette.text.secondary,
                    noWrap: true
                  }}
                >
                  {sanitizeInput(task.description)}
                </Typography>
              )}
              {task.dueDate && (
                <Typography 
                  variant="caption" 
                  sx={{ 
                    color: isOverdue ? theme.palette.error.main : theme.palette.text.secondary,
                    fontWeight: isOverdue ? 600 : 400
                  }}
                >
                  Due: {format(new Date(task.dueDate), 'MMM d, yyyy')}
                </Typography>
              )}
            </Box>
          }
        />
      </ListItem>
    );
  };

  return (
    <Container 
      maxWidth="md" 
      sx={{ 
        py: 3,
        background: 'transparent'
      }}
    >
      {filter === 'all' && <FocusMode />}
      {filter === 'all' && <GamificationDisplay />}
      {filter === 'all' && <PomodoroTimer />}
      {filter === 'all' && <QuickActions />}
      {filter === 'all' && <TaskTemplates />}
      {filter === 'all' && <ProductivityDashboard />}
      {filter === 'all' && <AISuggestionsPanel />}
      <NaturalLanguageInput onTaskCreated={loadTasks} />
      
      <Box 
        sx={{ 
          mb: 3,
          background: theme.palette.mode === 'dark' 
            ? 'rgba(74, 158, 255, 0.1)' 
            : 'rgba(25, 118, 210, 0.05)',
          borderRadius: '16px',
          p: 3,
          border: theme.palette.mode === 'dark' 
            ? '1px solid rgba(255,255,255,0.08)' 
            : '1px solid rgba(0,0,0,0.08)'
        }}
      >
        <TextField
          fullWidth
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton edge="end" sx={{ minWidth: '44px', minHeight: '44px' }}>
                  <FilterList />
                </IconButton>
              </InputAdornment>
            )
          }}
          sx={{ 
            mb: 2,
            '& .MuiOutlinedInput-root': {
              borderRadius: '12px',
              background: theme.palette.mode === 'dark' 
                ? 'rgba(255,255,255,0.05)' 
                : '#FFFFFF'
            }
          }}
        />
        <Typography 
          variant="h5" 
          sx={{ 
            fontWeight: 700,
            color: theme.palette.text.primary,
            letterSpacing: '-0.02em'
          }}
        >
          {filter === 'today' ? "Today's Tasks" : 'All Tasks'} 
          <Box component="span" sx={{ ml: 1, color: theme.palette.text.secondary, fontWeight: 500 }}>
            ({filteredTasks.length})
          </Box>
        </Typography>
      </Box>

      {filteredTasks.length === 0 ? (
        <Box 
          sx={{ 
            textAlign: 'center', 
            py: 8,
            background: theme.palette.mode === 'dark' 
              ? 'rgba(255,255,255,0.03)' 
              : 'rgba(0,0,0,0.02)',
            borderRadius: '16px',
            border: `2px dashed ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`
          }}
        >
          <TaskAlt sx={{ fontSize: 64, color: theme.palette.text.secondary, mb: 2, opacity: 0.4 }} />
          <Typography variant="h6" sx={{ mb: 1, fontWeight: 600, color: theme.palette.text.primary }}>
            No tasks found
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
            {searchQuery ? 'Try a different search term' : 'Create your first task to get started!'}
          </Typography>
        </Box>
      ) : (
        <Box sx={{ height: 'calc(100vh - 300px)', width: '100%' }}>
          <AutoSizer>
            {({ height, width }) => (
              <FixedSizeList
                height={height}
                width={width}
                itemCount={filteredTasks.length}
                itemSize={80}
              >
                {TaskRow}
              </FixedSizeList>
            )}
          </AutoSizer>
        </Box>
      )}

      <Fab
        color="primary"
        aria-label="add task"
        sx={{
          position: 'fixed',
          bottom: 80,
          right: 16,
          minWidth: '56px',
          minHeight: '56px',
          background: theme.palette.primary.main,
          boxShadow: '0 4px 16px rgba(25, 118, 210, 0.3)',
          '&:hover': {
            transform: 'scale(1.05)',
            boxShadow: '0 8px 24px rgba(25, 118, 210, 0.4)',
            background: theme.palette.primary.dark
          },
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
        onClick={() => navigate('/tasks/new')}
      >
        <Add />
      </Fab>
    </Container>
  );
}

