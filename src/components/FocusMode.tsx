import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Switch,
  FormControlLabel,
  Alert,
  useTheme
} from '@mui/material';
import {
  VisibilityOff,
  Visibility
} from '@mui/icons-material';

export default function FocusMode() {
  const theme = useTheme();
  const mode = theme.palette.mode;
  const [enabled, setEnabled] = useState(() => {
    return localStorage.getItem('focusMode') === 'true';
  });

  useEffect(() => {
    if (enabled) {
      // Hide navigation and distractions
      document.body.classList.add('focus-mode');
      localStorage.setItem('focusMode', 'true');
    } else {
      document.body.classList.remove('focus-mode');
      localStorage.setItem('focusMode', 'false');
    }
  }, [enabled]);

  return (
    <Card sx={{ borderRadius: '12px', mb: 3 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {enabled ? <VisibilityOff /> : <Visibility />}
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Focus Mode
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Hide distractions and focus on your tasks
              </Typography>
            </Box>
          </Box>
          <FormControlLabel
            control={
              <Switch
                checked={enabled}
                onChange={(e) => setEnabled(e.target.checked)}
                color="primary"
              />
            }
            label=""
          />
        </Box>
        {enabled && (
          <Alert severity="info" sx={{ mt: 2, borderRadius: '12px' }}>
            Focus mode is active. Navigation and non-essential elements are hidden.
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}

