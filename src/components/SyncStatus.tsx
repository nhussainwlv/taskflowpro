import React from 'react';
import { IconButton, Tooltip, Badge, useTheme } from '@mui/material';
import { CloudSync, CloudOff, Sync } from '@mui/icons-material';
import { useSync } from '../contexts/SyncContext';

export default function SyncStatus() {
  const { isOnline, isSyncing, pendingCount, syncNow } = useSync();
  const theme = useTheme();
  const mode = theme.palette.mode;
  
  const iconColor = mode === 'dark' ? '#E8EAED' : '#1A1A1A';
  const iconButtonSx = {
    minWidth: '44px',
    minHeight: '44px',
    color: iconColor,
    '&:hover': {
      background: mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.04)'
    }
  };

  if (!isOnline) {
    return (
      <Tooltip title="Offline">
        <IconButton sx={iconButtonSx}>
          <CloudOff />
        </IconButton>
      </Tooltip>
    );
  }

  if (isSyncing) {
    return (
      <Tooltip title="Syncing...">
        <IconButton sx={iconButtonSx}>
          <Sync />
        </IconButton>
      </Tooltip>
    );
  }

  if (pendingCount > 0) {
    return (
      <Tooltip title={`${pendingCount} items pending sync`}>
        <IconButton
          onClick={syncNow}
          sx={iconButtonSx}
        >
          <Badge badgeContent={pendingCount} color="error">
            <CloudSync />
          </Badge>
        </IconButton>
      </Tooltip>
    );
  }

  return (
    <Tooltip title="All synced">
      <IconButton sx={iconButtonSx}>
        <CloudSync />
      </IconButton>
    </Tooltip>
  );
}

