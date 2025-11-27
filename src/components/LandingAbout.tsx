import React from 'react';
import { Box, Typography, Button, Grid } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const LandingAbout: React.FC = () => (
  <Box id="about" sx={{ py: 10, bgcolor: '#f8faff' }}>
    <Grid container spacing={6} alignItems="center" justifyContent="center">
      <Grid item xs={12} md={6}>
        <Box sx={{ pl: { md: 6 }, pr: { md: 4 } }}>
          <Typography 
            variant="h3" 
            sx={{ 
              fontWeight: 800, 
              mb: 3,
              color: '#1a1a1a',
              fontSize: { xs: '2rem', md: '2.5rem' }
            }}
          >
            Transformamos la Gestión Clínica con IA
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              mb: 4, 
              color: 'text.secondary', 
              fontSize: '1.1rem',
              lineHeight: 1.7
            }}
          >
            Nuestra plataforma de Inteligencia Artificial está diseñada específicamente para clínicas y centros médicos. 
            Automatizamos procesos administrativos, optimizamos la gestión de pacientes y proporcionamos análisis 
            predictivos para mejorar la toma de decisiones. Con más de 100 clínicas utilizando nuestra tecnología, 
            estamos transformando el sector salud.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
            <Button 
              variant="contained" 
              endIcon={<ArrowForwardIcon />}
              sx={{ 
                bgcolor: '#1976d2',
                color: '#fff',
                px: 4,
                py: 1.5,
                borderRadius: 2,
                '&:hover': {
                  bgcolor: '#1565c0'
                }
              }}
            >
              Conoce Más
            </Button>
            <Button 
              variant="outlined" 
              sx={{ 
                borderColor: '#1976d2',
                color: '#1976d2',
                px: 4,
                py: 1.5,
                borderRadius: 2,
                '&:hover': {
                  borderColor: '#1565c0',
                  bgcolor: 'rgba(25,118,210,0.04)'
                }
              }}
            >
              Ver Casos de Éxito
            </Button>
          </Box>
        </Box>
      </Grid>
      <Grid item xs={12} md={6}>
        <Box sx={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
          <Box
            component="img"
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
            alt="Dashboard IA"
            sx={{ 
              width: '100%',
              maxWidth: 600,
              borderRadius: 4,
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
              transform: 'perspective(1000px) rotateY(-5deg)',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'perspective(1000px) rotateY(0deg)'
              }
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              top: -20,
              right: -20,
              width: 120,
              height: 120,
              borderRadius: '50%',
              background: 'linear-gradient(45deg, #1976d2, #64b5f6)',
              opacity: 0.1,
              zIndex: -1
            }}
          />
        </Box>
      </Grid>
    </Grid>
  </Box>
);

export default LandingAbout; 