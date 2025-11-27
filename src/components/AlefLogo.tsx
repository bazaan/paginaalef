import React from 'react';
import { Box, BoxProps } from '@mui/material';

interface AlefLogoProps extends BoxProps {
  width?: number | string;
  height?: number | string;
  size?: 'default' | 'small';
}

const AlefLogo: React.FC<AlefLogoProps> = ({ 
  width, 
  height,
  size = 'default',
  ...props 
}) => {
  const logoWidth = width || (size === 'small' ? '280px' : '360px');
  const logoHeight = height || 'auto';
  
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        alignItems: 'center',
        justifyContent: 'flex-start',
        marginLeft: { xs: 3, sm: 5, md: 8 },
        marginRight: 3,
        padding: 2,
        height: '100%'
      }}
      {...props}
    >
      <img 
        src="/images/alef-logo-new.svg"
        alt="Alef Company Logo"
        style={{ 
          display: 'block',
          width: logoWidth, 
          height: logoHeight,
          objectFit: 'contain',
          minHeight: '45px'
        }}
      />
    </Box>
  );
};

export default AlefLogo; 