import React from 'react';
import {
  Snackbar,
  Alert,
  Button,
  Box,
  Typography
} from '@mui/material';
import { GetApp, Close } from '@mui/icons-material';

interface InstallPromptProps {
  open: boolean;
  onInstall: () => Promise<void>;
  onDismiss: () => void;
}

export default function InstallPrompt({ open, onInstall, onDismiss }: InstallPromptProps) {
  const handleInstall = async () => {
    await onInstall();
  };

  return (
    <Snackbar
      open={open}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      onClose={onDismiss}
    >
      <Alert
        severity="info"
        action={
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Button
              color="inherit"
              size="small"
              onClick={handleInstall}
              startIcon={<GetApp />}
              sx={{ minHeight: '44px' }}
            >
              Install
            </Button>
            <Button
              color="inherit"
              size="small"
              onClick={onDismiss}
              sx={{ minWidth: '44px', minHeight: '44px' }}
            >
              <Close />
            </Button>
          </Box>
        }
        sx={{ width: '100%' }}
      >
        <Typography variant="body2">
          Install TaskFlow Pro for faster access and offline support!
        </Typography>
      </Alert>
    </Snackbar>
  );
}

