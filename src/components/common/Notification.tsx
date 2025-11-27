import React from 'react';
import { Snackbar, Alert, Grow } from '@mui/material';

interface NotificationAlertProps {
  open: boolean;
  message: string;
  severity: 'success' | 'error' | 'info' | 'warning';
  onClose: () => void;
  onClick?: () => void;
}

function GrowTransition(props) {
  return <Grow {...props} />;
}

export const NotificationAlert: React.FC<NotificationAlertProps> = ({
  open,
  message,
  severity,
  onClose,
  onClick,
}) => {
  return (
    <Snackbar
      open={open}
      autoHideDuration={6000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      TransitionComponent={GrowTransition}
    >
      <Alert onClose={onClose} severity={severity} sx={{ width: '100%', cursor: onClick ? 'pointer' : 'default' }} onClick={onClick}>
        {message}
      </Alert>
    </Snackbar>
  );
}; 