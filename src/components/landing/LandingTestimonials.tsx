import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Avatar, Rating } from '@mui/material';
import QuoteIcon from '@mui/icons-material/FormatQuote';
import StarIcon from '@mui/icons-material/Star';

interface Testimonial {
  id: string;
  companyName: string;
  logo: string;
  testimonial: string;
  author?: string;
  role?: string;
  experience?: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 'clinica-arroyo',
    companyName: 'Clínica Arroyo',
    logo: '/images/Clinicaarroyo.jpg',
    testimonial: 'Nuestra empresa Clínica Arroyo está muy satisfecha con el trabajo realizado por Alef. Su equipo demuestra un alto nivel de profesionalismo, innovación y compromiso. La forma en que aplican la inteligencia artificial para optimizar procesos es realmente impresionante. Han sabido entender nuestras necesidades y ofrecer soluciones efectivas y personalizadas. Sin duda, recomiendo sus servicios a cualquier empresa que busque incorporar tecnología inteligente de manera eficiente.',
    experience: 'Más de 40 años de experiencia',
    rating: 5
  },
  {
    id: 'miguel-davila',
    companyName: 'Miguel Davila',
    logo: '/images/Migueldavila.jpg',
    testimonial: 'Gracias a Alef Company he logrado manejar de forma eficiente un alto volumen de mensajes en mis redes sociales y WhatsApp. Su sistema con agente de inteligencia artificial me permite ofrecer respuestas rápidas, precisas y personalizadas, lo que mejora la experiencia de mis pacientes y aumenta la posibilidad de convertir cada mensaje en una consulta real. Estoy muy satisfecho con los resultados y sin duda recomiendo Alef Company: su herramienta es potente, confiable y marca una gran diferencia en la atención digital diaria.',
    role: 'Mejores Cirujanos Plásticos de Lima',
    rating: 5
  }
];

const LandingTestimonials: React.FC = () => {
  return (
    <Box 
      component="section"
      id="testimonios"
      sx={{ 
        py: { xs: 8, md: 12 }, 
        bgcolor: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #f0f7ff 100%)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '100%',
          background: 'radial-gradient(circle at 20% 30%, rgba(25, 118, 210, 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(248, 184, 78, 0.05) 0%, transparent 50%)',
          zIndex: 0
        }
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Encabezado */}
        <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
          <Typography
            variant="overline"
            sx={{
              color: 'primary.main',
              fontWeight: 700,
              letterSpacing: 2,
              fontSize: { xs: '0.75rem', md: '0.875rem' },
              mb: 2,
              display: 'block'
            }}
          >
            TESTIMONIOS
          </Typography>
          <Typography
            variant="h3"
            component="h2"
            sx={{
              fontWeight: 800,
              mb: { xs: 2, md: 3 },
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
              color: '#2c3e50',
              lineHeight: 1.2
            }}
          >
            Lo que Dicen Nuestros{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Clientes
            </Box>
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: '#5a6a7e',
              maxWidth: '700px',
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.25rem' },
              fontWeight: 400,
              lineHeight: 1.6
            }}
          >
            Descubre cómo Alef Company ha transformado la atención al cliente y optimizado los procesos de empresas líderes en Perú
          </Typography>
        </Box>

        {/* Testimonios */}
        <Grid container spacing={{ xs: 4, md: 6 }}>
          {testimonials.map((testimonial, index) => (
            <Grid item xs={12} md={6} key={testimonial.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: { xs: 3, md: 4 },
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'visible',
                  bgcolor: '#ffffff',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 16px 48px rgba(25, 118, 210, 0.2)',
                    '& .quote-icon': {
                      transform: 'scale(1.1) rotate(5deg)',
                      color: '#1976d2'
                    }
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: -2,
                    left: -2,
                    right: -2,
                    bottom: -2,
                    background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 50%, #f8b84e 100%)',
                    borderRadius: { xs: 3, md: 4 },
                    opacity: 0,
                    transition: 'opacity 0.4s ease',
                    zIndex: -1
                  },
                  '&:hover::before': {
                    opacity: 0.1
                  }
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 4 }, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  {/* Icono de comillas decorativo */}
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'flex-start',
                      mb: 2
                    }}
                  >
                    <QuoteIcon
                      className="quote-icon"
                      sx={{
                        fontSize: { xs: 48, md: 56 },
                        color: 'primary.main',
                        opacity: 0.2,
                        transform: 'rotate(180deg)',
                        transition: 'all 0.4s ease',
                        position: 'absolute',
                        top: { xs: 16, md: 20 },
                        left: { xs: 16, md: 20 }
                      }}
                    />
                  </Box>

                  {/* Rating */}
                  <Box sx={{ mb: 2, mt: { xs: 2, md: 3 } }}>
                    <Rating
                      value={testimonial.rating}
                      readOnly
                      size="medium"
                      icon={<StarIcon sx={{ color: '#f8b84e' }} />}
                      emptyIcon={<StarIcon sx={{ color: '#e0e0e0' }} />}
                    />
                  </Box>

                  {/* Testimonial Text */}
                  <Typography
                    variant="body1"
                    sx={{
                      color: '#2c3e50',
                      mb: 3,
                      fontSize: { xs: '1rem', md: '1.1rem' },
                      lineHeight: 1.8,
                      fontStyle: 'italic',
                      position: 'relative',
                      zIndex: 1,
                      flexGrow: 1
                    }}
                  >
                    "{testimonial.testimonial}"
                  </Typography>

                  {/* Logo y Información del Cliente */}
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      pt: 2,
                      borderTop: '2px solid',
                      borderColor: 'divider',
                      position: 'relative',
                      zIndex: 1
                    }}
                  >
                    <Avatar
                      src={testimonial.logo}
                      alt={testimonial.companyName}
                      sx={{
                        width: { xs: 64, md: 80 },
                        height: { xs: 64, md: 80 },
                        border: '3px solid',
                        borderColor: 'primary.main',
                        boxShadow: '0 4px 12px rgba(25, 118, 210, 0.2)'
                      }}
                      variant="rounded"
                    />
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 700,
                          color: '#2c3e50',
                          mb: 0.5,
                          fontSize: { xs: '1.1rem', md: '1.25rem' }
                        }}
                      >
                        {testimonial.companyName}
                      </Typography>
                      {testimonial.experience && (
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'primary.main',
                            fontWeight: 600,
                            fontSize: { xs: '0.85rem', md: '0.95rem' }
                          }}
                        >
                          {testimonial.experience}
                        </Typography>
                      )}
                      {testimonial.role && (
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'primary.main',
                            fontWeight: 600,
                            fontSize: { xs: '0.85rem', md: '0.95rem' }
                          }}
                        >
                          {testimonial.role}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Badge de Confianza SEO */}
        <Box
          sx={{
            textAlign: 'center',
            mt: { xs: 5, md: 7 },
            p: { xs: 3, md: 4 },
            bgcolor: 'rgba(25, 118, 210, 0.05)',
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'rgba(25, 118, 210, 0.1)'
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: '#2c3e50',
              mb: 1,
              fontSize: { xs: '1.1rem', md: '1.25rem' }
            }}
          >
            Empresas que Confían en Alef Company
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: '#5a6a7e',
              fontSize: { xs: '0.9rem', md: '1rem' },
              maxWidth: '600px',
              mx: 'auto'
            }}
          >
            Más de 6 clínicas y empresas en Perú ya utilizan nuestras soluciones de inteligencia artificial para optimizar procesos, mejorar la atención al cliente y aumentar sus conversiones.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default LandingTestimonials;

