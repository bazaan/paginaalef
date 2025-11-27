import React from 'react';
import { Box, Typography } from '@mui/material';

interface LogoProps {
  variant?: 'light' | 'dark';
  showText?: boolean;
  height?: number | string;
}

const Logo: React.FC<LogoProps> = ({ 
  variant = 'dark', 
  showText = true,
  height = 40
}) => {
  const textColor = variant === 'light' ? '#FFFFFF' : '#0066CC';
  
  return (
    <Box sx={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: 1,
      height: height
    }}>
      <Box
        component="img"
        src="/images/alef-logo-new.svg"
        alt="Alef Logo"
        sx={{
          height: '100%',
          width: 'auto',
          minHeight: '32px',
          filter: variant === 'light' ? 'brightness(0) invert(1)' : 'none',
          opacity: variant === 'light' ? 0.95 : 1
        }}
      />
      {showText && (
        <Typography
          variant="h5"
          sx={{
            fontWeight: 600,
            fontSize: `calc(${typeof height === 'number' ? height + 'px' : height} * 0.6)`,
            color: textColor,
            fontFamily: '"Poppins", sans-serif',
            letterSpacing: '-0.02em',
            lineHeight: 1
          }}
        >
          Alef
          <Typography
            component="span"
            sx={{
              fontSize: 'inherit',
              fontWeight: 400,
              color: '#4D9CFF',
              marginLeft: '0.2em'
            }}
          >
            Company
          </Typography>
        </Typography>
      )}
    </Box>
  );
};

export default Logo; 