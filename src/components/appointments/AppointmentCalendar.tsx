import React, { useState, useEffect } from 'react';
import { Box, Dialog, DialogTitle, DialogContent, Button, Paper, Typography, ButtonGroup, useTheme, Fab, Tooltip } from '@mui/material';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import AddIcon from '@mui/icons-material/Add';
import './AppointmentCalendar.css';
import { PatientForm } from '../patients/PatientForm';

export const AppointmentCalendar: React.FC = () => {
  const theme = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isPatientModalOpen, setIsPatientModalOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Forzar la carga de la imagen inmediatamente
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      console.log('Imagen precargada correctamente');
      setImageLoaded(true);
    };
    img.onerror = () => {
      console.error('Error al precargar la imagen');
      setImageError(true);
    };
    img.src = 'images/CALENDARIO.png';
    
    // Forzar re-renderizado después de un breve delay
    const timer = setTimeout(() => {
      if (!imageLoaded && !imageError) {
        console.log('Forzando re-renderizado del calendario');
        setImageLoaded(true);
      }
    }, 100);
    
    return () => clearTimeout(timer);
  }, [imageLoaded, imageError]);

  const handleAddAppointment = () => {
    setSelectedDate(new Date());
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedDate(null);
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    console.error('Error al cargar la imagen del calendario:', e);
    console.log('Intentando cargar desde:', e.currentTarget.src);
    setImageError(true);
  };

  const handleImageLoad = () => {
    console.log('Imagen del calendario cargada correctamente');
    setImageError(false);
    setImageLoaded(true);
  };

  // Leyenda de colores (mantenida para consistencia visual)
  const legend = [
    { key: 'consulta', label: 'Consulta' },
    { key: 'cirugia', label: 'Cirugía' },
    { key: 'inyeccion', label: 'Inyección' },
    { key: 'dental', label: 'Dental' },
    { key: 'imagenologia', label: 'Imagenología' },
    { key: 'terapia', label: 'Terapia' },
    { key: 'laboratorio', label: 'Laboratorio' },
    { key: 'cancelada', label: 'Cancelada' },
    { key: 'default', label: 'Otro' },
  ];

  console.log('Renderizando AppointmentCalendar, imageError:', imageError);
  
  return (
    <>
      <div className="calendar-legend">
        <span style={{ fontWeight: 600, color: '#888', marginRight: 8 }}>Tipos de citas:</span>
        {legend.map(item => (
          <span key={item.key} className="calendar-legend-item">
            <span className={`calendar-legend-dot ${item.key}`}></span>
            {item.label}
          </span>
        ))}
      </div>
      
      <Paper elevation={2} className="calendar-container" sx={{ borderRadius: 3, overflow: 'hidden', height: '800px', position: 'relative', boxShadow: 6 }}>
        {/* Custom Calendar Header - Mantenido para consistencia visual */}
        <Box sx={{ 
          p: 2, 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          borderBottom: `1px solid ${theme.palette.divider}`,
          bgcolor: '#f5f9fc',
          position: 'sticky',
          top: 0,
          zIndex: 2
        }}>
          <Box>
            <ButtonGroup variant="outlined" size="small">
              <Button startIcon={<NavigateBeforeIcon />}></Button>
              <Button 
                sx={{ 
                  bgcolor: theme.palette.success.main, 
                  color: 'white',
                  '&:hover': { bgcolor: theme.palette.success.dark }
                }}
              >
                Hoy
              </Button>
              <Button endIcon={<NavigateNextIcon />}></Button>
            </ButtonGroup>
          </Box>
          
          <Typography variant="h6" fontWeight="medium" id="calendar-title">
            Calendario de Citas
          </Typography>
          
          <ButtonGroup variant="outlined" size="small">
            <Button 
              sx={{ 
                px: 2,
                bgcolor: theme.palette.primary.main, 
                color: 'white',
                '&:hover': { bgcolor: theme.palette.primary.dark }
              }}
            >
              Mes
            </Button>
            <Button 
              sx={{ 
                px: 2
              }}
            >
              Semana
            </Button>
            <Button 
              sx={{ 
                px: 2
              }}
            >
              Día
            </Button>
          </ButtonGroup>
        </Box>

        {/* Imagen del calendario */}
        <Box sx={{ 
          height: '700px', 
          p: 0, 
          bgcolor: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Indicador de carga */}
          {!imageLoaded && !imageError && (
            <Box sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center'
            }}>
              <Typography variant="h6" color="primary">
                Cargando calendario...
              </Typography>
            </Box>
          )}
          
          <img 
            src="images/CALENDARIO.png" 
            alt="Calendario de Citas" 
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: '0 0 12px 12px',
              display: 'block',
              maxWidth: '100%',
              maxHeight: '100%',
              opacity: imageLoaded ? 1 : 0,
              transition: 'opacity 0.3s ease-in-out'
            }}
            onLoad={handleImageLoad}
            onError={handleImageError}
            loading="eager"
            decoding="sync"
          />
          
          {/* Fallback si la imagen no carga */}
          {imageError && (
            <Box sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              bgcolor: 'rgba(255, 255, 255, 0.95)',
              borderRadius: 2,
              p: 3,
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              maxWidth: '400px'
            }}>
            <Typography variant="h4" color="primary" gutterBottom>
              📅 Calendario de Citas
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Vista previa del calendario de citas médicas
            </Typography>
                          <Button 
                variant="contained" 
                onClick={handleAddAppointment}
                startIcon={<AddIcon />}
                size="large"
              >
                Agregar Nueva Cita
              </Button>
            </Box>
          )}
        </Box>

        {/* Botón flotante para agregar cita */}
        <Tooltip title="Agregar nueva cita">
          <Fab 
            color="primary" 
            aria-label="add" 
            onClick={handleAddAppointment}
            sx={{
              position: 'absolute',
              bottom: 24,
              right: 24,
              boxShadow: '0 8px 16px rgba(0,0,0,0.2)'
            }}
          >
            <AddIcon />
          </Fab>
        </Tooltip>

        {/* Modal para nueva cita */}
        <Dialog open={isModalOpen} onClose={handleCloseModal} maxWidth="sm" fullWidth>
          <DialogTitle>
            Nueva Cita
          </DialogTitle>
          <DialogContent>
            <Box sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="h6" color="primary" gutterBottom>
                Funcionalidad de Citas
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Para agregar, editar o gestionar citas, utiliza la sección de "Citas" en el menú principal.
              </Typography>
              <Button 
                variant="contained" 
                onClick={handleCloseModal}
                sx={{ mr: 2 }}
              >
                Entendido
              </Button>
              <Button 
                variant="outlined" 
                onClick={() => {
                  handleCloseModal();
                  // Aquí podrías agregar navegación a la sección de citas
                }}
              >
                Ir a Citas
              </Button>
            </Box>
          </DialogContent>
        </Dialog>

        {/* Modal para crear/editar paciente */}
        <Dialog open={isPatientModalOpen} onClose={() => setIsPatientModalOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Nuevo Paciente</DialogTitle>
          <DialogContent>
            <PatientForm patient={null} onClose={() => setIsPatientModalOpen(false)} />
          </DialogContent>
        </Dialog>
      </Paper>
    </>
  );
}; 