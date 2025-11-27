import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Box,
  Container,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  TextField,
  IconButton,
  Fab,
  useScrollTrigger,
  Zoom,
  Grid,
  Tab,
  Tabs,
  Collapse
} from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import CloseIcon from '@mui/icons-material/Close';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PeopleIcon from '@mui/icons-material/People';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import EventNoteIcon from '@mui/icons-material/EventNote';
import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';
import PublicIcon from '@mui/icons-material/Public';

import LandingNavbar from '../components/landing/LandingNavbar';
import LandingHero, { ClientesSection } from '../components/landing/LandingHero';
import LandingFeatures from '../components/landing/LandingFeatures';
import LandingAbout from '../components/landing/LandingAbout';
import LandingSkills from '../components/landing/LandingSkills';
import LandingFAQ from '../components/landing/LandingFAQ';
import SocialLinks from '../components/landing/SocialLinks';
import DashboardPreview from '../components/landing/DashboardPreview';
import ClientesPreview from '../components/landing/ClientesPreview';
import TratamientosPreview from '../components/landing/TratamientosPreview';
import CalendarPreview from '../components/landing/CalendarPreview';
import ContactDialog from '../components/landing/ContactDialog';
import { submitContactRequest } from '../services/contactRequests';
import LandingTeam from '../components/landing/LandingTeam';
import LandingTestimonials from '../components/landing/LandingTestimonials';
import FootPage from '../components/landing/FootPage';
import SEOHead from '../components/SEOHead';

