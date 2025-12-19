import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel
} from '@mui/material';

interface NotificationTimingModalProps {
  open: boolean;
  onClose: () => void;
  onProceed: () => void;
}

export default function NotificationTimingModal({
  open,
  onClose,
  onProceed
}: NotificationTimingModalProps) {
  const [timing, setTiming] = useState('morning');

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>When would you like notifications?</DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary" paragraph>
          Choose your preferred notification timing. You can change this later in settings.
        </Typography>
        <FormControl component="fieldset" fullWidth>
          <FormLabel component="legend">Notification Timing</FormLabel>
          <RadioGroup
            value={timing}
            onChange={(e) => setTiming(e.target.value)}
          >
            <FormControlLabel
              value="morning"
              control={<Radio />}
              label="Morning (8:00 AM)"
            />
            <FormControlLabel
              value="afternoon"
              control={<Radio />}
              label="Afternoon (2:00 PM)"
            />
            <FormControlLabel
              value="evening"
              control={<Radio />}
              label="Evening (6:00 PM)"
            />
            <FormControlLabel
              value="custom"
              control={<Radio />}
              label="Custom (set in settings)"
            />
          </RadioGroup>
        </FormControl>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={onProceed} variant="contained" sx={{ minHeight: '44px' }}>
          Enable Notifications
        </Button>
      </DialogActions>
    </Dialog>
  );
}

