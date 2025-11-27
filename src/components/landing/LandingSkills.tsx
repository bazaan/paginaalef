import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Grid, LinearProgress, Paper, Container, keyframes } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SpeedIcon from '@mui/icons-material/Speed';
import PeopleIcon from '@mui/icons-material/People';
import ScheduleIcon from '@mui/icons-material/Schedule';

// Definir las animaciones
const pageFlipAnimation = keyframes`
  0% {
    transform: rotateY(0deg);
    opacity: 1;
  }
  50% {
    transform: rotateY(-90deg);
    opacity: 0.5;
  }
  100% {
    transform: rotateY(0deg);
    opacity: 1;
  }
`;

const slideInAnimation = keyframes`
  0% {
    transform: translateX(100%) rotateY(-15deg);
    opacity: 0;
  }
  100% {
    transform: translateX(0) rotateY(0deg);
    opacity: 1;
  }
`;

const slideOutAnimation = keyframes`
  0% {
    transform: translateX(0) rotateY(0deg);
    opacity: 1;
  }
  100% {
    transform: translateX(-100%) rotateY(15deg);
    opacity: 0;
  }
`;

const pulseAnimation = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.5; }
  100% { opacity: 1; }
`;

const improvements = [
  {
    icon: <SpeedIcon sx={{ fontSize: 32, color: '#1976d2' }} />,
    title: 'Eficiencia Operativa',
    description: 'Mejora en la velocidad de respuesta y gestión de consultas',
    initialValue: 20,
    finalValue: 85,
    timeline: 'Mes 1 → Mes 12',
    details: [
      'Respuestas instantáneas vs 2-3 minutos promedio',
      'Reducción del 60% en tiempo de agendamiento',
      'Gestión simultánea de múltiples conversaciones'
    ]
  },
  {
    icon: <PeopleIcon sx={{ fontSize: 32, color: '#1976d2' }} />,
    title: 'Satisfacción del Paciente',
    description: 'Incremento en la calidad de atención y experiencia del usuario',
    initialValue: 15,
    finalValue: 92,
    timeline: 'Mes 1 → Mes 12',
    details: [
      'Disponibilidad 24/7 vs horarios limitados',
      'Respuestas personalizadas y consistentes',
      'Reducción del 95% en tiempo de espera'
    ]
  },
  {
    icon: <ScheduleIcon sx={{ fontSize: 32, color: '#1976d2' }} />,
    title: 'Reducción de Faltas',
    description: 'Mejora en la asistencia a citas mediante recordatorios inteligentes',
    initialValue: 25,
    finalValue: 95,
    timeline: 'Mes 1 → Mes 6',
    details: [
      'Recordatorios automáticos y personalizados',
      'Confirmaciones de asistencia en tiempo real',
      'Reagendamiento automático de citas canceladas'
    ]
  },
  {
    icon: <TrendingUpIcon sx={{ fontSize: 32, color: '#1976d2' }} />,
    title: 'Conversión de Leads',
    description: 'Aumento en la tasa de conversión de consultas a citas',
    initialValue: 30,
    finalValue: 78,
    timeline: 'Mes 1 → Mes 12',
    details: [
      'Captura de leads 24/7 sin descansos',
      'Seguimiento automático de prospectos',
      'Respuestas persuasivas y profesionales'
    ]
  }
];

const LandingSkills: React.FC = () => {
  const [activeCard, setActiveCard] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const autoPlayInterval = useRef<NodeJS.Timeout | null>(null);

  // Auto-play cada 5 segundos
  useEffect(() => {
    autoPlayInterval.current = setInterval(() => {
      if (!isTransitioning) {
        setIsTransitioning(true);
        setTimeout(() => {
          setActiveCard((prev) => (prev + 1) % improvements.length);
          setIsTransitioning(false);
        }, 300);
      }
    }, 5000);

    return () => {
      if (autoPlayInterval.current) {
        clearInterval(autoPlayInterval.current);
      }
    };
  }, [isTransitioning]);

  // Pausar auto-play cuando el usuario interactúa
  const handleCardClick = (index: number) => {
    if (autoPlayInterval.current) {
      clearInterval(autoPlayInterval.current);
    }
    
    if (index !== activeCard) {
      setIsTransitioning(true);
      setTimeout(() => {
        setActiveCard(index);
        setIsTransitioning(false);
      }, 300);
    }
  };

  return (
    <Box 
      ref={sectionRef}
      id="skills-section" 
      sx={{ 
        py: { xs: 6, md: 10 }, 
        bgcolor: '#f8fafc', 
        minHeight: { xs: '80vh', md: '100vh' }, 
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Elementos decorativos de fondo */}
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: { xs: 120, md: 200 },
          height: { xs: 120, md: 200 },
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.1) 0%, rgba(25, 118, 210, 0.05) 100%)',
          animation: 'float 6s ease-in-out infinite',
          zIndex: 0
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '20%',
          right: '10%',
          width: { xs: 100, md: 150 },
          height: { xs: 100, md: 150 },
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.08) 0%, rgba(25, 118, 210, 0.03) 100%)',
          animation: 'float 8s ease-in-out infinite reverse',
          zIndex: 0
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, px: { xs: 2, md: 3 } }}>
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center" justifyContent="center">
          {/* Columna izquierda - Texto fijo */}
          <Grid item xs={12} md={5}>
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
              RESULTADOS MEDIBLES PARA TU CLINICA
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
              Transforma tu Clínica con Métricas Reales
            </Typography>
            
            <Typography 
              variant="body1" 
              sx={{ 
                color: 'text.secondary',
                mb: { xs: 3, md: 4 },
                fontSize: { xs: '1rem', md: '1.1rem' },
                lineHeight: 1.7
              }}
            >
              Nuestros RECEPCIONISTAS IA generan mejoras medibles y cuantificables 
              en todos los aspectos de tu clínica. Desde la eficiencia operativa 
              hasta la satisfacción del paciente, cada métrica se optimiza de manera 
              significativa.
            </Typography>

            {/* Indicadores de navegación */}
            <Box sx={{ 
              display: 'flex', 
              gap: { xs: 1, md: 1.5 }, 
              justifyContent: { xs: 'center', md: 'flex-start' },
              mt: { xs: 2, md: 3 }
            }}>
              {improvements.map((_, index) => (
                <Box
                  key={index}
                  onClick={() => handleCardClick(index)}
                  sx={{
                    width: index === activeCard ? { xs: 24, md: 32 } : { xs: 8, md: 12 },
                    height: { xs: 8, md: 12 },
                    borderRadius: '6px',
                    bgcolor: index === activeCard ? 'primary.main' : 'rgba(25, 118, 210, 0.3)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      bgcolor: index === activeCard ? 'primary.main' : 'rgba(25, 118, 210, 0.5)'
                    }
                  }}
                />
              ))}
            </Box>
          </Grid>

          {/* Columna derecha - Tarjetas dinámicas */}
          <Grid item xs={12} md={7}>
            <Box sx={{ 
              position: 'relative',
              minHeight: { xs: 400, md: 500 },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {improvements.map((improvement, index) => (
                <Paper
                  key={index}
                  elevation={8}
                  sx={{
                    position: 'absolute',
                    width: '100%',
                    maxWidth: { xs: 320, sm: 400, md: 500 },
                    p: { xs: 2.5, md: 4 },
                    borderRadius: 3,
                    bgcolor: 'white',
                    transform: index === activeCard ? 'translateX(0) rotateY(0deg)' : 'translateX(100%) rotateY(-15deg)',
                    opacity: index === activeCard ? 1 : 0,
                    transition: isTransitioning ? 'all 0.3s ease-in-out' : 'all 0.5s ease-in-out',
                    animation: index === activeCard ? `${slideInAnimation} 0.5s ease-out` : 'none',
                    zIndex: index === activeCard ? 10 : 1,
                    boxShadow: index === activeCard ? '0 20px 40px rgba(0,0,0,0.15)' : '0 4px 12px rgba(0,0,0,0.1)',
                    border: '1px solid rgba(25, 118, 210, 0.1)'
                  }}
                >
                  {/* Header de la tarjeta */}
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    mb: { xs: 2, md: 3 },
                    gap: { xs: 1.5, md: 2 }
                  }}>
                    <Box sx={{ 
                      p: { xs: 1, md: 1.5 }, 
                      borderRadius: 2, 
                      bgcolor: 'rgba(25, 118, 210, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {React.cloneElement(improvement.icon, { 
                        sx: { fontSize: { xs: 24, md: 32 }, color: '#1976d2' } 
                      })}
                    </Box>
                    <Box>
                      <Typography 
                        variant="h5" 
                        sx={{ 
                          fontWeight: 700, 
                          color: '#1976d2',
                          fontSize: { xs: '1.2rem', md: '1.5rem' }
                        }}
                      >
                        {improvement.title}
                      </Typography>
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          color: 'text.secondary',
                          fontSize: { xs: '0.85rem', md: '1rem' }
                        }}
                      >
                        {improvement.description}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Barra de progreso */}
                  <Box sx={{ mb: { xs: 2, md: 3 } }}>
                    <Box sx={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      mb: 1
                    }}>
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          fontWeight: 700, 
                          color: '#1976d2',
                          fontSize: { xs: '1.1rem', md: '1.25rem' }
                        }}
                      >
                        {improvement.finalValue}%
                      </Typography>
                      <Typography 
                        variant="caption" 
                        sx={{ 
                          color: 'text.secondary',
                          fontSize: { xs: '0.75rem', md: '0.875rem' }
                        }}
                      >
                        {improvement.timeline}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={improvement.finalValue}
                      sx={{
                        height: { xs: 8, md: 10 },
                        borderRadius: { xs: 4, md: 5 },
                        bgcolor: 'rgba(25, 118, 210, 0.1)',
                        '& .MuiLinearProgress-bar': {
                          borderRadius: { xs: 4, md: 5 },
                          background: 'linear-gradient(90deg, #1976d2 0%, #42a5f5 100%)'
                        }
                      }}
                    />
                  </Box>

                  {/* Lista de detalles */}
                  <Box>
                    <Typography 
                      variant="subtitle2" 
                      sx={{ 
                        fontWeight: 600, 
                        mb: { xs: 1.5, md: 2 },
                        color: '#1976d2',
                        fontSize: { xs: '0.9rem', md: '1rem' }
                      }}
                    >
                      Beneficios específicos:
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 0.8, md: 1 } }}>
                      {improvement.details.map((detail, detailIndex) => (
                        <Box 
                          key={detailIndex} 
                          sx={{ 
                            display: 'flex', 
                            alignItems: 'flex-start', 
                            gap: { xs: 1, md: 1.5 }
                          }}
                        >
                          <Box 
                            component="span" 
                            sx={{ 
                              color: '#43a047', 
                              fontSize: { xs: 16, md: 20 },
                              mt: { xs: 0.1, md: 0 },
                              flexShrink: 0
                            }}
                          >
                            ✓
                          </Box>
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              color: 'text.secondary',
                              fontSize: { xs: '0.85rem', md: '1rem' },
                              lineHeight: 1.5
                            }}
                          >
                            {detail}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Paper>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Animaciones CSS */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </Box>
  );
};

export default LandingSkills; 