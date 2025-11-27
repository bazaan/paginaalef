import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Button, Container, Grid, Tabs, Tab } from '@mui/material';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import ScheduleIcon from '@mui/icons-material/Schedule';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import InstagramIcon from '@mui/icons-material/Instagram';
import PublicIcon from '@mui/icons-material/Public';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';

const HERO_BG = 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)';

// Texto dinámico con subrayado atractivo
const DynamicText: React.FC<{ text: string }> = ({ text }) => {
  // Detectar textos largos que necesitan ajuste
  const isLongText = text.length > 40;
  
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: { xs: '3.5rem', sm: '4rem', md: '4.8rem' },
        width: '100%',
        position: 'relative'
      }}
    >
      <Typography
        component="span"
        sx={{
          fontSize: isLongText 
            ? { xs: '1.4rem', sm: '1.8rem', md: '2.5rem' } 
            : { xs: '1.8rem', sm: '2.5rem', md: '4rem' },
          fontWeight: 800,
          color: '#1976d2',
          textAlign: 'center',
          lineHeight: 1.2,
          whiteSpace: 'nowrap',
          position: 'relative',
          px: { xs: 2, md: 3 },
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: { xs: '-6px', md: '-8px' },
            left: '0',
            right: '0',
            height: { xs: '6px', md: '8px' },
            background: 'linear-gradient(90deg, #1976d2 0%, #42a5f5 50%, #1976d2 100%)',
            borderRadius: '4px',
            transform: 'skew(-2deg)',
            opacity: 0.8,
            boxShadow: '0 2px 8px rgba(25, 118, 210, 0.3)',
            animation: 'underlineWave 2s ease-in-out infinite'
          }
        }}
      >
        {text}
      </Typography>
    </Box>
  );
};

// Texto de conexión a WhatsApp
const WhatsAppConnection: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: { xs: 0.5, md: 1 },
          mt: { xs: 2, md: 3 },
          mb: { xs: 3, md: 4 },
          px: { xs: 2, md: 0 }
        }}
      >
        <WhatsAppIcon sx={{ color: '#1976d2', fontSize: { xs: 24, md: 28 } }} />
        <Typography
          sx={{
            fontSize: { xs: '1rem', sm: '1.1rem', md: '1.3rem' },
            fontWeight: 600,
            color: '#1976d2',
            textAlign: 'center',
            lineHeight: 1.3
          }}
        >
          Se conecta directamente a tu WhatsApp
        </Typography>
      </Box>
    </motion.div>
  );
};