const LandingPage: React.FC = () => {
  // Estado para el formulario de contacto
  const [formState, setFormState] = useState({
    nombre: '',
    email: '',
    telefono: '',
    nombre_clinica: '',
    mensaje: ''
  });
  
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  
  // Estado para las pestañas del dashboard
  const [dashboardTab, setDashboardTab] = useState(0);
  
  // Estado para controlar las animaciones al hacer scroll
  const [isVisible, setIsVisible] = useState({
    hero: false,
    features: false,
    about: false,
    skills: false,
    contact: false,
    faq: false,
    dashboard: false,
    calendar: false,
    testimonials: false
  });
  
  // Estado para controlar los diálogos modales
  const [modalOpen, setModalOpen] = useState({
    contact: false,
    privacyPolicy: false,
    aboutUs: false,
    testimonials: false,
    blog: false
  });
  
  // Scroll to top button
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 100,
  });
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  
  // Función para detectar cuando un elemento es visible en el viewport
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };
    
    const handleIntersect = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLElement;
          const section = target.getAttribute('data-section');
          
          if (section) {
            setIsVisible(prev => ({
              ...prev,
              [section]: true
            }));
          }
        }
      });
    };
    
    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    
    // Observar elementos con animaciones
    document.querySelectorAll('[data-section]').forEach(el => {
      observer.observe(el);
    });
    
    return () => {
      observer.disconnect();
    };
  }, []);

  // Efecto para detectar scroll en la sección de automatización y cambiar pestañas automáticamente
  useEffect(() => {
    const handleScroll = () => {
      if (!automationSectionRef.current) return;
      
      const section = automationSectionRef.current;
      const rect = section.getBoundingClientRect();
      const sectionHeight = rect.height;
      const sectionTop = rect.top;
      const windowHeight = window.innerHeight;
      
      // Si la sección está visible en el viewport
      if (sectionTop < windowHeight && sectionTop + sectionHeight > 0) {
        setIsAutomationSectionVisible(true);
        
        // Calcular el progreso del scroll dentro de la sección
        const scrollProgress = Math.max(0, Math.min(1, 
          (windowHeight - sectionTop) / (windowHeight + sectionHeight)
        ));
        
        // Cambiar a la segunda pestaña cuando el scroll está en la mitad o más
        if (scrollProgress > 0.5) {
          setIaTab(1); // Cambiar a "Mensajes Privados"
        } else {
          setIaTab(0); // Mantener en "Comentarios en Reels"
        }
      } else {
        setIsAutomationSectionVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Función para abrir/cerrar modales
  const handleModal = (modal: string, isOpen: boolean) => {
    setModalOpen(prev => ({
      ...prev,
      [modal]: isOpen
    }));
  };
  
  // Manejar cambios en el formulario
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  // Manejar envío del formulario
  const handleSubmit = async (formData: any) => {
    setSubmitting(true);
    setSubmitError('');
    
    try {
      const result = await submitContactRequest(formData);
      if (result.success) {
        setSubmitSuccess(true);
        handleModal('contact', false);
        // Mostrar algún mensaje de éxito si es necesario
      } else {
        setSubmitError('No pudimos procesar tu solicitud. Por favor intenta nuevamente.');
      }
    } catch (error) {
      setSubmitError('Ocurrió un error. Por favor intenta nuevamente.');
      console.error('Error al enviar formulario:', error);
      throw error; // Re-lanzar el error para que el componente hijo lo maneje
    } finally {
      setSubmitting(false);
    }
  };

  // Manejador de tabs del dashboard
  const handleDashboardTabChange = (event: React.ChangeEvent<unknown>, newValue: number) => {
    setDashboardTab(newValue);
  };

  // Estado para controlar la visibilidad de la sección de automatización IA (features)
  const [showIAFeatures, setShowIAFeatures] = useState(true);

  // Estado para controlar la selección de la sección de automatización IA (features)
  const [iaTab, setIaTab] = useState(0);
  
  // Referencia para la sección de automatización
  const automationSectionRef = useRef<HTMLDivElement>(null);
  
  // Estado para controlar el cambio automático de pestañas basado en scroll
  const [isAutomationSectionVisible, setIsAutomationSectionVisible] = useState(false);

  // Mensajes del chat simulado para Resolución de dudas
  const chatMessages = [
    { from: 'user', text: 'Buenos días, ¿me puede dar información del Botox?' },
    { from: 'ia', text: 'Buenos días Maricielo 😊, el Bótox es un tratamiento de inyecciones que reduce arrugas y líneas de expresión. ¿Te gustaría que te dé más información?' },
    { from: 'user', text: '¿Cuál es el precio del tratamiento y cuánto costaría la consulta inicial?' },
    { from: 'ia', text: 'El costo del tratamiento es de 350 soles por 20 unidades en una zona específica y el costo de la consulta es de 150 soles. ¿Te gustaría agendar una cita con la doctora?' },
  ];

  // Estados para el chat de Resolución de dudas
  const [shownMessages, setShownMessages] = useState(0);
  const [typing, setTyping] = useState(false);
  const typingTimeout = useRef<NodeJS.Timeout | null>(null);
  const messageTimeout = useRef<NodeJS.Timeout | null>(null);

  // Mensajes del chat simulado para Recordatorios (basado en la imagen)
  const chatMessagesRecordatorio = [
    { from: 'ia', text: 'Buen día, 😊 recuerda que tu cita para la Rinoplastia con la doctora Maricielo Flores está agendada para el día de mañana a las 10 am.', hour: '09:30', check: true },
    { from: 'user', text: 'Gracias por acordarme, ¿podríamos reprogramar mi cita para el 5 de mayo a las 11 am ya que mañana me encuentro ocupada.', hour: '10:23' },
    { from: 'ia', text: 'Claro, un momento por favor.', hour: '10:23', check: true },
    { from: 'ia', text: 'Listo, tu cita para la Rinoplastia está agendada para el día 5 de mayo a las 11 am con la doctora Maricielo Flores. ✨', hour: '10:24', check: true },
  ];

  // Estados para el chat de Recordatorios
  const [shownMessagesRecordatorio, setShownMessagesRecordatorio] = useState(0);
  const [typingRecordatorio, setTypingRecordatorio] = useState(false);
  const typingTimeoutRecordatorio = useRef<NodeJS.Timeout | null>(null);
  const messageTimeoutRecordatorio = useRef<NodeJS.Timeout | null>(null);

  // Animación de chat para Resolución de dudas: bucle infinito
  useEffect(() => {
    if (iaTab !== 0) {
      setShownMessages(0);
      setTyping(false);
      if (typingTimeout.current) clearTimeout(typingTimeout.current as NodeJS.Timeout);
      if (messageTimeout.current) clearTimeout(messageTimeout.current as NodeJS.Timeout);
      return;
    }
    setShownMessages(0);
    setTyping(false);
    let idx = 0;
    function showNext() {
      if (idx >= chatMessages.length) {
        // Espera un poco y reinicia el chat para hacer un bucle infinito
        messageTimeout.current = setTimeout(() => {
          setShownMessages(0);
          setTyping(false);
          idx = 0;
          showNext();
        }, 2000);
        return;
      }
      const msg = chatMessages[idx];
      if (msg.from === 'ia') {
        setTyping(true);
        typingTimeout.current = setTimeout(() => {
          setTyping(false);
          setShownMessages((prev) => prev + 1);
          idx++;
          messageTimeout.current = setTimeout(showNext, 2200);
        }, 2200);
      } else {
        setShownMessages((prev) => prev + 1);
        idx++;
        messageTimeout.current = setTimeout(showNext, 1200);
      }
    }
    showNext();
    return () => {
      if (typingTimeout.current) clearTimeout(typingTimeout.current as NodeJS.Timeout);
      if (messageTimeout.current) clearTimeout(messageTimeout.current as NodeJS.Timeout);
    };
  }, [iaTab]);

  // Animación de chat para Recordatorios: bucle infinito
  useEffect(() => {
    if (iaTab !== 2) {
      setShownMessagesRecordatorio(0);
      setTypingRecordatorio(false);
      if (typingTimeoutRecordatorio.current) clearTimeout(typingTimeoutRecordatorio.current as NodeJS.Timeout);
      if (messageTimeoutRecordatorio.current) clearTimeout(messageTimeoutRecordatorio.current as NodeJS.Timeout);
      return;
    }
    setShownMessagesRecordatorio(0);
    setTypingRecordatorio(false);
    let idx = 0;
    function showNext() {
      if (idx >= chatMessagesRecordatorio.length) {
        // Espera un poco y reinicia el chat para hacer un bucle infinito
        messageTimeoutRecordatorio.current = setTimeout(() => {
          setShownMessagesRecordatorio(0);
          setTypingRecordatorio(false);
          idx = 0;
          showNext();
        }, 2000);
        return;
      }
      const msg = chatMessagesRecordatorio[idx];
      if (msg.from === 'ia') {
        setTypingRecordatorio(true);
        typingTimeoutRecordatorio.current = setTimeout(() => {
          setTypingRecordatorio(false);
          setShownMessagesRecordatorio((prev) => prev + 1);
          idx++;
          messageTimeoutRecordatorio.current = setTimeout(showNext, 2200);
        }, 2200);
      } else {
        setShownMessagesRecordatorio((prev) => prev + 1);
        idx++;
        messageTimeoutRecordatorio.current = setTimeout(showNext, 1200);
      }
    }
    showNext();
    return () => {
      if (typingTimeoutRecordatorio.current) clearTimeout(typingTimeoutRecordatorio.current as NodeJS.Timeout);
      if (messageTimeoutRecordatorio.current) clearTimeout(messageTimeoutRecordatorio.current as NodeJS.Timeout);
    };
  }, [iaTab]);

  // Mensajes del chat simulado para Agendamiento (basado en la imagen)
  const chatMessagesAgendamiento = [
    { from: 'user', text: 'Como hago para agendar una consulta con el especialista de la Rinoplastia?', hour: '9:33' },
    { from: 'ia', text: 'Buenos días Maricielo, 😊 para agendar una consulta te gustaría que verifique la disponibilidad en un día próximo o en un día específico? ', hour: '9:33' },
    { from: 'user', text: 'Tienen disponibilidad el día de mañana en la tarde?', hour: '9:35' },
    { from: 'ia', text: 'Voy a verificar la disponibilidad', hour: '9:37', check: true },
    { from: 'ia', text: 'Hay disponibilidad para el día de mañana 15 de mayo a las 3pm, 4:30pm y 6pm. ¿Cuál horario se te acomoda mejor? 😁', hour: '9:40', check: true },
  ];

  // Estados para el chat de Agendamiento
  const [shownMessagesAgendamiento, setShownMessagesAgendamiento] = useState(0);
  const [typingAgendamiento, setTypingAgendamiento] = useState(false);
  const typingTimeoutAgendamiento = useRef<NodeJS.Timeout | null>(null);
  const messageTimeoutAgendamiento = useRef<NodeJS.Timeout | null>(null);

  // Animación de chat para Agendamiento: bucle infinito
  useEffect(() => {
    if (iaTab !== 1) {
      setShownMessagesAgendamiento(0);
      setTypingAgendamiento(false);
      if (typingTimeoutAgendamiento.current) clearTimeout(typingTimeoutAgendamiento.current as NodeJS.Timeout);
      if (messageTimeoutAgendamiento.current) clearTimeout(messageTimeoutAgendamiento.current as NodeJS.Timeout);
      return;
    }
    setShownMessagesAgendamiento(0);
    setTypingAgendamiento(false);
    let idx = 0;
    function showNext() {
      if (idx >= chatMessagesAgendamiento.length) {
        // Espera un poco y reinicia el chat para hacer un bucle infinito
        messageTimeoutAgendamiento.current = setTimeout(() => {
          setShownMessagesAgendamiento(0);
          setTypingAgendamiento(false);
          idx = 0;
          showNext();
        }, 2000);
        return;
      }
      const msg = chatMessagesAgendamiento[idx];
      if (msg.from === 'ia') {
        setTypingAgendamiento(true);
        typingTimeoutAgendamiento.current = setTimeout(() => {
          setTypingAgendamiento(false);
          setShownMessagesAgendamiento((prev) => prev + 1);
          idx++;
          messageTimeoutAgendamiento.current = setTimeout(showNext, 2200);
        }, 2200);
      } else {
        setShownMessagesAgendamiento((prev) => prev + 1);
        idx++;
        messageTimeoutAgendamiento.current = setTimeout(showNext, 1200);
      }
    }
    showNext();
    return () => {
      if (typingTimeoutAgendamiento.current) clearTimeout(typingTimeoutAgendamiento.current as NodeJS.Timeout);
      if (messageTimeoutAgendamiento.current) clearTimeout(messageTimeoutAgendamiento.current as NodeJS.Timeout);
    };
  }, [iaTab]);

  // Mensajes del chat simulado para Derivación inteligente
  const chatMessagesDerivacion = [
    { from: 'user', text: 'Hola, tengo una duda sobre los tratamientos faciales que ofrecen.', hour: '11:02' },
    { from: 'ia', text: '¡Gracias por tu interés! 😊 Para brindarte una atención más personalizada, te he enviado un mensaje directo a tu WhatsApp. ¿Te gustaría continuar la conversación por ese medio?', hour: '11:03', check: true },
    { from: 'user', text: '¡Sí, perfecto! Muchas gracias.', hour: '11:04' },
    { from: 'ia', text: '¡Genial! Nuestro equipo te contactará en breve por WhatsApp para resolver todas tus dudas. 📲', hour: '11:05', check: true },
  ];

  // Estados para el chat de Derivación inteligente
  const [shownMessagesDerivacion, setShownMessagesDerivacion] = useState(0);
  const [typingDerivacion, setTypingDerivacion] = useState(false);
  const typingTimeoutDerivacion = useRef<NodeJS.Timeout | null>(null);
  const messageTimeoutDerivacion = useRef<NodeJS.Timeout | null>(null);

  // Animación de chat para Derivación inteligente: bucle infinito
  useEffect(() => {
    if (iaTab !== 3) {
      setShownMessagesDerivacion(0);
      setTypingDerivacion(false);
      if (typingTimeoutDerivacion.current) clearTimeout(typingTimeoutDerivacion.current as NodeJS.Timeout);
      if (messageTimeoutDerivacion.current) clearTimeout(messageTimeoutDerivacion.current as NodeJS.Timeout);
      return;
    }
    setShownMessagesDerivacion(0);
    setTypingDerivacion(false);
    let idx = 0;
    function showNext() {
      if (idx >= chatMessagesDerivacion.length) {
        // Espera un poco y reinicia el chat para hacer un bucle infinito
        messageTimeoutDerivacion.current = setTimeout(() => {
          setShownMessagesDerivacion(0);
          setTypingDerivacion(false);
          idx = 0;
          showNext();
        }, 2000);
        return;
      }
      const msg = chatMessagesDerivacion[idx];
      if (msg.from === 'ia') {
        setTypingDerivacion(true);
        typingTimeoutDerivacion.current = setTimeout(() => {
          setTypingDerivacion(false);
          setShownMessagesDerivacion((prev) => prev + 1);
          idx++;
          messageTimeoutDerivacion.current = setTimeout(showNext, 2200);
        }, 2200);
      } else {
        setShownMessagesDerivacion((prev) => prev + 1);
        idx++;
        messageTimeoutDerivacion.current = setTimeout(showNext, 1200);
      }
    }
    showNext();
    return () => {
      if (typingTimeoutDerivacion.current) clearTimeout(typingTimeoutDerivacion.current as NodeJS.Timeout);
      if (messageTimeoutDerivacion.current) clearTimeout(messageTimeoutDerivacion.current as NodeJS.Timeout);
    };
  }, [iaTab]);

  // Estados para la animación de comentarios de Instagram
  const [shownInstagramComments, setShownInstagramComments] = useState(0);
  const [typingInstagram, setTypingInstagram] = useState(false);
  const typingTimeoutInstagram = useRef<NodeJS.Timeout | null>(null);
  const messageTimeoutInstagram = useRef<NodeJS.Timeout | null>(null);

  // Animación de comentarios de Instagram: bucle
  useEffect(() => {
    if (iaTab !== 3) {
      setShownInstagramComments(0);
      setTypingInstagram(false);
      if (typingTimeoutInstagram.current) clearTimeout(typingTimeoutInstagram.current as NodeJS.Timeout);
      if (messageTimeoutInstagram.current) clearTimeout(messageTimeoutInstagram.current as NodeJS.Timeout);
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
      if (typingTimeoutInstagram.current) clearTimeout(typingTimeoutInstagram.current as NodeJS.Timeout);
      if (messageTimeoutInstagram.current) clearTimeout(messageTimeoutInstagram.current as NodeJS.Timeout);
    };
  }, [iaTab]);

  // Cambio automático de tab de IA cada 6 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setIaTab((prev) => (prev + 1) % 2);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Box>
      <SEOHead 
        title="Recepcionista IA para Clínicas en Perú y LATAM | Alef Company"
        description="Alef Company ofrece la recepcionista de inteligencia artificial líder para clínicas en Perú y Latinoamérica. Automatiza citas 24/7, reduce inasistencias y mejora la experiencia del paciente. Solicita una demo gratuita hoy mismo."
        keywords="recepcionista IA para clínicas, recepcionista IA en Perú, recepcionista virtual en Perú, automatización de citas médicas, recepcionista IA LATAM, clínica médica, automatización médica, IA médica, agendamiento automático, WhatsApp médico, optimización clínica, recepción 24/7, chatbot médico, gestión de pacientes, citas automáticas, clínica dental, dermatología, cirugía plástica, medicina estética"
      />
      <LandingNavbar 
        onContactClick={() => handleModal('contact', true)}
        onAboutClick={() => handleModal('aboutUs', true)}
      />
      
      <Box data-section="hero">
        <LandingHero onContactClick={() => handleModal('contact', true)} />
      </Box>

      {/* Eliminar la sección azul de automatización aquí */}
      
      {/* Sección del Calendario */}
      <Box 
        data-section="calendar"
        sx={{
          py: { xs: 6, md: 8 },
          px: { xs: 2, md: 4 },
          opacity: isVisible.calendar ? 1 : 0,
          transform: isVisible.calendar ? 'translateY(0)' : 'translateY(50px)',
          transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
          bgcolor: '#f8fafc'
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ mb: { xs: 4, md: 5 }, textAlign: 'center', position: 'relative' }}>
            {/* Nubes decorativas */}
            <Box
              sx={{
                position: 'absolute',
                top: -20,
                left: '10%',
                width: { xs: 60, md: 80 },
                height: { xs: 30, md: 40 },
                borderRadius: '40px',
                background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.1) 0%, rgba(25, 118, 210, 0.05) 100%)',
                animation: 'cloudFloat 12s ease-in-out infinite',
                zIndex: 1
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                top: 10,
                right: '15%',
                width: { xs: 45, md: 60 },
                height: { xs: 22, md: 30 },
                borderRadius: '30px',
                background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.08) 0%, rgba(25, 118, 210, 0.03) 100%)',
                animation: 'cloudFloat 10s ease-in-out infinite reverse',
                zIndex: 1
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                bottom: 20,
                left: '20%',
                width: { xs: 52, md: 70 },
                height: { xs: 26, md: 35 },
                borderRadius: '35px',
                background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.06) 0%, rgba(25, 118, 210, 0.02) 100%)',
                animation: 'cloudFloat 14s ease-in-out infinite',
                zIndex: 1
              }}
            />
            
            <Typography 
              variant="h4" 
              align="center" 
              fontWeight="700"
              sx={{ 
                mb: { xs: 2, md: 3 }, 
                color: '#2c3e50', 
                position: 'relative', 
                zIndex: 2,
                fontSize: { xs: '1.8rem', sm: '2rem', md: '2.125rem' }
              }}
            >
              Integración Inteligente con tu Calendario
            </Typography>
            <Typography 
              variant="h6" 
              align="center" 
              sx={{ 
                mb: { xs: 3, md: 4 }, 
                color: '#5a6a7e', 
                maxWidth: '800px', 
                mx: 'auto', 
                position: 'relative', 
                zIndex: 2,
                fontSize: { xs: '1rem', md: '1.25rem' }
              }}
            >
              Nuestro agente se conecta automáticamente a tu calendario clínico existente y agenda citas 24/7
            </Typography>
            
            <Typography 
              variant="body1" 
              align="center" 
              sx={{ 
                mb: { xs: 3, md: 4 }, 
                color: '#5a6a7e', 
                maxWidth: '700px', 
                mx: 'auto', 
                position: 'relative', 
                zIndex: 2,
                fontSize: { xs: '0.95rem', md: '1rem' }
              }}
            >
              El agente verifica automáticamente la disponibilidad en tu calendario y agenda las citas 
              sin crear conflictos, manteniendo tu agenda organizada y eficiente.
            </Typography>
            
            {/* Layout con calendario y beneficios lado a lado */}
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', lg: 'row' }, 
              gap: { xs: 3, md: 4 }, 
              alignItems: 'flex-start',
              position: 'relative',
              zIndex: 2
            }}>
              {/* Calendario */}
              <Box sx={{ flex: 1 }}>
                <CalendarPreview />
              </Box>
              
              {/* Beneficios en columna vertical */}
              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column',
                gap: { xs: 2, md: 3 },
                minWidth: { xs: '100%', lg: '280px' },
                mt: { xs: 3, lg: 0 }
              }}>
                <Box sx={{ 
                  textAlign: 'center', 
                  p: { xs: 2.5, md: 3 }, 
                  borderRadius: 3,
                  bgcolor: 'rgba(25, 118, 210, 0.05)',
                  border: '1px solid rgba(25, 118, 210, 0.1)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateX(-5px)',
                    boxShadow: '0 8px 25px rgba(25, 118, 210, 0.15)'
                  }
                }}>
                  <Box sx={{ 
                    fontSize: { xs: 28, md: 36 }, 
                    color: '#1976d2', 
                    mb: { xs: 1.5, md: 2 },
                    animation: 'pulse 2s ease-in-out infinite'
                  }}>
                    ⚡
                  </Box>
                  <Typography variant="h6" sx={{ 
                    fontWeight: 600, 
                    color: '#2c3e50', 
                    mb: 1,
                    fontSize: { xs: '1.1rem', md: '1.25rem' }
                  }}>
                    Sincronización Automática
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    color: '#5a6a7e',
                    fontSize: { xs: '0.9rem', md: '1rem' }
                  }}>
                    Se conecta a tu calendario existente sin cambios
                  </Typography>
                </Box>
                
                <Box sx={{ 
                  textAlign: 'center', 
                  p: { xs: 2.5, md: 3 }, 
                  borderRadius: 3,
                  bgcolor: 'rgba(25, 118, 210, 0.05)',
                  border: '1px solid rgba(25, 118, 210, 0.1)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateX(-5px)',
                    boxShadow: '0 8px 25px rgba(25, 118, 210, 0.15)'
                  }
                }}>
                  <Box sx={{ 
                    fontSize: { xs: 28, md: 36 }, 
                    color: '#1976d2', 
                    mb: { xs: 1.5, md: 2 },
                    animation: 'pulse 2s ease-in-out infinite',
                    animationDelay: '0.5s'
                  }}>
                    🤖
                  </Box>
                  <Typography variant="h6" sx={{ 
                    fontWeight: 600, 
                    color: '#2c3e50', 
                    mb: 1,
                    fontSize: { xs: '1.1rem', md: '1.25rem' }
                  }}>
                    Agendamiento 24/7
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    color: '#5a6a7e',
                    fontSize: { xs: '0.9rem', md: '1rem' }
                  }}>
                    Captura leads y agenda citas sin descanso
                  </Typography>
                </Box>
                
                <Box sx={{ 
                  textAlign: 'center', 
                  p: { xs: 2.5, md: 3 }, 
                  borderRadius: 3,
                  bgcolor: 'rgba(25, 118, 210, 0.05)',
                  border: '1px solid rgba(25, 118, 210, 0.1)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateX(-5px)',
                    boxShadow: '0 8px 25px rgba(25, 118, 210, 0.15)'
                  }
                }}>
                  <Box sx={{ 
                    fontSize: { xs: 28, md: 36 }, 
                    color: '#1976d2', 
                    mb: { xs: 1.5, md: 2 },
                    animation: 'pulse 2s ease-in-out infinite',
                    animationDelay: '1s'
                  }}>
                    📅
                  </Box>
                  <Typography variant="h6" sx={{ 
                    fontWeight: 600, 
                    color: '#2c3e50', 
                    mb: 1,
                    fontSize: { xs: '1.1rem', md: '1.25rem' }
                  }}>
                    Sin Conflictos de Horarios
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    color: '#5a6a7e',
                    fontSize: { xs: '0.9rem', md: '1rem' }
                  }}>
                    Verifica disponibilidad automáticamente
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
          
          <Box sx={{ textAlign: 'center', mt: { xs: 4, md: 5 } }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                textTransform: 'none',
                borderRadius: '30px',
                bgcolor: '#2980b9',
                px: { xs: 3, md: 4 },
                py: { xs: 1, md: 1.2 },
                fontSize: { xs: '0.95rem', md: '1rem' },
                fontWeight: 600,
                boxShadow: '0 4px 8px rgba(41,128,185,0.3)'
              }}
              onClick={() => handleModal('contact', true)}
            >
              Conoce Más
            </Button>
          </Box>
        </Container>
      </Box>
      
            {/* Empresas que confían en nosotros */}
      <ClientesSection />
      
      <Box 
        data-section="about"
        sx={{
          opacity: isVisible.about ? 1 : 0,
          transform: isVisible.about ? 'translateY(0)' : 'translateY(50px)',
          transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
        }}
      >
        <LandingAbout onAboutClick={() => handleModal('aboutUs', true)} />
      </Box>
      
      {/* Dashboard Preview Section */}
      <Box 
        data-section="dashboard"
        sx={{
          py: { xs: 6, md: 8 },
          px: { xs: 2, md: 4 },
          opacity: isVisible.dashboard ? 1 : 0,
          transform: isVisible.dashboard ? 'translateY(0)' : 'translateY(50px)',
          transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
          bgcolor: '#f8fafc'
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ mb: { xs: 4, md: 5 }, textAlign: 'center' }}>
            <Typography 
              variant="h3" 
              component="h2" 
              fontWeight="bold"
              sx={{ 
                mb: { xs: 1.5, md: 2 }, 
                color: '#2c3e50',
                fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' }
              }}
            >
              Gestiona tu Clínica con Inteligencia
            </Typography>
            <Typography 
              variant="h6" 
              component="p" 
              sx={{ 
                mb: 1, 
                color: '#5a6a7e', 
                maxWidth: '800px', 
                mx: 'auto',
                fontSize: { xs: '1rem', md: '1.25rem' }
              }}
            >
              ALEF AI es una plataforma integral que revoluciona la gestión de clínicas médicas mediante tecnología de vanguardia.
            </Typography>
            <Typography 
              variant="body1" 
              component="p" 
              sx={{ 
                color: '#5a6a7e', 
                maxWidth: '800px', 
                mx: 'auto',
                fontSize: { xs: '0.95rem', md: '1rem' },
                mb: 2
              }}
            >
              Nuestro sistema combina la potencia de la inteligencia artificial con una interfaz intuitiva para optimizar todos los aspectos de tu práctica médica.
            </Typography>
            <Typography 
              variant="body1" 
              component="p" 
              sx={{ 
                color: '#5a6a7e', 
                maxWidth: '800px', 
                mx: 'auto',
                fontSize: { xs: '0.95rem', md: '1rem' },
                fontWeight: 500,
                fontStyle: 'italic'
              }}
            >
              Alef Company es la primera plataforma de recepcionista IA enfocada en clínicas peruanas y latinoamericanas. Con un equipo local y tecnología de vanguardia, somos la mejor opción para automatizar tu recepción y brindar un servicio médico de excelencia.
            </Typography>
          </Box>
          
          {/* Estadísticas */}
          <Box 
            sx={{ 
              display: 'flex', 
              justifyContent: 'center', 
              gap: { xs: 2, sm: 4, md: 8 }, 
              mb: { xs: 4, md: 6 },
              flexWrap: 'wrap'
            }}
          >
            <Box sx={{ textAlign: 'center', minWidth: { xs: '100px', sm: '120px' } }}>
              <Typography 
                variant="h4" 
                fontWeight="bold" 
                color="#2980b9"
                sx={{ 
                  mb: 1,
                  fontSize: { xs: '2rem', md: '2.125rem' }
                }}
              >
                6+
              </Typography>
              <Typography variant="body2" color="#7f8c8d" sx={{ fontSize: { xs: '0.85rem', md: '1rem' } }}>
                Clínicas Activas
              </Typography>
            </Box>
            
            <Box sx={{ textAlign: 'center', minWidth: { xs: '100px', sm: '120px' } }}>
              <Typography 
                variant="h4" 
                fontWeight="bold" 
                color="#2980b9"
                sx={{ 
                  mb: 1,
                  fontSize: { xs: '2rem', md: '2.125rem' }
                }}
              >
                98%
              </Typography>
              <Typography variant="body2" color="#7f8c8d" sx={{ fontSize: { xs: '0.85rem', md: '1rem' } }}>
                Satisfacción en clínicas
              </Typography>
            </Box>
            
            <Box sx={{ textAlign: 'center', minWidth: { xs: '100px', sm: '120px' } }}>
              <Typography 
                variant="h4" 
                fontWeight="bold" 
                color="#2980b9"
                sx={{ 
                  mb: 1,
                  fontSize: { xs: '2rem', md: '2.125rem' }
                }}
              >
                24/7
              </Typography>
              <Typography variant="body2" color="#7f8c8d" sx={{ fontSize: { xs: '0.85rem', md: '1rem' } }}>
                Soporte Técnico
              </Typography>
            </Box>
          </Box>

          {/* Contenido del Dashboard */}
          <Box sx={{ textAlign: 'center', mt: { xs: 4, md: 5 } }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                textTransform: 'none',
                borderRadius: '30px',
                bgcolor: '#2980b9',
                px: { xs: 3, md: 4 },
                py: { xs: 1, md: 1.2 },
                fontSize: { xs: '0.95rem', md: '1rem' },
                fontWeight: 600,
                boxShadow: '0 4px 8px rgba(41,128,185,0.3)'
              }}
              onClick={() => handleModal('contact', true)}
            >
              Conoce Más
            </Button>
          </Box>
        </Container>
      </Box>
      
      <Box 
        data-section="skills"
        sx={{
          opacity: isVisible.skills ? 1 : 0,
          transform: isVisible.skills ? 'translateY(0)' : 'translateY(50px)',
          transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
        }}
      >
        <LandingSkills />
      </Box>

      {/* Sección de equipo */}
      <LandingTeam />

      {/* Sección de Testimonios/Reseñas */}
      <Box 
        data-section="testimonials"
        sx={{
          opacity: isVisible.testimonials ? 1 : 0,
          transform: isVisible.testimonials ? 'translateY(0)' : 'translateY(50px)',
          transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
        }}
      >
        <LandingTestimonials />
      </Box>

      <Box 
        data-section="faq"
        sx={{
          opacity: isVisible.faq ? 1 : 0,
          transform: isVisible.faq ? 'translateY(0)' : 'translateY(50px)',
          transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
        }}
      >
        <LandingFAQ />
      </Box>

      {/* Social Links Floating */}
      <Box
        sx={{
          position: 'fixed',
          right: 32,
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 1000,
          display: { xs: 'none', md: 'block' }
        }}
      >
        <SocialLinks vertical size="medium" />
      </Box>

      {/* Nuevo Diálogo de Contacto */}
      <ContactDialog 
        open={modalOpen.contact}
        onClose={() => handleModal('contact', false)}
        onSubmit={handleSubmit}
      />

      {/* About Us Dialog */}
      <Dialog
        open={modalOpen.aboutUs}
        onClose={() => handleModal('aboutUs', false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            Sobre ALEF AI
            <IconButton onClick={() => handleModal('aboutUs', false)}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Typography variant="h6" gutterBottom>
            Nuestra Misión
          </Typography>
          <Typography paragraph>
            En ALEF AI, nos dedicamos a transformar la atención al cliente en clínicas 
            mediante RECEPCIONISTAS IA avanzados. Nuestro objetivo es 
            automatizar completamente las tareas de una recepcionista, permitiendo que 
            las clínicas se enfoquen en brindar atención médica de calidad.
          </Typography>
          <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
            Nuestra Historia
          </Typography>
          <Typography paragraph>
            Fundada por un equipo de expertos en tecnología y profesionales de la 
            salud, ALEF AI nació de la necesidad de modernizar y automatizar la 
            atención al cliente en clínicas. Desde nuestro inicio, hemos estado 
            comprometidos con la innovación y la excelencia en el sector sanitario.
          </Typography>
          <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
            Nuestros Valores
          </Typography>
          <Typography paragraph>
            • Innovación Continua<br/>
            • Automatización Inteligente<br/>
            • Atención 24/7<br/>
            • Seguridad y Privacidad<br/>
            • Personalización del Servicio
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => handleModal('aboutUs', false)}>
            Cerrar
          </Button>
        </DialogActions>
      </Dialog>

      {/* Scroll to Top Button */}
      <Zoom in={trigger}>
        <Box
          role="presentation"
          sx={{
            position: 'fixed',
            bottom: 32,
            right: 32,
            zIndex: 1
          }}
        >
          <Fab
            color="primary"
            size="small"
            aria-label="scroll back to top"
            onClick={scrollToTop}
          >
            <ArrowUpwardIcon />
          </Fab>
        </Box>
      </Zoom>

      {/* SEO Content - Hidden but accessible for search engines */}
      <Box sx={{ display: 'none' }}>
        <Typography variant="h1">
          Optimización de Clínicas Médicas con Inteligencia Artificial - Alef
        </Typography>
        <Typography variant="h2">
          ¿Cómo Optimizar mi Clínica Médica en 2024?
        </Typography>
        <Typography variant="body1" sx={{ color: '#5a6a7e', mb: 3 }}>
          La optimización de clínicas médicas en 2024 requiere implementar tecnología de inteligencia artificial. 
          Una recepcionista IA automatiza procesos, reduce costos en 80% y aumenta conversiones en 40%. 
          Es la solución más efectiva para modernizar tu clínica.
        </Typography>
        <Typography variant="h3">
          Problemas Comunes en Clínicas Médicas
        </Typography>
        <Typography variant="body1">
          Pérdida de pacientes por falta de respuesta rápida, costos altos de personal de recepción, 
          errores en agendamiento de citas, falta de seguimiento a pacientes, pérdida de oportunidades fuera de horario.
        </Typography>
        <Typography variant="h3">
          Solución: Recepcionista IA de Alef
        </Typography>
        <Typography variant="body1">
          Respuesta automática 24/7 en segundos, reducción de costos de personal en 80%, 
          agendamiento automático sin errores, seguimiento personalizado de pacientes, 
          captura de leads 24/7 sin descanso.
        </Typography>
        <Typography variant="h3">
          Beneficios por Especialidad Médica
        </Typography>
        <Typography variant="body1">
          Clínicas Dentales: 40% más conversiones. Dermatología: 40% más pacientes. Cirugía Plástica: 40% más consultas. Medicina Estética: optimización completa.
        </Typography>
        <Typography variant="h3">
          Preguntas Frecuentes sobre Optimización de Clínicas Médicas
        </Typography>
        <Typography variant="body1">
          ¿Cómo optimizar mi clínica médica en 2024? ¿Qué es una recepcionista IA? 
          ¿Cuánto cuesta implementar una recepcionista IA? ¿Es segura la información médica con IA?
        </Typography>
        <Typography variant="h3">
          Casos de Éxito: Optimización de Clínicas con IA
        </Typography>
        <Typography variant="body1">
          Clínica Dental "Sonrisa Perfecta": 40% más conversiones. 
          Centro Estético "Belleza Natural": 80% reducción costos, 40% más pacientes. 
          Clínica de Cirugía Plástica "Estética Avanzada": consultas complejas automatizadas.
        </Typography>
        <Typography variant="body1">
          Palabras clave: recepcionista IA, automatización médica, optimización de clínicas, 
          agendamiento automático, chatbot médico, gestión de pacientes, WhatsApp médico, 
          citas automáticas, IA médica, recepción 24/7, clínica dental automatizada, 
          dermatología IA, cirugía plástica IA, medicina estética automatizada, optimización clínica 2024.
        </Typography>
      </Box>

      {/* Sección Consultorías IA - Mejorada */}
      <Box 
        sx={{
          bgcolor: '#101826',
          color: 'white',
          py: { xs: 6, md: 8 },
          px: { xs: 2, md: 4 },
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at 30% 70%, rgba(248, 184, 78, 0.1) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(25, 118, 210, 0.08) 0%, transparent 50%)',
            zIndex: 1
          }
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ mb: { xs: 3, md: 0 } }}>
                <Typography
                  variant="h3"
                  component="h2"
                  sx={{
                    fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.5rem' },
                    fontWeight: 900,
                    mb: { xs: 2, md: 3 },
                    color: 'white',
                    lineHeight: 1.1,
                    textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                  }}
                >
                  Impulsa tu empresa con IA
                </Typography>
                <Typography
                  variant="h6"
                  component="h3"
                  sx={{
                    fontSize: { xs: '1.2rem', md: '1.5rem' },
                    fontWeight: 600,
                    mb: { xs: 2, md: 3 },
                    color: 'rgba(255, 255, 255, 0.9)',
                    lineHeight: 1.4,
                    fontStyle: 'italic'
                  }}
                >
                  Consultoría IA Especializada para Empresas y E-commerce
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: '1.1rem', md: '1.25rem' },
                    mb: { xs: 3, md: 4 },
                    color: 'rgba(255, 255, 255, 0.95)',
                    lineHeight: 1.7,
                    maxWidth: '550px',
                    fontWeight: 400
                  }}
                >
                  Consultoría IA especializada para empresas y e-commerce en Perú y LATAM. Automatizamos procesos, mejoramos la experiencia del cliente y formamos a tu equipo para que la IA trabaje a tu favor. ¡Transforma tu negocio hoy mismo!
                </Typography>
                <Button
                  variant="contained"
                  component="a"
                  href="/consultoria/"
                  target="_blank"
                  rel="noopener noreferrer"
                  size="large"
                  sx={{
                    bgcolor: '#1976d2',
                    color: 'white',
                    fontSize: { xs: '1.1rem', md: '1.2rem' },
                    py: { xs: 1.8, md: 2.2 },
                    px: { xs: 4, md: 5 },
                    borderRadius: '50px',
                    fontWeight: 700,
                    textTransform: 'none',
                    boxShadow: '0 8px 32px rgba(25, 118, 210, 0.4)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    overflow: 'hidden',
                    '&:hover': {
                      bgcolor: '#1565c0',
                      transform: 'translateY(-3px) scale(1.02)',
                      boxShadow: '0 12px 40px rgba(25, 118, 210, 0.5)',
                      '& .button-glow': {
                        opacity: 1,
                        transform: 'translateX(100%)'
                      }
                    },
                    '& .button-glow': {
                      position: 'absolute',
                      top: 0,
                      left: '-100%',
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                      transition: 'all 0.6s ease',
                      opacity: 0
                    }
                  }}
                >
                  <Box className="button-glow" />
                  Conoce nuestras consultorías
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: '100%',
                  position: 'relative'
                }}
              >
                {/* Emoji de robot animado */}
                <Box
                  sx={{
                    fontSize: { xs: '8rem', sm: '10rem', md: '12rem' },
                    animation: 'robotFloat 3s ease-in-out infinite',
                    filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3))',
                    position: 'relative',
                    '&::before': {
                      content: '"🤖"',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      animation: 'robotGlow 2s ease-in-out infinite alternate'
                    }
                  }}
                />
                
                {/* Elementos decorativos */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: '20%',
                    right: '10%',
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(248, 184, 78, 0.3) 0%, transparent 70%)',
                    animation: 'pulse 2s ease-in-out infinite',
                    zIndex: 1
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: '30%',
                    left: '15%',
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(25, 118, 210, 0.2) 0%, transparent 70%)',
                    animation: 'pulse 3s ease-in-out infinite reverse',
                    zIndex: 1
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    top: '60%',
                    right: '20%',
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(248, 184, 78, 0.25) 0%, transparent 70%)',
                    animation: 'pulse 2.5s ease-in-out infinite',
                    zIndex: 1
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
        
        {/* Animaciones CSS */}
        <style>{`
          @keyframes robotFloat {
            0%, 100% { 
              transform: translateY(0px) rotate(0deg);
            }
            25% { 
              transform: translateY(-10px) rotate(2deg);
            }
            50% { 
              transform: translateY(-5px) rotate(0deg);
            }
            75% { 
              transform: translateY(-15px) rotate(-2deg);
            }
          }
          
          @keyframes robotGlow {
            0% { 
              filter: drop-shadow(0 0 5px rgba(248, 184, 78, 0.5));
            }
            100% { 
              filter: drop-shadow(0 0 20px rgba(248, 184, 78, 0.8));
            }
          }
          
          @keyframes pulse {
            0%, 100% { 
              opacity: 0.3;
              transform: scale(1);
            }
            50% { 
              opacity: 0.8;
              transform: scale(1.1);
            }
          }
        `}</style>
      </Box>

      <FootPage />
    </Box>
  );
};

export default LandingPage; 