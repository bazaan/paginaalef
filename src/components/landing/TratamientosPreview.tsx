import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Paper,
  InputBase,
  Avatar,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Container,
  Stack
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import HealingIcon from '@mui/icons-material/Healing';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import PsychologyIcon from '@mui/icons-material/Psychology';
import CloseIcon from '@mui/icons-material/Close';
import AssignmentIcon from '@mui/icons-material/Assignment';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ReportIcon from '@mui/icons-material/Report';
import VerifiedIcon from '@mui/icons-material/Verified';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import PersonIcon from '@mui/icons-material/Person';
import EventIcon from '@mui/icons-material/Event';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import BusinessIcon from '@mui/icons-material/Business';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

// Definición de tipos para evitar errores de linter
interface CapacidadIA {
  id: number;
  Capacidad: string;
  iniciales: string;
  color: string;
  tipo: string;
  Descripción: string;
  Tiempo: string;
  Precisión: string;
  disponibilidad: string;
  detalles: {
    beneficios: string[];
    limitaciones: string[];
    configuracion: string[];
    integracion: string[];
  };
}

// Componente para tarjetas de estadísticas
interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  subtitle: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color, subtitle }) => (
  <Paper
    elevation={0}
    sx={{ 
      p: 3, 
      borderRadius: 2, 
      backgroundColor: color,
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }}
  >
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 50, height: 50 }}>
        {icon}
      </Avatar>
      <TrendingUpIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
    </Box>
    
    <Box sx={{ mt: 3 }}>
      <Typography variant="h2" component="div" sx={{ color: 'white', fontWeight: 'bold', mb: 1 }}>
        {value}
      </Typography>
      <Typography variant="h6" sx={{ color: 'white', fontWeight: 'medium' }}>
        {title}
      </Typography>
      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', mt: 0.5 }}>
        <AccessTimeIcon sx={{ fontSize: 16, mr: 0.5 }} />
        {subtitle}
      </Typography>
    </Box>
  </Paper>
);

