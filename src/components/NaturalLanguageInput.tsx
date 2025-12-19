import React, { useState } from 'react';
import {
  TextField,
  Box,
  Chip,
  IconButton,
  Tooltip,
  Paper
} from '@mui/material';
import { Send, Mic, SmartToy } from '@mui/icons-material';
import { aiService } from '../services/aiService';
import { voiceService } from '../services/voiceService';
import { createTask } from '../db/database';
import { useAuth } from '../contexts/AuthContext';

interface NaturalLanguageInputProps {
  onTaskCreated?: () => void;
}

export default function NaturalLanguageInput({ onTaskCreated }: NaturalLanguageInputProps) {
  const { user } = useAuth();
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  /**
   * Handles natural language task creation
   * 
   * Process:
   * 1. Parses natural language input using AI service
   * 2. Extracts: title, priority, due date, time estimates, tags
   * 3. Creates task with parsed data
   * 4. Clears input and refreshes task list
   * 
   * Example inputs:
   * - "Create urgent meeting prep task for tomorrow"
   * - "Add high priority task due next week, 2 hours"
   * - "New task: Review documents today"
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    setIsProcessing(true);
    try {
      // Parse natural language to extract task details
      // This uses NLP to understand user intent and extract structured data
      const parsed = await aiService.parseNaturalLanguage(input);
      
      // Create task with parsed information
      await createTask({
        title: parsed.title,
        description: parsed.description,
        priority: parsed.priority,
        dueDate: parsed.dueDate,
        userId: user?.id || 'current-user'
      });
      
      // Clear input and suggestions for next task
      setInput('');
      setSuggestions([]);
      
      // Refresh task list to show new task
      if (onTaskCreated) onTaskCreated();
    } catch (error) {
      console.error('Failed to create task:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  /**
   * Handles voice input for hands-free task creation
   * 
   * Uses Web Speech API to convert speech to text.
   * The transcribed text is then processed by natural language parser.
   * 
   * Browser support:
   * - Chrome/Edge: Full support
   * - Safari: Limited support
   * - Firefox: Not supported
   */
  const handleVoiceInput = async () => {
    if (!voiceService.isSupported()) {
      alert('Voice recognition is not supported in your browser');
      return;
    }

    setIsListening(true);
    // Start listening and process result when speech is recognized
    await voiceService.startListening((text) => {
      setInput(text); // Set transcribed text as input
      setIsListening(false); // Stop listening indicator
    });
  };

  const quickSuggestions = [
    'Create urgent task for tomorrow',
    'Add meeting prep task',
    'New high priority task',
    'Task due next week'
  ];

  return (
    <Box sx={{ mb: 3 }}>
      <Paper
        elevation={0}
        sx={{
          p: 2,
          borderRadius: '16px',
          border: '1px solid',
          borderColor: 'divider',
          background: 'background.paper'
        }}
      >
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
          <Box sx={{ flex: 1, position: 'relative' }}>
            <TextField
              fullWidth
              placeholder="Type or speak your task... (e.g., 'Create urgent meeting prep task for tomorrow')"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isProcessing}
              multiline
              maxRows={3}
              InputProps={{
                startAdornment: (
                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 1 }}>
                    {quickSuggestions.slice(0, 2).map((suggestion, idx) => (
                      <Chip
                        key={idx}
                        label={suggestion}
                        size="small"
                        onClick={() => setInput(suggestion)}
                        sx={{ fontSize: '0.75rem', height: '24px' }}
                      />
                    ))}
                  </Box>
                )
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '12px'
                }
              }}
            />
            {suggestions.length > 0 && (
              <Box sx={{ mt: 1, display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                {suggestions.map((suggestion, idx) => (
                  <Chip
                    key={idx}
                    label={suggestion}
                    size="small"
                    onClick={() => setInput(suggestion)}
                    sx={{ fontSize: '0.75rem' }}
                  />
                ))}
              </Box>
            )}
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Tooltip title="Voice Input">
              <IconButton
                onClick={handleVoiceInput}
                disabled={isProcessing || !voiceService.isSupported()}
                sx={{
                  minWidth: '44px',
                  minHeight: '44px',
                  color: isListening ? 'error.main' : 'text.secondary',
                  animation: isListening ? 'pulse 1.5s ease-in-out infinite' : 'none',
                  '@keyframes pulse': {
                    '0%, 100%': { opacity: 1 },
                    '50%': { opacity: 0.5 }
                  }
                }}
              >
                <Mic />
              </IconButton>
            </Tooltip>
            <Tooltip title="AI Suggestions">
              <IconButton
                onClick={async () => {
                  const suggestions = await aiService.getTaskSuggestions(user?.id || '');
                  setSuggestions(suggestions.map(s => s.title));
                }}
                disabled={isProcessing}
                sx={{ minWidth: '44px', minHeight: '44px' }}
              >
                <SmartToy />
              </IconButton>
            </Tooltip>
            <IconButton
              type="submit"
              disabled={!input.trim() || isProcessing}
              color="primary"
              sx={{
                minWidth: '44px',
                minHeight: '44px',
                background: 'primary.main',
                color: 'white',
                '&:hover': {
                  background: 'primary.dark'
                },
                '&:disabled': {
                  background: 'action.disabledBackground',
                  color: 'action.disabled'
                }
              }}
            >
              <Send />
            </IconButton>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}

