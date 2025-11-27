import React from 'react';
import { Box, Container, Grid, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DashboardPreview from './DashboardPreview';

interface LandingAboutProps {
  onAboutClick?: () => void;
}

const LandingAbout: React.FC<LandingAboutProps> = ({ onAboutClick }) => {
  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#f8f9fa' }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
        <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box>
              <Typography 
                variant="overline" 
                sx={{ 
                  color: 'primary.main',
                  fontWeight: 600,
                  letterSpacing: 2,
                  mb: { xs: 1.5, md: 2 },
                  display: 'block',
                  fontSize: { xs: '0.75rem', md: '0.875rem' }
                }}
              >
                SOBRE NOSOTROS
              </Typography>
              
              <Typography 
                variant="h3" 
                sx={{ 
                  fontWeight: 700,
                  mb: { xs: 2, md: 3 },
                  fontSize: { xs: '1.8rem', sm: '2rem', md: '2.5rem' },
                  lineHeight: 1.2
                }}
              >
                RECEPCIONISTAS IA que Revolucionan la Atención al Cliente
              </Typography>
              
              <Typography 
                variant="body1" 
                sx={{ 
                  color: 'text.secondary',
                  mb: { xs: 3, md: 4 },
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  lineHeight: 1.8
                }}
              >
                Somos una startup que desarrolla RECEPCIONISTAS IA avanzados 
                específicamente diseñados para clínicas médicas y estéticas. Nuestros RECEPCIONISTAS IA 
                automatizan completamente las tareas de una recepcionista, desde responder 
                mensajes hasta agendar citas y enviar recordatorios personalizados.
              </Typography>

              {/* Estadísticas simplificadas */}
              <Box sx={{ 
                display: 'grid', 
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
                gap: { xs: 2, md: 3 },
                mb: { xs: 3, md: 4 }
              }}>
                <Box sx={{ textAlign: 'center', p: { xs: 1.5, md: 2 } }}>
                  <Typography 
                    variant="h4" 
                    sx={{ 
                      fontWeight: 700, 
                      mb: 1, 
                      color: 'primary.main',
                      fontSize: { xs: '2rem', md: '2.125rem' }
                    }}
                  >
                    6+
                  </Typography>
                  <Typography 
                    variant="body2" 
                    color="text.secondary" 
                    sx={{ 
                      fontWeight: 500,
                      fontSize: { xs: '0.85rem', md: '1rem' }
                    }}
                  >
                    Clínicas Activas
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'center', p: { xs: 1.5, md: 2 } }}>
                  <Typography 
                    variant="h4" 
                    sx={{ 
                      fontWeight: 700, 
                      mb: 1, 
                      color: 'primary.main',
                      fontSize: { xs: '2rem', md: '2.125rem' }
                    }}
                  >
                    95%
                  </Typography>
                  <Typography 
                    variant="body2" 
                    color="text.secondary" 
                    sx={{ 
                      fontWeight: 500,
                      fontSize: { xs: '0.85rem', md: '1rem' }
                    }}
                  >
                    Menos inasistencias con recepcionista IA
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'center', p: { xs: 1.5, md: 2 } }}>
                  <Typography 
                    variant="h4" 
                    sx={{ 
                      fontWeight: 700, 
                      mb: 1, 
                      color: 'primary.main',
                      fontSize: { xs: '2rem', md: '2.125rem' }
                    }}
                  >
                    24/7
                  </Typography>
                  <Typography 
                    variant="body2" 
                    color="text.secondary" 
                    sx={{ 
                      fontWeight: 500,
                      fontSize: { xs: '0.85rem', md: '1rem' }
                    }}
                  >
                    Atención Automática
                  </Typography>
                </Box>
              </Box>

              <Button 
                variant="contained"
                size="large"
                onClick={onAboutClick}
                endIcon={<ArrowForwardIcon />}
                sx={{
                  textTransform: 'none',
                  borderRadius: '30px',
                  px: { xs: 3, md: 4 },
                  py: { xs: 1, md: 1.2 },
                  fontSize: { xs: '0.95rem', md: '1rem' },
                  fontWeight: 600,
                  boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
                  '&:hover': {
                    boxShadow: '0 6px 16px rgba(25, 118, 210, 0.4)'
                  }
                }}
              >
                Conoce Más
              </Button>
            </Box>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: { xs: -15, md: -20 },
                  left: { xs: -15, md: -20 },
                  right: { xs: 15, md: 20 },
                  bottom: { xs: 15, md: 20 },
                  border: '2px solid',
                  borderColor: 'primary.main',
                  borderRadius: { xs: '8px', md: '12px' },
                  zIndex: 0,
                  opacity: 0.3
                }
              }}
            >
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <DashboardPreview />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default LandingAbout; 