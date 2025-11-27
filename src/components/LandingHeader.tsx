import React from 'react';
import { Box, Typography, Link, Container } from '@mui/material';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';

const LandingHeader: React.FC = () => (
  <Box sx={{
    width: '100%',
    bgcolor: '#000',
    color: '#fff',
    py: 1,
  }}>
    <Container maxWidth="lg" sx={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontSize: 12,
      letterSpacing: 1,
    }}>
      <Typography variant="caption" sx={{ 
        fontWeight: 400,
        letterSpacing: 1,
        display: 'flex',
        alignItems: 'center',
        gap: 3
      }}>
        <span>WEST CITY STREET, ENIAC NY</span>
        <span>+1 (234) 567-8900</span>
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Link href="#about" color="inherit" underline="none" sx={{ 
          fontSize: 12,
          letterSpacing: 1,
          '&:hover': { color: '#1976d2' }
        }}>
          ABOUT
        </Link>
        <Link href="#faq" color="inherit" underline="none" sx={{ 
          fontSize: 12,
          letterSpacing: 1,
          '&:hover': { color: '#1976d2' }
        }}>
          FAQ
        </Link>
        <Box sx={{ display: 'flex', gap: 1.5, ml: 2 }}>
          <TwitterIcon sx={{ fontSize: 16, cursor: 'pointer', '&:hover': { color: '#1976d2' } }} />
          <FacebookIcon sx={{ fontSize: 16, cursor: 'pointer', '&:hover': { color: '#1976d2' } }} />
          <InstagramIcon sx={{ fontSize: 16, cursor: 'pointer', '&:hover': { color: '#1976d2' } }} />
        </Box>
      </Box>
    </Container>
  </Box>
);

export default LandingHeader; 