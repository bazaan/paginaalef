import React from 'react';
import { Box, Typography, Button, Container, Grid } from '@mui/material';

const HERO_BG = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80'; // Doctor profesional, fondo azul, Unsplash

const LandingHero: React.FC = () => (
  <Box
    id="home"
    sx={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      background: `linear-gradient(rgba(25, 118, 210, 0.65), rgba(25, 118, 210, 0.45)), url(${HERO_BG}) center/cover no-repeat`,
      overflow: 'hidden',
    }}
  >
    {/* Fondo de ondas animadas SVG */}
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'none',
      }}
    >
      <svg width="100%" height="100%" viewBox="0 0 1440 600" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', bottom: 0 }}>
        <path fill="#1976d2" fillOpacity="0.18">
          <animate attributeName="d" dur="8s" repeatCount="indefinite"
            values="M0,400 Q360,300 720,400 T1440,400 V600 H0Z;
                    M0,420 Q360,350 720,420 T1440,420 V600 H0Z;
                    M0,400 Q360,300 720,400 T1440,400 V600 H0Z" />
        </path>
        <path fill="#64b5f6" fillOpacity="0.22">
          <animate attributeName="d" dur="10s" repeatCount="indefinite"
            values="M0,450 Q480,500 960,450 T1440,450 V600 H0Z;
                    M0,470 Q480,520 960,470 T1440,470 V600 H0Z;
                    M0,450 Q480,500 960,450 T1440,450 V600 H0Z" />
        </path>
        <path fill="#90caf9" fillOpacity="0.18">
          <animate attributeName="d" dur="12s" repeatCount="indefinite"
            values="M0,500 Q360,550 720,500 T1440,500 V600 H0Z;
                    M0,520 Q360,570 720,520 T1440,520 V600 H0Z;
                    M0,500 Q360,550 720,500 T1440,500 V600 H0Z" />
        </path>
      </svg>
    </Box>
    <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
      <Grid container alignItems="center" spacing={4}>
        <Grid item xs={12} md={7}>
          <Box>
            <Typography
              variant="overline"
              sx={{
                fontSize: '1.1rem',
                letterSpacing: 2,
                color: '#bbdefb',
                mb: 1,
                fontWeight: 700,
                display: 'block',
              }}
            >
              Plataforma IA para clínicas
            </Typography>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.2rem', sm: '3rem', md: '3.5rem' },
                fontWeight: 700,
                lineHeight: 1.15,
                mb: 3,
                color: '#fff',
                textShadow: '0 2px 16px rgba(25, 118, 210, 0.25)',
              }}
            >
              Inteligencia Artificial para tu Clínica
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: '1.1rem', md: '1.25rem' },
                mb: 4,
                color: '#e3f2fd',
                maxWidth: 500,
                textShadow: '0 1px 8px rgba(25, 118, 210, 0.18)',
              }}
            >
              Optimiza la gestión de tu clínica con nuestra plataforma impulsada por IA
            </Typography>
            <Button
              variant="contained"
              size="large"
              sx={{
                bgcolor: '#fff',
                color: '#1976d2',
                fontSize: '1rem',
                py: 1.5,
                px: 4,
                borderRadius: 3,
                boxShadow: '0 4px 24px 0 rgba(25, 118, 210, 0.10)',
                fontWeight: 700,
                '&:hover': {
                  bgcolor: '#1976d2',
                  color: '#fff',
                },
              }}
            >
              Solicitar Demo
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Container>
  </Box>
);

export default LandingHero; 