// Sección de fragmentos de conversaciones
const ConversationFragments: React.FC = () => {
  const [currentFragment, setCurrentFragment] = useState(0);
  const [iaTab, setIaTab] = useState(0);
  
  // Mensajes y animación para comentarios en reels
  const instagramComments = [
    { from: 'user', text: '¡Me encanta el resultado! ¿Cuánto cuesta la rinoplastia? 😍', hour: '14:23' },
    { from: 'ia', text: '¡Hola! 😊 Me alegra que te guste el resultado. La rinoplastia tiene un costo de $2,500 USD. Te he enviado un DM con más detalles y para agendar tu consulta gratuita. ¿Te parece bien?', hour: '14:24', check: true },
    { from: 'whatsapp', text: '🔗 Conversación derivada a WhatsApp: "Hola María, soy el asistente de la clínica. Te envío información detallada sobre la rinoplastia..."', hour: '14:25', check: true }
  ];
  const [shownInstagramComments, setShownInstagramComments] = useState(0);
  const [typingInstagram, setTypingInstagram] = useState(false);
  const typingTimeoutInstagram = useRef<NodeJS.Timeout | null>(null);
  const messageTimeoutInstagram = useRef<NodeJS.Timeout | null>(null);

  // Mensajes y animación para mensajes privados
  const privateMessages = [
    { from: 'user', text: 'Hola, me interesa la rinoplastia. ¿Podrían darme información sobre el procedimiento y precios?', hour: '14:30' },
    { from: 'ia', text: '¡Hola! 😊 Me alegra tu interés. La rinoplastia cuesta $2,500 USD. Para darte información más personalizada, ¿podrías decirme tu edad y si has tenido cirugías previas?', hour: '14:31', check: true },
    { from: 'user', text: 'Tengo 28 años y no he tenido cirugías previas. ¿Podría agendar una consulta?', hour: '14:32' },
    { from: 'ia', text: '¡Perfecto! Te he agendado una consulta virtual gratuita para el jueves 15 de mayo a las 3:00 PM. Te envío los detalles por WhatsApp para confirmar. 📅', hour: '14:33', check: true },
    { from: 'whatsapp', text: '🔗 WhatsApp: "Hola Carla, confirmamos tu consulta virtual para el jueves 15/05 a las 3:00 PM. Te envío el enlace de Zoom..."', hour: '14:34', check: true }
  ];
  const [shownPrivateMessages, setShownPrivateMessages] = useState(0);
  const [typingPrivate, setTypingPrivate] = useState(false);
  const typingTimeoutPrivate = useRef<NodeJS.Timeout | null>(null);
  const messageTimeoutPrivate = useRef<NodeJS.Timeout | null>(null);
  
  const fragments = [
    {
      image: '/images/saludoydudas.jpeg',
      title: 'RESPONDE DUDAS MÉDICAS',
      subtitle: 'Como si fuera tu doctor personal',
      description: 'El agente conoce tu especialidad y responde consultas médicas con precisión profesional'
    },
    {
      image: '/images/dadisponibilidad.jpeg',
      title: 'GESTIONA DISPONIBILIDAD',
      subtitle: 'En tiempo real y automático',
      description: 'Muestra horarios disponibles y confirma citas sin intervención humana'
    },
    {
      image: '/images/pidedatos.jpeg',
      title: 'RECOPILA DATOS PACIENTES',
      subtitle: 'De forma natural y segura',
      description: 'Obtiene información médica relevante antes de la consulta'
    },
    {
      image: '/images/agendacitas.jpeg',
      title: 'AGENDA CITAS COMPLETAS',
      subtitle: 'Desde el primer mensaje',
      description: 'Proceso completo de reserva con confirmación automática'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFragment((prev) => (prev + 1) % fragments.length);
    }, 4000); // Cambia cada 4 segundos
    return () => clearInterval(interval);
  }, [fragments.length]);

  // Cambio automático de tab de IA cada 6 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setIaTab((prev) => (prev + 1) % 2);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Animación de comentarios de Instagram: bucle
  useEffect(() => {
    if (iaTab !== 0) {
      setShownInstagramComments(0);
      setTypingInstagram(false);
      if (typingTimeoutInstagram.current) clearTimeout(typingTimeoutInstagram.current);
      if (messageTimeoutInstagram.current) clearTimeout(messageTimeoutInstagram.current);
      return;
    }
    setShownInstagramComments(0);
    setTypingInstagram(false);
    let idx = 0;
    function showNext() {
      if (idx === 0) {
        setShownInstagramComments(1); // Solo comentario usuario
        idx++;
        messageTimeoutInstagram.current = setTimeout(showNext, 1400);
        return;
      }
      if (idx === 1) {
        setTypingInstagram(true);
        typingTimeoutInstagram.current = setTimeout(() => {
          setTypingInstagram(false);
          setShownInstagramComments(2); // Muestra respuesta IA
          idx++;
          messageTimeoutInstagram.current = setTimeout(showNext, 2600);
        }, 1800);
        return;
      }
      if (idx === 2) {
        setShownInstagramComments(3); // Muestra derivación WhatsApp
        idx++;
        messageTimeoutInstagram.current = setTimeout(showNext, 2000);
        return;
      }
      // Reinicia
      messageTimeoutInstagram.current = setTimeout(() => {
        setShownInstagramComments(0);
        setTypingInstagram(false);
        idx = 0;
        showNext();
      }, 2000);
    }
    showNext();
    return () => {
      if (typingTimeoutInstagram.current) clearTimeout(typingTimeoutInstagram.current);
      if (messageTimeoutInstagram.current) clearTimeout(messageTimeoutInstagram.current);
    };
  }, [iaTab]);

  // Animación de mensajes privados: bucle infinito
  useEffect(() => {
    if (iaTab !== 1) {
      setShownPrivateMessages(0);
      setTypingPrivate(false);
      if (typingTimeoutPrivate.current) clearTimeout(typingTimeoutPrivate.current);
      if (messageTimeoutPrivate.current) clearTimeout(messageTimeoutPrivate.current);
      return;
    }
    setShownPrivateMessages(0);
    setTypingPrivate(false);
    let idx = 0;
    function showNext() {
      if (idx >= privateMessages.length) {
        // Espera un poco y reinicia el chat para hacer un bucle infinito
        messageTimeoutPrivate.current = setTimeout(() => {
          setShownPrivateMessages(0);
          setTypingPrivate(false);
          idx = 0;
          showNext();
        }, 2000);
        return;
      }
      const msg = privateMessages[idx];
      if (msg.from === 'ia' || msg.from === 'whatsapp') {
        setTypingPrivate(true);
        typingTimeoutPrivate.current = setTimeout(() => {
          setTypingPrivate(false);
          setShownPrivateMessages((prev) => prev + 1);
          idx++;
          messageTimeoutPrivate.current = setTimeout(showNext, 2200);
        }, 2200);
      } else {
        setShownPrivateMessages((prev) => prev + 1);
        idx++;
        messageTimeoutPrivate.current = setTimeout(showNext, 1200);
      }
    }
    showNext();
    return () => {
      if (typingTimeoutPrivate.current) clearTimeout(typingTimeoutPrivate.current);
      if (messageTimeoutPrivate.current) clearTimeout(messageTimeoutPrivate.current);
    };
  }, [iaTab]);

  return (
    <Box
      sx={{
        width: '100%',
        background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 50%, #0d47a1 100%)',
        position: 'relative',
        overflow: 'hidden',
        borderRadius: { xs: '50px 50px 50px 50px', md: '100px 100px 100px 100px' },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.08) 0%, transparent 50%)',
          zIndex: 1,
          borderRadius: { xs: '50px 50px 50px 50px', md: '100px 100px 100px 100px' }
        }
      }}
    >
      {/* Primera parte: Fragmentos de conversaciones */}
      <Box sx={{ minHeight: { xs: '80vh', md: '100vh' }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 3, px: { xs: 2, md: 3 } }}>
          <Grid container spacing={{ xs: 2, md: 4 }} alignItems="center">
            {/* Fragmento de conversación */}
            <Grid item xs={12} md={6}>
              <motion.div
                key={currentFragment}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    maxWidth: { xs: 300, sm: 350, md: 400 },
                    mx: 'auto',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: { xs: -15, md: -20 },
                      left: { xs: -15, md: -20 },
                      right: { xs: -15, md: -20 },
                      bottom: { xs: -15, md: -20 },
                      background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
                      borderRadius: '20px',
                      zIndex: -1,
                      opacity: 0.1
                    }
                  }}
                >
                  <Box
                    component="img"
                    src={fragments[currentFragment].image}
                    alt={`Fragmento ${currentFragment + 1}`}
                    sx={{
                      width: '100%',
                      height: 'auto',
                      borderRadius: { xs: '12px', md: '15px' },
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
                      border: '3px solid #fff',
                      mixBlendMode: 'multiply',
                      filter: 'contrast(1.2) brightness(1.1) saturate(1.1)',
                      backgroundColor: 'transparent',
                      animation: 'bubbleSlide 8s ease-in-out infinite'
                    }}
                  />
                </Box>
              </motion.div>
            </Grid>

            {/* Texto persuasivo */}
            <Grid item xs={12} md={6}>
              <motion.div
                key={`text-${currentFragment}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Box sx={{ pl: { xs: 0, md: 4 }, textAlign: { xs: 'center', md: 'left' } }}>
                  <Typography
                    variant="h3"
                    sx={{
                      fontSize: { xs: '1.8rem', sm: '2rem', md: '2.5rem' },
                      fontWeight: 900,
                      color: '#ffffff',
                      mb: { xs: 1.5, md: 2 },
                      lineHeight: 1.2
                    }}
                  >
                    {fragments[currentFragment].title}
                  </Typography>
                  
                  <Typography
                    variant="h5"
                    sx={{
                      fontSize: { xs: '1.1rem', sm: '1.2rem', md: '1.5rem' },
                      fontWeight: 700,
                      color: '#e3f2fd',
                      mb: { xs: 2, md: 3 },
                      fontStyle: 'italic'
                    }}
                  >
                    {fragments[currentFragment].subtitle}
                  </Typography>
                  
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: { xs: '1rem', sm: '1.05rem', md: '1.2rem' },
                      color: '#ffffff',
                      lineHeight: 1.6,
                      mb: { xs: 3, md: 4 },
                      opacity: 0.9
                    }}
                  >
                    {fragments[currentFragment].description}
                  </Typography>

                  {/* Indicadores de fragmentos */}
                  <Box sx={{ display: 'flex', gap: { xs: 1.5, md: 2 }, justifyContent: 'center', mt: { xs: 3, md: 4 } }}>
                    {fragments.map((_, index) => (
                      <Box
                        key={index}
                        sx={{
                          width: index === currentFragment ? { xs: 30, md: 40 } : { xs: 10, md: 12 },
                          height: { xs: 10, md: 12 },
                          borderRadius: '6px',
                          bgcolor: index === currentFragment ? '#ffffff' : 'rgba(255, 255, 255, 0.3)',
                          transition: 'all 0.3s ease',
                          cursor: 'pointer'
                        }}
                        onClick={() => setCurrentFragment(index)}
                      />
                    ))}
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Segunda parte: Automatización inteligente */}
      <Box sx={{ minHeight: { xs: '80vh', md: '100vh' }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 3, px: { xs: 2, md: 3 } }}>
          <Box sx={{ mb: { xs: 3, md: 5 }, textAlign: 'center' }}>
            <Typography 
              variant="h4" 
              sx={{ 
                color: '#ffffff', 
                fontWeight: 900, 
                mb: { xs: 1.5, md: 2 }, 
                textAlign: 'center', 
                letterSpacing: 1.2, 
                fontSize: { xs: '1.4rem', sm: '1.6rem', md: '2.5rem' },
                lineHeight: 1.2
              }}
            >
              NO PIERDAS INTERACCIONES EN REDES SOCIALES
            </Typography>
            <Typography 
              sx={{ 
                color: '#e3f2fd', 
                fontWeight: 500, 
                mb: { xs: 2, md: 3 }, 
                textAlign: 'center', 
                fontSize: { xs: '0.95rem', sm: '1rem', md: '1.3rem' }, 
                maxWidth: 700, 
                mx: 'auto',
                lineHeight: 1.6
              }}
            >
              Controla las interacciones y deriva los comentarios sin responder al WhatsApp.
            </Typography>
            <Typography 
              sx={{ 
                color: '#e3f2fd', 
                fontWeight: 500, 
                mb: { xs: 3, md: 5 }, 
                textAlign: 'center', 
                fontSize: { xs: '0.9rem', sm: '0.95rem', md: '1.2rem' }, 
                maxWidth: 700, 
                mx: 'auto',
                lineHeight: 1.6
              }}
            >
              Nuestro agente conecta tus redes sociales con WhatsApp para que tu recepcionista IA capture leads y responda consultas en tiempo real, garantizando que nunca pierdas una oportunidad de negocio y aumentando tus conversiones en un 40%.
            </Typography>
          </Box>
          
          {/* Pestañas de ejemplos */}
          <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Tabs
              value={iaTab}
              onChange={(_, newValue) => setIaTab(newValue)}
              centered
              sx={{
                mb: { xs: 3, md: 4 },
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: { xs: '0.9rem', md: '1rem' },
                  minWidth: { xs: 140, md: 180 },
                  color: '#ffffff',
                  transition: 'all 0.3s ease',
                  '&.Mui-selected': {
                    color: '#ffffff',
                    fontWeight: 700
                  }
                },
                '& .MuiTabs-indicator': {
                  backgroundColor: '#ffffff',
                  height: 3,
                  transition: 'all 0.3s ease'
                }
              }}
            >
              <Tab icon={<PublicIcon sx={{ color: '#ffffff', fontSize: { xs: 20, md: 24 } }} />} iconPosition="start" label="Comentarios en Reels" />
              <Tab icon={<ChatBubbleOutlineIcon sx={{ color: '#ffffff', fontSize: { xs: 20, md: 24 } }} />} iconPosition="start" label="Mensajes Privados" />
            </Tabs>
            
            {/* Contenido de las pestañas */}
            <Box sx={{
              bgcolor: '#ffffff',
              borderRadius: { xs: 3, md: 4 },
              p: { xs: 2.5, md: 4 },
              maxWidth: 1000,
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
              display: 'flex',
              flexDirection: { xs: 'column', lg: 'row' },
              alignItems: 'center',
              gap: { xs: 3, md: 4 },
              mx: 'auto',
              border: '3px solid #fff',
              transition: 'all 0.5s ease-in-out',
              opacity: 1,
              transform: 'translateY(0)'
            }}>
              {iaTab === 0 && (
                <Box sx={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: { xs: 'column', lg: 'row' },
                  alignItems: 'center',
                  gap: { xs: 3, md: 4 }
                }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle1" sx={{ color: '#1976d2', fontWeight: 600, mb: 2, textAlign: { xs: 'center', lg: 'left' }, fontSize: { xs: '0.95rem', md: '1rem' } }}>
                      Respuesta automática a comentarios en Reels
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#1976d2', mb: 2, textAlign: { xs: 'center', lg: 'left' }, fontSize: { xs: '1.1rem', md: '1.25rem' } }}>
                      Captura leads en tiempo real
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#5a6a7e', textAlign: { xs: 'center', lg: 'left' }, fontSize: { xs: 16, md: 18 }, mb: 3, lineHeight: 1.6 }}>
                      Cuando alguien comenta en tu Reel sobre rinoplastia, nuestro agente responde inmediatamente de forma humana y profesional, capturando el interés y derivando la conversación a WhatsApp.
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: { xs: 'center', lg: 'flex-start' } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box component="span" sx={{ color: '#43a047', fontSize: { xs: 20, md: 24 } }}>✔️</Box>
                        <Typography variant="body1" sx={{ color: '#1976d2', fontWeight: 600, fontSize: { xs: 14, md: 16 } }}>Respuesta automática en segundos</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box component="span" sx={{ color: '#43a047', fontSize: { xs: 20, md: 24 } }}>✔️</Box>
                        <Typography variant="body1" sx={{ color: '#1976d2', fontWeight: 600, fontSize: { xs: 14, md: 16 } }}>Tono humano y persuasivo</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box component="span" sx={{ color: '#43a047', fontSize: { xs: 20, md: 24 } }}>✔️</Box>
                        <Typography variant="body1" sx={{ color: '#1976d2', fontWeight: 600, fontSize: { xs: 14, md: 16 } }}>Derivación inteligente a WhatsApp</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box component="span" sx={{ color: '#43a047', fontSize: { xs: 20, md: 24 } }}>✔️</Box>
                        <Typography variant="body1" sx={{ color: '#1976d2', fontWeight: 600, fontSize: { xs: 14, md: 16 } }}>Captura de leads 24/7</Typography>
                      </Box>
                    </Box>
                  </Box>
                  <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Box sx={{
                      width: { xs: '100%', sm: 400, md: 480 },
                      bgcolor: '#f9fafb',
                      borderRadius: { xs: 3, md: 4 },
                      p: { xs: 2, md: 2.5 },
                      boxShadow: 3,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 2,
                      minHeight: { xs: 300, md: 360 },
                      maxHeight: { xs: 400, md: 520 },
                      overflowY: 'auto',
                      position: 'relative',
                      justifyContent: 'center',
                      '&::-webkit-scrollbar': { display: 'none' },
                      scrollbarWidth: 'none',
                      msOverflowStyle: 'none',
                    }}>
                      {/* Comentario del usuario en Reel */}
                      {shownInstagramComments >= 1 && (
                        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: 1.2, mb: 0.5 }}>
                          <Box sx={{
                            width: 28,
                            height: 28,
                            bgcolor: '#e1bee7',
                            color: '#7b1fa2',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: 16,
                            boxShadow: 1,
                            flexShrink: 0
                          }}>
                            M
                          </Box>
                          <Box sx={{
                            bgcolor: '#ffffff',
                            color: '#222',
                            borderRadius: '18px 18px 18px 4px',
                            px: 2,
                            py: 1.2,
                            maxWidth: '90%',
                            fontSize: 15,
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                            position: 'relative',
                            wordBreak: 'break-word',
                            minHeight: 36,
                            border: '1px solid #e0e0e0'
                          }}>
                            {instagramComments[0].text}
                            <Box sx={{ fontSize: 10, color: '#aaa', mt: 0.5, textAlign: 'right' }}>
                              {instagramComments[0].hour}
                            </Box>
                          </Box>
                        </Box>
                      )}
                      
                      {/* Respuesta automática del agente */}
                      {shownInstagramComments >= 2 && (
                        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: 1.2, mb: 0.5 }}>
                          <Box sx={{
                            width: 28,
                            height: 28,
                            bgcolor: '#1976d2',
                            color: '#fff',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: 16,
                            boxShadow: 1,
                            flexShrink: 0
                          }}>
                            AI
                          </Box>
                          <Box sx={{
                            bgcolor: '#ffffff',
                            color: '#222',
                            borderRadius: '18px 18px 18px 4px',
                            px: 2,
                            py: 1.2,
                            maxWidth: '90%',
                            fontSize: 15,
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                            position: 'relative',
                            wordBreak: 'break-word',
                            minHeight: 36,
                            border: '1px solid #e0e0e0'
                          }}>
                            {instagramComments[1].text}
                            <Box sx={{ fontSize: 10, color: '#aaa', mt: 0.5, textAlign: 'right' }}>
                              {instagramComments[1].hour} ✓
                            </Box>
                          </Box>
                        </Box>
                      )}
                      
                      {/* Derivación a WhatsApp */}
                      {shownInstagramComments >= 3 && (
                        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: 1.2, mb: 0.5 }}>
                          <Box sx={{
                            width: 28,
                            height: 28,
                            bgcolor: '#25d366',
                            color: '#fff',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: 16,
                            boxShadow: 1,
                            flexShrink: 0
                          }}>
                            📱
                          </Box>
                          <Box sx={{
                            bgcolor: '#ffffff',
                            color: '#222',
                            borderRadius: '18px 18px 18px 4px',
                            px: 2,
                            py: 1.2,
                            maxWidth: '90%',
                            fontSize: 15,
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                            position: 'relative',
                            wordBreak: 'break-word',
                            minHeight: 36,
                            border: '1px solid #e0e0e0'
                          }}>
                            {instagramComments[2].text}
                            <Box sx={{ fontSize: 10, color: '#aaa', mt: 0.5, textAlign: 'right' }}>
                              {instagramComments[2].hour} ✓
                            </Box>
                          </Box>
                        </Box>
                      )}

                      {/* Indicador de escritura */}
                      {typingInstagram && (
                        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: 1.2, mb: 0.5 }}>
                          <Box sx={{
                            width: 28,
                            height: 28,
                            bgcolor: '#1976d2',
                            color: '#fff',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: 16,
                            boxShadow: 1,
                            flexShrink: 0
                          }}>
                            AI
                          </Box>
                          <Box sx={{
                            bgcolor: '#ffffff',
                            color: '#222',
                            borderRadius: '18px 18px 18px 4px',
                            px: 2,
                            py: 1.2,
                            maxWidth: '90%',
                            fontSize: 15,
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                            position: 'relative',
                            wordBreak: 'break-word',
                            minHeight: 36,
                            border: '1px solid #e0e0e0',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1
                          }}>
                            <Box sx={{ display: 'flex', gap: 0.5 }}>
                              <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#999', animation: 'typing 1.4s infinite ease-in-out' }} />
                              <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#999', animation: 'typing 1.4s infinite ease-in-out', animationDelay: '0.2s' }} />
                              <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#999', animation: 'typing 1.4s infinite ease-in-out', animationDelay: '0.4s' }} />
                            </Box>
                          </Box>
                        </Box>
                      )}
                    </Box>
                  </Box>
                </Box>
              )}
              
              {iaTab === 1 && (
                <Box sx={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: { xs: 'column', lg: 'row' },
                  alignItems: 'center',
                  gap: { xs: 3, md: 4 }
                }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle1" sx={{ color: '#1976d2', fontWeight: 600, mb: 2, textAlign: { xs: 'center', lg: 'left' }, fontSize: { xs: '0.95rem', md: '1rem' } }}>
                      Gestión completa de mensajes privados
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#1976d2', mb: 2, textAlign: { xs: 'center', lg: 'left' }, fontSize: { xs: '1.1rem', md: '1.25rem' } }}>
                      Agendamiento automático
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#5a6a7e', textAlign: { xs: 'center', lg: 'left' }, fontSize: { xs: 16, md: 18 }, mb: 3, lineHeight: 1.6 }}>
                      Nuestro agente gestiona mensajes privados de Instagram, recopila información del paciente, agenda citas y deriva la conversación a WhatsApp para seguimiento profesional.
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: { xs: 'center', lg: 'flex-start' } }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box component="span" sx={{ color: '#43a047', fontSize: { xs: 20, md: 24 } }}>✔️</Box>
                        <Typography variant="body1" sx={{ color: '#1976d2', fontWeight: 600, fontSize: { xs: 14, md: 16 } }}>Recopilación de datos del paciente</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box component="span" sx={{ color: '#43a047', fontSize: { xs: 20, md: 24 } }}>✔️</Box>
                        <Typography variant="body1" sx={{ color: '#1976d2', fontWeight: 600, fontSize: { xs: 14, md: 16 } }}>Agendamiento automático de citas</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box component="span" sx={{ color: '#43a047', fontSize: { xs: 20, md: 24 } }}>✔️</Box>
                        <Typography variant="body1" sx={{ color: '#1976d2', fontWeight: 600, fontSize: { xs: 14, md: 16 } }}>Confirmación y recordatorios</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box component="span" sx={{ color: '#43a047', fontSize: { xs: 20, md: 24 } }}>✔️</Box>
                        <Typography variant="body1" sx={{ color: '#1976d2', fontWeight: 600, fontSize: { xs: 14, md: 16 } }}>Seguimiento en WhatsApp</Typography>
                      </Box>
                    </Box>
                  </Box>
                  <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Box sx={{
                      width: { xs: '100%', sm: 400, md: 480 },
                      bgcolor: '#f9fafb',
                      borderRadius: { xs: 3, md: 4 },
                      p: { xs: 2, md: 2.5 },
                      boxShadow: 3,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 2,
                      minHeight: { xs: 300, md: 360 },
                      maxHeight: { xs: 400, md: 520 },
                      overflowY: 'auto',
                      position: 'relative',
                      justifyContent: 'center',
                      '&::-webkit-scrollbar': { display: 'none' },
                      scrollbarWidth: 'none',
                      msOverflowStyle: 'none',
                    }}>
                      {/* Renderizar mensajes privados animados */}
                      {privateMessages.slice(0, shownPrivateMessages).map((msg, index) => (
                        <Box key={index} sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: 1.2, mb: 0.5 }}>
                          <Box sx={{
                            width: 28,
                            height: 28,
                            bgcolor: msg.from === 'user' ? '#e1bee7' : msg.from === 'ia' ? '#1976d2' : '#25d366',
                            color: msg.from === 'user' ? '#7b1fa2' : '#fff',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: 16,
                            boxShadow: 1,
                            flexShrink: 0
                          }}>
                            {msg.from === 'user' ? 'C' : msg.from === 'ia' ? 'AI' : '📱'}
                          </Box>
                          <Box sx={{
                            bgcolor: '#ffffff',
                            color: '#222',
                            borderRadius: '18px 18px 18px 4px',
                            px: 2,
                            py: 1.2,
                            maxWidth: '90%',
                            fontSize: 15,
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                            position: 'relative',
                            wordBreak: 'break-word',
                            minHeight: 36,
                            border: '1px solid #e0e0e0'
                          }}>
                            {msg.text}
                            <Box sx={{ fontSize: 10, color: '#aaa', mt: 0.5, textAlign: 'right' }}>
                              {msg.hour} {msg.check ? '✓' : ''}
                            </Box>
                          </Box>
                        </Box>
                      ))}

                      {/* Indicador de escritura */}
                      {typingPrivate && (
                        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: 1.2, mb: 0.5 }}>
                          <Box sx={{
                            width: 28,
                            height: 28,
                            bgcolor: '#1976d2',
                            color: '#fff',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: 16,
                            boxShadow: 1,
                            flexShrink: 0
                          }}>
                            AI
                          </Box>
                          <Box sx={{
                            bgcolor: '#ffffff',
                            color: '#222',
                            borderRadius: '18px 18px 18px 4px',
                            px: 2,
                            py: 1.2,
                            maxWidth: '90%',
                            fontSize: 15,
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                            position: 'relative',
                            wordBreak: 'break-word',
                            minHeight: 36,
                            border: '1px solid #e0e0e0',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1
                          }}>
                            <Box sx={{ display: 'flex', gap: 0.5 }}>
                              <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#999', animation: 'typing 1.4s infinite ease-in-out' }} />
                              <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#999', animation: 'typing 1.4s infinite ease-in-out', animationDelay: '0.2s' }} />
                              <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#999', animation: 'typing 1.4s infinite ease-in-out', animationDelay: '0.4s' }} />
                            </Box>
                          </Box>
                        </Box>
                      )}
                    </Box>
                  </Box>
                </Box>
              )}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Elementos decorativos */}
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: 120,
          height: 120,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)',
          animation: 'float 6s ease-in-out infinite',
          zIndex: 2
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '15%',
          left: '8%',
          width: 100,
          height: 100,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.12) 0%, transparent 70%)',
          animation: 'float 8s ease-in-out infinite reverse',
          zIndex: 2
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '15%',
          width: 60,
          height: 60,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 70%)',
          animation: 'float 7s ease-in-out infinite',
          zIndex: 2
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: '30%',
          right: '20%',
          width: 40,
          height: 40,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
          animation: 'float 5s ease-in-out infinite reverse',
          zIndex: 2
        }}
      />
      {/* Líneas decorativas */}
      <Box
        sx={{
          position: 'absolute',
          top: '20%',
          left: '5%',
          width: '2px',
          height: '100px',
          background: 'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.3), transparent)',
          animation: 'pulse 3s ease-in-out infinite',
          zIndex: 2
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '30%',
          right: '10%',
          width: '3px',
          height: '80px',
          background: 'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.2), transparent)',
          animation: 'pulse 4s ease-in-out infinite reverse',
          zIndex: 2
        }}
      />
    </Box>
  );
};

interface LandingHeroProps {
  onContactClick?: () => void;
}

const LandingHero: React.FC<LandingHeroProps> = ({ onContactClick }) => {
  const [currentTitle, setCurrentTitle] = useState(0);
  const navigate = useNavigate();
  
  // Frases más cortas y entendibles
  const titles = [
    "La Recepcionista IA líder para Clínicas en Perú y LATAM",
    "que agenda citas 24/7",
    "que nunca duerme",
    "que convierte más consultas",
    "que reduce faltas en 95%",
    "que responde dudas al instante",
    "Automatiza tu agenda médica, reduce ausencias y atiende 24/7",
    "que nunca se enferma",
    "que multiplica tus ventas",
    "que elimina costos de personal",
    "que nunca comete errores"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitle((prev) => (prev + 1) % titles.length);
    }, 2000); // 2 segundos por frase como solicitaste
    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <>
      <Box
        id="home"
        sx={{
          position: 'relative',
          minHeight: { xs: '70vh', md: '60vh' },
          display: 'flex',
          alignItems: 'center',
          background: HERO_BG,
          overflow: 'hidden',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.08)',
          pt: { xs: 8, md: 10 } // Agregar padding superior para separar del navbar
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
            background: 'radial-gradient(circle, rgba(25, 118, 210, 0.1) 0%, transparent 70%)',
            animation: 'float 6s ease-in-out infinite'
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
            background: 'radial-gradient(circle, rgba(25, 118, 210, 0.08) 0%, transparent 70%)',
            animation: 'float 8s ease-in-out infinite reverse'
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 10, px: { xs: 2, md: 3 } }}>
          <Grid container alignItems="center" spacing={4}>
            {/* Contenido principal - ahora ocupa todo el ancho */}
            <Grid item xs={12}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                style={{ position: 'relative', zIndex: 15 }}
              >
                {/* Título principal con efecto de escritura */}
                <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 4 } }}>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: { xs: 1.5, md: 2 },
                      minHeight: { xs: '8rem', md: '10rem' }
                    }}
                  >
                    <Typography
                      component="div"
                      sx={{
                        fontSize: { xs: '2rem', sm: '2.5rem', md: '4rem' },
                        fontWeight: 900,
                        color: '#1a1a1a',
                        background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        textShadow: '0 2px 4px rgba(25, 118, 210, 0.1)',
                        fontStyle: 'italic',
                        textAlign: 'center',
                        lineHeight: 1.1,
                        mb: { xs: 1.5, md: 2 }
                      }}
                    >
                      Tu recepcionista IA
                    </Typography>
                    <Box sx={{ height: { xs: '4rem', md: '5rem' }, display: 'flex', alignItems: 'center' }}>
                      <DynamicText text={titles[currentTitle]} />
                    </Box>
                  </Box>
                </Box>

                {/* Badge - Ahora después del título */}
                <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 4 } }}>
                  <Button
                    variant="outlined"
                    startIcon={<SmartToyIcon />}
                    onClick={() => {
                      console.log('Botón clickeado!');
                      window.location.href = '/que-es-recepcionista-ia';
                    }}
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      bgcolor: '#ffffff',
                      color: '#1a1a1a',
                      border: '2px solid #e0e0e0',
                      borderRadius: '25px',
                      px: { xs: 2.5, md: 3 },
                      py: { xs: 1.2, md: 1.5 },
                      textTransform: 'none',
                      fontWeight: 600,
                      fontSize: { xs: '0.85rem', md: '0.9rem' },
                      letterSpacing: 0.5,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      position: 'relative',
                      zIndex: 1200,
                      '&:hover': {
                        bgcolor: '#ffffff',
                        borderColor: '#1976d2',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                      },
                      '& .MuiButton-startIcon': {
                        color: '#1976d2',
                        marginRight: 1
                      }
                    }}
                  >
                    ¿Qué es una Recepcionista IA?
                  </Button>
                </Box>

                {/* Conexión a WhatsApp */}
                <WhatsAppConnection />

                {/* Botón CTA */}
                <Box sx={{ 
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: { xs: 2, md: 3 },
                  mt: { xs: 1.5, md: 2 },
                  mb: { xs: 1.5, md: 2 }
                }}>
                  <Button
                    variant="contained"
                    size="large"
                    sx={{
                      bgcolor: '#1976d2',
                      color: '#ffffff',
                      fontSize: { xs: '1rem', md: '1.1rem' },
                      py: { xs: 1.5, md: 2 },
                      px: { xs: 4, md: 5 },
                      borderRadius: '50px',
                      fontWeight: 700,
                      boxShadow: '0 8px 32px rgba(25, 118, 210, 0.3)',
                      transition: 'all 0.3s',
                      position: 'relative',
                      overflow: 'hidden',
                      '&:hover': {
                        bgcolor: '#1565c0',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 12px 40px rgba(25, 118, 210, 0.4)',
                        '& .arrow-icon': {
                          transform: 'translateX(5px)',
                          opacity: 1
                        }
                      },
                      '& .arrow-icon': {
                        transition: 'all 0.3s ease',
                        opacity: 0.8
                      }
                    }}
                    onClick={onContactClick}
                    endIcon={
                      <Box 
                        className="arrow-icon"
                        sx={{ 
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: { xs: '20px', md: '24px' },
                          height: { xs: '20px', md: '24px' }
                        }}
                      >
                        <Box
                          component="svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          sx={{
                            color: 'white',
                            transition: 'transform 0.3s ease'
                          }}
                        >
                          <path
                            d="M5 12H19M19 12L12 5M19 12L12 19"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </Box>
                      </Box>
                    }
                  >
                    Agenda una demo
                  </Button>
                  
                  <Button
                    variant="outlined"
                    size="large"
                    component="a"
                    href="/consultoria/"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      border: '2px solid #1976d2',
                      color: '#1976d2',
                      fontSize: { xs: '0.9rem', md: '1rem' },
                      py: { xs: 1.2, md: 1.5 },
                      px: { xs: 3, md: 4 },
                      borderRadius: '50px',
                      fontWeight: 600,
                      textTransform: 'none',
                      transition: 'all 0.3s',
                      position: 'relative',
                      overflow: 'hidden',
                      '&:hover': {
                        bgcolor: '#1976d2',
                        color: 'white',
                        borderColor: '#1976d2',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 8px 25px rgba(25, 118, 210, 0.4)',
                        '& .button-shine': {
                          transform: 'translateX(100%)'
                        }
                      },
                      '& .button-shine': {
                        position: 'absolute',
                        top: 0,
                        left: '-100%',
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                        transition: 'transform 0.6s ease',
                        zIndex: 1
                      }
                    }}
                  >
                    <Box className="button-shine" />
                    ¿Eres otra empresa? → Consultorías
                  </Button>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>

        {/* Animación CSS para elementos flotantes y subrayado */}
        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          
          @keyframes underlineWave {
            0%, 100% { 
              transform: skew(-2deg) scaleX(1);
              opacity: 0.8;
            }
            50% { 
              transform: skew(-1deg) scaleX(1.05);
              opacity: 1;
            }
          }
          
          @keyframes pulse {
            0%, 100% { opacity: 0.3; }
            50% { opacity: 1; }
          }
          
          @keyframes bubbleSlide {
            0% { 
              transform: translateX(-20px) scale(0.95);
              opacity: 0.8;
            }
            25% { 
              transform: translateX(0px) scale(1);
              opacity: 1;
            }
            75% { 
              transform: translateX(10px) scale(1.02);
              opacity: 1;
            }
            100% { 
              transform: translateX(0px) scale(1);
              opacity: 0.8;
            }
          }
          
          @keyframes trainTrack {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          
          @keyframes typing {
            0%, 60%, 100% { 
              transform: translateY(0);
              opacity: 0.4;
            }
            30% { 
              transform: translateY(-10px);
              opacity: 1;
            }
          }
          
          @keyframes cloudFloat {
            0%, 100% { 
              transform: translateX(0px) translateY(0px);
              opacity: 0.6;
            }
            25% { 
              transform: translateX(10px) translateY(-5px);
              opacity: 0.8;
            }
            50% { 
              transform: translateX(5px) translateY(-10px);
              opacity: 1;
            }
            75% { 
              transform: translateX(-5px) translateY(-3px);
              opacity: 0.9;
            }
          }
        `}</style>
      </Box>
      
      {/* Sección de fragmentos de conversaciones */}
      <ConversationFragments />
    </>
  );
};

