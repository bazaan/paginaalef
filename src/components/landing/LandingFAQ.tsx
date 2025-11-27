import React from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Accordion, 
  AccordionSummary, 
  AccordionDetails 
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

// Preguntas frecuentes
const faqs = [
  {
    question: "¿Qué son los RECEPCIONISTAS IA y cómo pueden ayudar a mi clínica?",
    answer: "Nuestros RECEPCIONISTAS IA son asistentes virtuales inteligentes que automatizan completamente las tareas de una recepcionista. Responden mensajes de forma automática y personalizada, agendan citas inteligentemente y envían recordatorios que reducen las faltas en un 95%. Funcionan 24/7 sin descansos ni vacaciones."
  },
  {
    question: "¿Cómo se integra el RECEPCIONISTA IA con mi sistema actual?",
    answer: "Nuestros RECEPCIONISTAS IA se integran fácilmente con WhatsApp, Instagram, Facebook Messenger y otros canales de comunicación. También se conectan con tu sistema de agendamiento existente. El proceso de configuración toma solo 24-48 horas y nuestro equipo técnico te acompaña durante toda la implementación."
  },
  {
    question: "¿Qué medidas de seguridad ofrecen para proteger la información de los pacientes?",
    answer: "Implementamos múltiples capas de seguridad, incluyendo cifrado de datos, autenticación de dos factores, y cumplimiento con regulaciones médicas. Los datos se almacenan en servidores seguros y realizamos auditorías de seguridad regulares para garantizar la protección completa de la información sensible."
  },
  {
    question: "¿Cuánto tiempo toma implementar el RECEPCIONISTA IA en mi clínica?",
    answer: "La implementación es muy rápida. En solo 24-48 horas tu RECEPCIONISTA IA estará funcionando completamente. Esto incluye la configuración personalizada, entrenamiento con la información de tu clínica y conexión con tus canales de comunicación existentes."
  },
  {
    question: "¿Ofrecen soporte técnico y personalización del RECEPCIONISTA?",
    answer: "Sí, proporcionamos soporte técnico 24/7 y personalización completa del RECEPCIONISTA IA según las necesidades específicas de tu clínica. El RECEPCIONISTA IA aprende sobre tus servicios, horarios, políticas y puede responder preguntas específicas sobre tratamientos y procedimientos."
  },
  {
    question: "¿Puedo probar el RECEPCIONISTA IA antes de contratarlo?",
    answer: "¡Absolutamente! Ofrecemos una prueba gratuita de 7 días con todas las funcionalidades para que puedas experimentar cómo el RECEPCIONISTA IA puede transformar la atención al cliente en tu clínica. También ofrecemos demostraciones personalizadas."
  }
];

const LandingFAQ = () => {
  return (
    <Box id="faq" sx={{ py: { xs: 6, md: 10 }, bgcolor: '#f5f7fa' }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
        <Typography 
          variant="h3" 
          textAlign="center" 
          sx={{ 
            fontWeight: 700, 
            mb: { xs: 4, md: 6 },
            color: '#0066CC',
            fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' }
          }}
        >
          Preguntas Frecuentes
        </Typography>
        
        <Box sx={{ maxWidth: 900, mx: 'auto' }}>
          {faqs.map((faq, index) => (
            <Accordion 
              key={index} 
              sx={{ 
                mb: { xs: 1.5, md: 2 }, 
                borderRadius: { xs: '6px', md: '8px' }, 
                boxShadow: 'rgba(0, 0, 0, 0.05) 0px 6px 24px 0px',
                overflow: 'hidden',
                '&:before': {
                  display: 'none',
                },
                '&.Mui-expanded': {
                  boxShadow: 'rgba(0, 102, 204, 0.1) 0px 8px 30px 0px',
                }
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: '#0066CC', fontSize: { xs: 20, md: 24 } }} />}
                sx={{ 
                  padding: { xs: '12px 16px', md: '16px 24px' },
                  '&.Mui-expanded': {
                    backgroundColor: 'rgba(0, 102, 204, 0.03)',
                  }
                }}
              >
                <Typography 
                  variant="h6" 
                  sx={{ 
                    fontWeight: 600,
                    fontSize: { xs: '1rem', md: '1.1rem' },
                    lineHeight: 1.4
                  }}
                >
                  {faq.question}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ 
                padding: { xs: '0px 16px 16px', md: '0px 24px 24px' } 
              }}>
                <Typography 
                  variant="body1" 
                  sx={{ 
                    color: 'text.secondary', 
                    lineHeight: 1.7,
                    fontSize: { xs: '0.95rem', md: '1rem' }
                  }}
                >
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default LandingFAQ; 