const TratamientosPreview: React.FC = () => {
  const [filtroActivo, setFiltroActivo] = useState('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [capacidadSeleccionada, setCapacidadSeleccionada] = useState<CapacidadIA | null>(null);
  const [tabValue, setTabValue] = useState(0);

  const handleCambioFiltro = (filtro: string): void => {
    setFiltroActivo(filtro);
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number): void => {
    setTabValue(newValue);
  };

  const handleOpenCapacidad = (capacidad: CapacidadIA): void => {
    setCapacidadSeleccionada(capacidad);
  };

  const handleCloseCapacidad = (): void => {
    setCapacidadSeleccionada(null);
    setTabValue(0);
  };

  // Datos de capacidades del RECEPCIONISTA IA
  const capacidades: CapacidadIA[] = [
    {
      id: 1,
      Capacidad: 'Atención Automática',
      iniciales: 'AA',
      color: '#27ae60',
      tipo: 'Comunicación',
      Descripción: 'Responde mensajes de forma automática y personalizada 24/7 en múltiples canales.',
      Tiempo: 'Instantáneo',
      Precisión: '95%',
      disponibilidad: '24/7 sin descansos',
      detalles: {
        beneficios: [
          'Respuestas inmediatas a cualquier hora',
          'Personalización según el historial del paciente',
          'Manejo de múltiples idiomas',
          'Escalabilidad ilimitada'
        ],
        limitaciones: [
          'Consultas médicas complejas requieren intervención humana',
          'Emergencias deben ser derivadas inmediatamente',
          'Información sensible requiere validación'
        ],
        configuracion: [
          'Entrenamiento con datos de la clínica',
          'Configuración de tono y personalidad',
          'Definición de respuestas automáticas',
          'Integración con sistemas existentes'
        ],
        integracion: [
          'WhatsApp Business API',
          'Instagram Direct Messages',
          'Facebook Messenger',
          'Sitio web chat'
        ]
      }
    },
    {
      id: 2,
      Capacidad: 'Agendamiento Inteligente',
      iniciales: 'AI',
      color: '#e74c3c',
      tipo: 'Gestión',
      Descripción: 'Agenda citas automáticamente según disponibilidad y preferencias del paciente.',
      Tiempo: '30 segundos',
      Precisión: '98%',
      disponibilidad: '24/7',
      detalles: {
        beneficios: [
          'Agendamiento automático sin intervención humana',
          'Optimización de horarios disponibles',
          'Confirmación inmediata de citas',
          'Reducción de errores de programación'
        ],
        limitaciones: [
          'Cambios complejos requieren confirmación',
          'Emergencias no pueden ser agendadas automáticamente',
          'Horarios especiales necesitan validación'
        ],
        configuracion: [
          'Configuración de horarios de la clínica',
          'Definición de tipos de citas',
          'Establecimiento de duraciones por servicio',
          'Configuración de políticas de cancelación'
        ],
        integracion: [
          'Sincronización con calendario principal',
          'Notificaciones automáticas de confirmación',
          'Recordatorios programados',
          'Reportes de agendamiento'
        ]
      }
    },
    {
      id: 3,
      Capacidad: 'Recordatorios Automáticos',
      iniciales: 'RA',
      color: '#3498db',
      tipo: 'Comunicación',
      Descripción: 'Envía recordatorios personalizados para reducir faltas y mejorar la asistencia.',
      Tiempo: 'Programado',
      Precisión: '99%',
      disponibilidad: '24/7',
      detalles: {
        beneficios: [
          'Reducción del 95% en faltas a citas',
          'Recordatorios personalizados por paciente',
          'Múltiples canales de comunicación',
          'Confirmación automática de asistencia'
        ],
        limitaciones: [
          'Posible spam si no se configura correctamente',
          'Pacientes pueden marcar como spam',
          'Requiere gestión de preferencias'
        ],
        configuracion: [
          'Configuración de horarios de envío',
          'Definición de mensajes personalizados',
          'Establecimiento de frecuencia de recordatorios',
          'Configuración de canales preferidos'
        ],
        integracion: [
          'Seguimiento de tasas de respuesta',
          'Análisis de efectividad por canal',
          'Ajustes automáticos de estrategia',
          'Reportes de asistencia mejorada'
        ]
      }
    }
  ];

  // Filtrar capacidades según el filtro seleccionado y término de búsqueda
  const capacidadesFiltradas = capacidades.filter(capacidad => {
    // Filtro por tipo
    const filtroTipoMatch = filtroActivo === 'todos' || 
      filtroActivo === capacidad.tipo.toLowerCase() ||
      (filtroActivo === 'comunicacion' && capacidad.tipo === 'Comunicación') ||
      (filtroActivo === 'gestion' && capacidad.tipo === 'Gestión') ||
      (filtroActivo === 'comunicacion' && capacidad.tipo === 'Comunicación') ||
      (filtroActivo === 'dental' && capacidad.tipo === 'Dental') ||
      (filtroActivo === 'imagenologia' && capacidad.tipo === 'Imagenología') ||
      (filtroActivo === 'terapia' && capacidad.tipo === 'Terapia');

    // Búsqueda por término
    const searchMatch = searchTerm === '' || 
      capacidad.Capacidad.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (capacidad.Descripción || '').toLowerCase().includes(searchTerm.toLowerCase());

    return filtroTipoMatch && searchMatch;
  });

  // Función para obtener el icono según el tipo de capacidad
  const getTipoIcon = (tipo: string) => {
    switch (tipo) {
      case 'Comunicación':
        return <SupportAgentIcon />;
      case 'Gestión':
        return <BusinessIcon />;
      case 'Dental':
        return <HealthAndSafetyIcon />;
      case 'Imagenología':
        return <WarningAmberIcon />;
      case 'Terapia':
        return <PsychologyIcon />;
      default:
        return <SupportAgentIcon />;
    }
  };

  // Renderiza la ficha detallada de la capacidad
  const renderCapacidadDetalle = () => {
    if (!capacidadSeleccionada) return null;

    return (
      <Dialog 
        open={!!capacidadSeleccionada} 
        onClose={handleCloseCapacidad}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Avatar
                sx={{
                  bgcolor: capacidadSeleccionada.color,
                  width: 40,
                  height: 40,
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  mr: 2
                }}
              >
                {capacidadSeleccionada.iniciales}
              </Avatar>
              <Typography variant="h6">
                {capacidadSeleccionada.Capacidad}
              </Typography>
            </Box>
            <IconButton onClick={handleCloseCapacidad} aria-label="cerrar">
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <Box sx={{ borderBottom: 1, borderColor: 'divider', px: 3 }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ 
              '& .MuiTab-root': { 
                textTransform: 'none',
                fontWeight: 500,
                fontSize: '0.9rem'
              }
            }}
          >
            <Tab 
              icon={<AssignmentIcon sx={{ fontSize: 18 }} />} 
              iconPosition="start" 
              label="Información general" 
            />
            <Tab 
              icon={<ThumbUpIcon sx={{ fontSize: 18 }} />} 
              iconPosition="start" 
              label="Beneficios" 
            />
            <Tab 
              icon={<ReportIcon sx={{ fontSize: 18 }} />} 
              iconPosition="start" 
              label="Limitaciones" 
            />
            <Tab 
              icon={<FormatListBulletedIcon sx={{ fontSize: 18 }} />} 
              iconPosition="start" 
              label="Preparación y cuidados" 
            />
          </Tabs>
        </Box>

        <DialogContent>
          {/* Información general */}
          {tabValue === 0 && (
            <>
              <Typography variant="body1" paragraph>
                {capacidadSeleccionada.Descripción}
              </Typography>

              <Box sx={{ my: 2 }}>
                <Chip
                  icon={getTipoIcon(capacidadSeleccionada.tipo)}
                  label={capacidadSeleccionada.tipo}
                  sx={{
                    bgcolor: capacidadSeleccionada.color,
                    color: 'white',
                    fontWeight: 'bold',
                    px: 1
                  }}
                />
              </Box>

              <List>
                <ListItem>
                  <ListItemIcon>
                    <AccessTimeIcon />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Tiempo de respuesta" 
                    secondary={capacidadSeleccionada.Tiempo} 
                  />
                </ListItem>

                <ListItem>
                  <ListItemIcon>
                    <AttachMoneyIcon />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Precisión" 
                    secondary={capacidadSeleccionada.Precisión} 
                  />
                </ListItem>

                <ListItem>
                  <ListItemIcon>
                    <RestoreIcon />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Disponibilidad" 
                    secondary={capacidadSeleccionada.disponibilidad} 
                  />
                </ListItem>
              </List>
            </>
          )}

          {/* Beneficios */}
          {tabValue === 1 && (
            <Box>
              <Typography variant="subtitle1" color="primary" gutterBottom>
                <ThumbUpIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
                Beneficios de la capacidad
              </Typography>
              <List>
                {capacidadSeleccionada.detalles.beneficios.map((beneficio, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <VerifiedIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText primary={beneficio} />
                  </ListItem>
                ))}
              </List>
            </Box>
          )}

          {/* Limitaciones */}
          {tabValue === 2 && (
            <Box>
              <Typography variant="subtitle1" color="error" gutterBottom>
                <ReportIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
                Posibles limitaciones y efectos secundarios
              </Typography>
              <List>
                {capacidadSeleccionada.detalles.limitaciones.map((limitacion, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <ReportIcon color="error" />
                    </ListItemIcon>
                    <ListItemText primary={limitacion} />
                  </ListItem>
                ))}
              </List>
              
              <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                Nota: Todo procedimiento médico conlleva riesgos. Estos son algunas de las limitaciones más comunes, pero no limitadas a ellas. 
                Consulte con su médico para una información más detallada.
              </Typography>
            </Box>
          )}

          {/* Preparación y cuidados */}
          {tabValue === 3 && (
            <Box>
              <Typography variant="subtitle1" color="primary" gutterBottom>
                Preparación antes de la capacidad
              </Typography>
              <List>
                {capacidadSeleccionada.detalles.configuracion.map((prep, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <AssignmentIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText primary={prep} />
                  </ListItem>
                ))}
              </List>

              <Divider sx={{ my: 2 }} />

              <Typography variant="subtitle1" color="primary" gutterBottom>
                Cuidados posteriores
              </Typography>
              <List>
                {capacidadSeleccionada.detalles.integracion.map((care: string, index: number) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <SupportAgentIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText primary={care} />
                  </ListItem>
                ))}
              </List>
            </Box>
          )}
        </DialogContent>
        
        <DialogActions>
          <Button 
            onClick={handleCloseCapacidad} 
            variant="outlined"
            sx={{
              borderRadius: '20px',
              textTransform: 'none'
            }}
          >
            Cerrar
          </Button>
          <Button 
            variant="contained"
            startIcon={<FavoriteIcon />}
            sx={{
              borderRadius: '20px',
              bgcolor: '#e74c3c',
              textTransform: 'none'
            }}
          >
            Solicitar Capacidad
          </Button>
        </DialogActions>
      </Dialog>
    );
  };

  useEffect(() => {
    if (!capacidadSeleccionada) return;
    const tabCount = 4;
    const interval = setInterval(() => {
      setTabValue((prev) => (prev + 1) % tabCount);
    }, 8000);
    return () => clearInterval(interval);
  }, [capacidadSeleccionada]);

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={3}>
          {/* Buscador y filtros */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: '8px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
              border: '1px solid rgba(0,0,0,0.05)',
              mb: 3
            }}
          >
            <Typography variant="h6" fontWeight="600" mb={2}>
              Filtros
            </Typography>
            
            {/* Buscador */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                bgcolor: '#f5f5f5',
                borderRadius: '8px',
                p: 1,
                mb: 3
              }}
            >
              <SearchIcon sx={{ color: '#7f8c8d', mr: 1 }} />
              <InputBase
                placeholder="Buscar capacidad..."
                fullWidth
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Box>
            
            {/* Filtros por tipo */}
            <Box>
              <Typography variant="subtitle2" fontWeight="600" mb={1}>
                Tipo de capacidad
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                <Chip
                  icon={<FormatListBulletedIcon />}
                  label="Todos"
                  onClick={() => handleCambioFiltro('todos')}
                  variant={filtroActivo === 'todos' ? "filled" : "outlined"}
                  sx={{
                    bgcolor: filtroActivo === 'todos' ? '#3498db' : 'transparent',
                    color: filtroActivo === 'todos' ? 'white' : '#3498db',
                    fontWeight: 500,
                    '& .MuiChip-icon': {
                      color: filtroActivo === 'todos' ? 'white' : '#3498db'
                    }
                  }}
                />
                
                <Chip
                  icon={<SupportAgentIcon />}
                  label="Comunicación"
                  onClick={() => handleCambioFiltro('comunicacion')}
                  variant={filtroActivo === 'comunicacion' ? "filled" : "outlined"}
                  sx={{
                    bgcolor: filtroActivo === 'comunicacion' ? '#27ae60' : 'transparent',
                    color: filtroActivo === 'comunicacion' ? 'white' : '#27ae60',
                    fontWeight: 500,
                    '& .MuiChip-icon': {
                      color: filtroActivo === 'comunicacion' ? 'white' : '#27ae60'
                    }
                  }}
                />
                
                <Chip
                  icon={<BusinessIcon />}
                  label="Gestión"
                  onClick={() => handleCambioFiltro('gestion')}
                  variant={filtroActivo === 'gestion' ? "filled" : "outlined"}
                  sx={{
                    bgcolor: filtroActivo === 'gestion' ? '#e74c3c' : 'transparent',
                    color: filtroActivo === 'gestion' ? 'white' : '#e74c3c',
                    fontWeight: 500,
                    '& .MuiChip-icon': {
                      color: filtroActivo === 'gestion' ? 'white' : '#e74c3c'
                    }
                  }}
                />
                
                <Chip
                  icon={<HealthAndSafetyIcon />}
                  label="Dental"
                  onClick={() => handleCambioFiltro('dental')}
                  variant={filtroActivo === 'dental' ? "filled" : "outlined"}
                  sx={{
                    bgcolor: filtroActivo === 'dental' ? '#9b59b6' : 'transparent',
                    color: filtroActivo === 'dental' ? 'white' : '#9b59b6',
                    fontWeight: 500,
                    '& .MuiChip-icon': {
                      color: filtroActivo === 'dental' ? 'white' : '#9b59b6'
                    }
                  }}
                />
                
                <Chip
                  icon={<WarningAmberIcon />}
                  label="Imagenología"
                  onClick={() => handleCambioFiltro('imagenologia')}
                  variant={filtroActivo === 'imagenologia' ? "filled" : "outlined"}
                  sx={{
                    bgcolor: filtroActivo === 'imagenologia' ? '#f39c12' : 'transparent',
                    color: filtroActivo === 'imagenologia' ? 'white' : '#f39c12',
                    fontWeight: 500,
                    '& .MuiChip-icon': {
                      color: filtroActivo === 'imagenologia' ? 'white' : '#f39c12'
                    }
                  }}
                />
              </Box>
            </Box>
            
            {/* Resultados del filtro */}
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
              {capacidadesFiltradas.length} capacidad{capacidadesFiltradas.length !== 1 ? 's' : ''} encontrado{capacidadesFiltradas.length !== 1 ? 's' : ''}
            </Typography>
          </Paper>

          {/* Información de ayuda */}
          <Paper
            elevation={0}
            sx={{
              borderRadius: '8px',
              p: 3,
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
              border: '1px solid rgba(0,0,0,0.05)',
              bgcolor: 'rgba(0,99,204,0.02)'
            }}
          >
            <Typography variant="subtitle1" fontWeight="600" color="#0063cc" mb={2}>
              ¿Necesitas ayuda?
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Nuestro equipo está disponible para resolver todas tus dudas sobre nuestras capacidades.
            </Typography>
            <Button 
              variant="outlined" 
              sx={{ 
                borderRadius: '8px', 
                textTransform: 'none',
                color: '#0063cc',
                borderColor: '#0063cc'
              }}
            >
              Contactar a un asesor
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} md={9}>
          {/* Lista de capacidades */}
          <Grid container spacing={3}>
            {capacidadesFiltradas.map((capacidad) => (
              <Grid item xs={12} sm={6} md={4} key={capacidad.id}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2.5,
                    borderRadius: '8px',
                    bgcolor: 'white',
                    border: `1px solid ${
                      capacidad.tipo === 'Comunicación' 
                        ? 'rgba(46,204,113,0.3)' 
                        : capacidad.tipo === 'Gestión'
                          ? 'rgba(231,76,60,0.3)'
                          : capacidad.tipo === 'Dental'
                            ? 'rgba(155,89,182,0.3)'
                            : capacidad.tipo === 'Imagenología'
                              ? 'rgba(243,156,18,0.3)'
                              : 'rgba(0,0,0,0.06)'
                    }`,
                    position: 'relative',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                      transform: 'translateY(-2px)'
                    }
                  }}
                  onClick={() => handleOpenCapacidad(capacidad)}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: capacidad.color,
                        width: 45,
                        height: 45,
                        fontSize: '1.1rem',
                        fontWeight: 'bold',
                        mr: 2
                      }}
                    >
                      {capacidad.iniciales}
                    </Avatar>
                    <Typography variant="h6" component="h3" fontWeight="600">
                      {capacidad.Capacidad}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', mb: 2, pl: 0.5 }}>
                    <Chip
                      icon={getTipoIcon(capacidad.tipo)}
                      label={capacidad.tipo}
                      size="small"
                      sx={{
                        bgcolor: capacidad.color,
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: '0.75rem'
                      }}
                    />
                  </Box>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, height: 60, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {capacidad.Descripción}
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <AccessTimeIcon sx={{ color: '#7f8c8d', fontSize: '1rem' }} />
                      <Typography variant="body2" color="text.secondary">
                        Tiempo: {capacidad.Tiempo}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <AttachMoneyIcon sx={{ color: '#7f8c8d', fontSize: '1rem' }} />
                      <Typography variant="body2" color="text.secondary">
                        Precisión: {capacidad.Precisión}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <RestoreIcon sx={{ color: '#7f8c8d', fontSize: '1rem' }} />
                      <Typography variant="body2" color="text.secondary">
                        Disponibilidad: {capacidad.disponibilidad}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<FavoriteIcon sx={{ color: '#e74c3c' }} />}
                      sx={{ 
                        textTransform: 'none', 
                        borderRadius: '8px',
                        color: '#e74c3c',
                        borderColor: '#e74c3c',
                        fontSize: '0.8rem'
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenCapacidad(capacidad);
                        setTabValue(1); // Abrir en la pestaña de beneficios
                      }}
                    >
                      Ver beneficios
                    </Button>
                  </Box>

                  <Box sx={{ position: 'absolute', top: 10, right: 10, display: 'flex', gap: 0.5 }}>
                    <IconButton 
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Acción de editar (solo placeholder en versión demo)
                      }}
                    >
                      <EditIcon fontSize="small" sx={{ color: '#7f8c8d' }} />
                    </IconButton>
                    <IconButton 
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Acción de eliminar (solo placeholder en versión demo)
                      }}
                    >
                      <DeleteIcon fontSize="small" sx={{ color: '#7f8c8d' }} />
                    </IconButton>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>

      {/* Modal de detalle de capacidad */}
      {renderCapacidadDetalle()}
    </Container>
  );
};

export default TratamientosPreview; 