const clientes = [
  { src: '/images/alegrated.jpg', alt: 'Alegrated', instagram: 'https://www.instagram.com/alegrated/' },
  { src: '/images/Clinicaarroyo.jpg', alt: 'Clínica Arroyo', instagram: 'https://www.instagram.com/clinicasarroyo/' },
  { src: '/images/Cliniesthetic.jpg', alt: 'Cliniesthetic', instagram: 'https://www.instagram.com/cliniesthetic/' },
  { src: '/images/dennissearroyo.png', alt: 'Dennisse Arroyo', instagram: 'https://www.instagram.com/dradennissearroyo.derma/' },
  { src: '/images/Migueldavila.jpg', alt: 'Miguel Davila', instagram: 'https://www.instagram.com/dr.migueldavila/' },
  { src: '/images/blonda.jpg', alt: 'Blonda', instagram: 'https://www.instagram.com/blondaesteticafit/' },
  { src: '/images/capilatis.jpg', alt: 'Capilatis', instagram: 'https://www.instagram.com/capilatis_headspa/' },
  { src: '/images/reggiogas.jpg', alt: 'Reggio Gas', instagram: 'https://www.instagram.com/reggiogasimportaciones/' },
  { src: '/images/dendro.png', alt: 'Dendro', instagram: 'https://www.instagram.com/dendrosac/' }
];

