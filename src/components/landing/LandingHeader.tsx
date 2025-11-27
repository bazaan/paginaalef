import React from 'react';
import { Box, Container, IconButton, Typography, Link } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import Logo from '../common/Logo';

const LandingHeader = () => {
  return (
    <Box sx={{ 
      bgcolor: '#000000', 
      color: 'white',
      py: 0.75,
      borderBottom: '1px solid rgba(255,255,255,0.1)'
    }}>
      <Container maxWidth="lg" sx={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Box component="img" src="/images/alef-logo-new.svg" alt="Alef Logo" sx={{ 
            height: 60, 
            width: 'auto',
            minWidth: '100px',
            mr: 1.5, 
            filter: 'brightness(0) invert(1)',
            opacity: 1,
            transform: 'scale(1.15)',
            transition: 'all 0.2s ease-in-out'
          }} />
          <Typography variant="h6" sx={{ color: 'white', fontWeight: 700, ml: 1 }}>
            Alef Company
          </Typography>
          <Box 
            component="span" 
            sx={{ 
              mx: 2,
              color: 'rgba(255,255,255,0.5)',
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <LocationOnIcon sx={{ fontSize: '1rem', mr: 0.5 }} />
            Ciudad de México
            <Box component="span" sx={{ mx: 1 }}>|</Box>
            <PhoneIcon sx={{ fontSize: '1rem', mr: 0.5 }} />
            (55) 1234-5678
          </Box>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton 
            component={Link} 
            href="https://www.instagram.com/company.alef/" 
            target="_blank"
            size="small" 
            sx={{ 
              color: 'white',
              '&:hover': { color: '#4D9CFF' }
            }}
          >
            <InstagramIcon sx={{ fontSize: '1.2rem' }} />
          </IconButton>
          <IconButton 
            component={Link} 
            href="https://facebook.com" 
            target="_blank"
            size="small" 
            sx={{ 
              color: 'white',
              '&:hover': { color: '#4D9CFF' }
            }}
          >
            <FacebookIcon sx={{ fontSize: '1.2rem' }} />
          </IconButton>
          <IconButton 
            component={Link} 
            href="https://twitter.com" 
            target="_blank"
            size="small" 
            sx={{ 
              color: 'white',
              '&:hover': { color: '#4D9CFF' }
            }}
          >
            <TwitterIcon sx={{ fontSize: '1.2rem' }} />
          </IconButton>
          <IconButton 
            component={Link} 
            href="mailto:contacto@alef.com" 
            size="small" 
            sx={{ 
              color: 'white',
              '&:hover': { color: '#4D9CFF' }
            }}
          >
            <EmailIcon sx={{ fontSize: '1.2rem' }} />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
};

export default LandingHeader; 