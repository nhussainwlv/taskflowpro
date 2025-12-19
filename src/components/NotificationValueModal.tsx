import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import {
  NotificationsActive,
  AccessTime,
  CloudSync
} from '@mui/icons-material';

interface NotificationValueModalProps {
  open: boolean;
  onClose: () => void;
  onProceed: () => void;
}

export default function NotificationValueModal({
  open,
  onClose,
  onProceed
}: NotificationValueModalProps) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Enable Notifications</DialogTitle>
      <DialogContent>
        <Typography variant="body1" paragraph>
          Get notified about important updates and never miss a deadline!
        </Typography>
        <List>
          <ListItem>
            <ListItemIcon>
              <NotificationsActive color="primary" />
            </ListItemIcon>
            <ListItemText
              primary="Task Reminders"
              secondary="Get notified when tasks are due"
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <AccessTime color="primary" />
            </ListItemIcon>
            <ListItemText
              primary="Scheduled Updates"
              secondary="Receive daily summaries and updates"
            />
          </ListItem>
          <ListItem>
            <ListItemIcon>
              <CloudSync color="primary" />
            </ListItemIcon>
            <ListItemText
              primary="Sync Status"
              secondary="Know when your data syncs successfully"
            />
          </ListItem>
        </List>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Maybe Later</Button>
        <Button onClick={onProceed} variant="contained" sx={{ minHeight: '44px' }}>
          Continue
        </Button>
      </DialogActions>
    </Dialog>
  );
}