const ClientesSection: React.FC = () => {
  return (
    <Box
      sx={{
        width: '100%',
        bgcolor: '#f7fbff',
        py: { xs: 4, md: 7 },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        borderTop: '1px solid #e3f2fd',
        position: 'relative'
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <Typography
          variant="h6"
          sx={{
            color: '#1976d2',
            fontWeight: 700,
            mb: { xs: 4, md: 6 },
            letterSpacing: 1.2,
            fontSize: { xs: '1rem', sm: '1.1rem', md: '1.3rem' },
            textTransform: 'uppercase',
            textAlign: 'center',
            px: { xs: 2, md: 0 }
          }}
        >
          Empresas que confiaron en nosotros
        </Typography>
      </motion.div>

      {/* Carrusel horizontal de logos */}
      <Box
        sx={{
          width: '100%',
          overflow: 'hidden',
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '50px',
            height: '100%',
            background: 'linear-gradient(to right, #f7fbff, transparent)',
            zIndex: 2,
            pointerEvents: 'none'
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            top: 0,
            right: 0,
            width: '50px',
            height: '100%',
            background: 'linear-gradient(to left, #f7fbff, transparent)',
            zIndex: 2,
            pointerEvents: 'none'
          }
        }}
      >
        <Box
          sx={{
            display: 'flex',
            gap: { xs: 3, sm: 4, md: 5 },
            animation: 'scroll 30s linear infinite',
            width: 'max-content',
            '@keyframes scroll': {
              '0%': {
                transform: 'translateX(0)'
              },
              '100%': {
                transform: 'translateX(-50%)'
              }
            },
            '&:hover': {
              animationPlayState: 'paused'
            }
          }}
        >
          {/* Duplicar el array para efecto infinito */}
          {[...clientes, ...clientes].map((cliente, idx) => (
            <Box
              key={`${cliente.alt}-${idx}`}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: { xs: '10px', md: '15px' },
                flexShrink: 0,
                transition: 'transform 0.3s',
                '&:hover': {
                  transform: 'scale(1.08)'
                }
              }}
            >
              <Box
                sx={{
                  width: { xs: 80, sm: 110, md: 120 },
                  height: { xs: 80, sm: 110, md: 120 },
                  borderRadius: '50%',
                  overflow: 'hidden',
                  boxShadow: '0 4px 18px 0 rgba(25, 118, 210, 0.10)',
                  bgcolor: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '3px solid #64b5f6',
                  transition: 'transform 0.3s',
                  position: 'relative',
                  flexDirection: 'column',
                  '&:hover': {
                    transform: 'scale(1.08)',
                    boxShadow: '0 8px 32px 0 rgba(25, 118, 210, 0.18)',
                  }
                }}
              >
                <Box
                  component="img"
                  src={cliente.src}
                  alt={cliente.alt}
                  sx={{
                    width: cliente.alt === 'Dennisse Arroyo' ? '100%' : '80%',
                    height: cliente.alt === 'Dennisse Arroyo' ? '100%' : '80%',
                    objectFit: cliente.alt === 'Dendro' ? 'contain' : 'cover',
                    borderRadius: '50%',
                  }}
                />
              </Box>
              <a 
                href={cliente.instagram} 
                target="_blank"
                rel="noopener noreferrer" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  textDecoration: 'none',
                  color: '#1976d2',
                  marginTop: '5px'
                }}
              >
                <InstagramIcon sx={{ fontSize: { xs: 20, md: 24 }, filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.1))' }} />
              </a>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default LandingHero;
export { ClientesSection };