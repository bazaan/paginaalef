import React from 'react';
import { Snackbar, Alert, AlertColor } from '@mui/material';

interface NotificationAlertProps {
  open: boolean;
  message: string;
  severity: AlertColor;
  onClose: () => void;
}

export const NotificationAlert: React.FC<NotificationAlertProps> = ({
  open,
  message,
  severity,
  onClose,
}) => {
  return (
    <Snackbar
      open={open}
      autoHideDuration={6000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
    >
      <Alert onClose={onClose} severity={severity} sx={{ width: '100%' }} variant="filled">
        {message}
      </Alert>
    </Snackbar>
  );
}; 