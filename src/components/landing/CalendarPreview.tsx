import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Container,
  Paper,
  Button,
  ButtonGroup
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import EventIcon from '@mui/icons-material/Event';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const CalendarPreview = () => {
  // Sample appointment data
  const appointments = [
    {
      id: 1,
      patient: 'Ana García',
      time: '09:00-10:00',
      day: 'MAR 13',
      treatment: 'Consulta General',
      color: '#f87171'
    },
    {
      id: 2,
      patient: 'Carlos López',
      time: '11:00-12:00',
      day: 'MIÉ 14',
      treatment: 'Limpieza Dental',
      color: '#60a5fa'
    },
    {
      id: 3,
      patient: 'María Rodríguez',
      time: '14:00-15:00',
      day: 'JUE 15',
      treatment: 'Revisión',
      color: '#4ade80'
    },
    {
      id: 4,
      patient: 'Juan Martínez',
      time: '16:00-17:00',
      day: 'JUE 15',
      treatment: 'Tratamiento Facial',
      color: '#f87171'
    },
    {
      id: 5,
      patient: 'Laura Sánchez',
      time: '10:00-11:00',
      day: 'VIE 16',
      treatment: 'Consulta Estética',
      color: '#a78bfa'
    },
    // Nuevas citas
    {
      id: 6,
      patient: 'Roberto Gómez',
      time: '09:00-10:00',
      day: 'LUN 12',
      treatment: 'Consulta Inicial',
      color: '#f59e0b'
    },
    {
      id: 7,
      patient: 'Sofía Flores',
      time: '10:00-11:00',
      day: 'MAR 13',
      treatment: 'Tratamiento Facial',
      color: '#a78bfa'
    },
    {
      id: 8,
      patient: 'Gabriel Torres',
      time: '15:00-16:00',
      day: 'MIÉ 14',
      treatment: 'Revisión Mensual',
      color: '#4ade80'
    },
    {
      id: 9,
      patient: 'Elena Jiménez',
      time: '12:00-13:00',
      day: 'JUE 15',
      treatment: 'Consulta Urgente',
      color: '#ef4444'
    },
    {
      id: 10,
      patient: 'Diego Medina',
      time: '17:00-18:00',
      day: 'JUE 15',
      treatment: 'Valoración',
      color: '#60a5fa'
    },
    {
      id: 11,
      patient: 'Carla Ruiz',
      time: '09:00-10:00',
      day: 'VIE 16',
      treatment: 'Seguimiento',
      color: '#f87171'
    },
    {
      id: 12,
      patient: 'Pablo Vargas',
      time: '14:00-15:00',
      day: 'VIE 16',
      treatment: 'Tratamiento Completo',
      color: '#a78bfa'
    },
    {
      id: 13,
      patient: 'Lucía Ortega',
      time: '11:00-12:00',
      day: 'SÁB 17',
      treatment: 'Consulta Sabatina',
      color: '#f59e0b'
    },
    {
      id: 14,
      patient: 'Mateo Silva',
      time: '16:00-17:00',
      day: 'SÁB 17',
      treatment: 'Valoración Estética',
      color: '#4ade80'
    },
    {
      id: 15,
      patient: 'Valentina Rojas',
      time: '13:00-14:00',
      day: 'LUN 12',
      treatment: 'Consulta Especializada',
      color: '#60a5fa'
    },
  ];

  // Time slots
  const timeSlots = [
    '09:00', 
    '10:00', 
    '11:00', 
    '12:00', 
    '13:00', 
    '14:00', 
    '15:00', 
    '16:00', 
    '17:00', 
    '18:00', 
    '19:00'
  ];
  
  // Days of week
  const days = [
    { short: 'LUN', date: '12' },
    { short: 'MAR', date: '13' },
    { short: 'MIÉ', date: '14' },
    { short: 'JUE', date: '15' },
    { short: 'VIE', date: '16' },
    { short: 'SÁB', date: '17' },
    { short: 'DOM', date: '18' },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      {/* Calendar Section */}
      <Paper elevation={1} sx={{ borderRadius: 2, overflow: 'hidden' }}>
        {/* Calendar Header */}
        <Box sx={{ 
          p: 2, 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          borderBottom: '1px solid #eee'
        }}>
          <Box>
            <ButtonGroup variant="outlined" size="small">
              <Button startIcon={<NavigateBeforeIcon />}></Button>
              <Button 
                sx={{ 
                  bgcolor: '#4ade80', 
                  color: 'white',
                  '&:hover': { bgcolor: '#3bcc70' }
                }}
              >
                Hoy
              </Button>
              <Button endIcon={<NavigateNextIcon />}></Button>
            </ButtonGroup>
          </Box>
          
          <Typography variant="h6" fontWeight="medium">
            12 – 18 may 2025
          </Typography>
          
          <ButtonGroup variant="outlined" size="small">
            <Button sx={{ px: 2 }}>Mes</Button>
            <Button 
              sx={{ 
                bgcolor: '#3b82f6', 
                color: 'white',
                '&:hover': { bgcolor: '#2563eb' },
                px: 2
              }}
            >
              Semana
            </Button>
            <Button sx={{ px: 2 }}>Día</Button>
          </ButtonGroup>
        </Box>
        
        {/* Calendar Days Header */}
        <Box sx={{ display: 'flex', borderBottom: '1px solid #eee' }}>
          {days.map((day, index) => (
            <Box 
              key={index}
              sx={{ 
                flex: 1, 
                p: 1.5,
                textAlign: 'center',
                borderRight: index < days.length - 1 ? '1px solid #eee' : 'none',
                bgcolor: day.short === 'LUN' ? '#f0f9ff' : 'transparent'
              }}
            >
              <Typography 
                variant="body1" 
                fontWeight="bold" 
                color={day.short === 'SÁB' || day.short === 'DOM' ? 'text.secondary' : 'primary'}
              >
                {day.short} {day.date}
              </Typography>
            </Box>
          ))}
        </Box>
        
        {/* Calendar Grid */}
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '500px', overflowY: 'auto' }}>
          {timeSlots.map((time, timeIndex) => (
            <Box 
              key={timeIndex}
              sx={{ 
                display: 'flex',
                borderBottom: timeIndex < timeSlots.length - 1 ? '1px solid #eee' : 'none',
                height: '60px',
              }}
            >
              {/* Time column */}
              <Box sx={{ 
                width: '80px', 
                borderRight: '1px solid #eee',
                p: 1,
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'center',
                pt: 1
              }}>
                <Typography variant="caption" color="text.secondary">
                  {time}
                </Typography>
              </Box>
              
              {/* Days columns */}
              {days.map((day, dayIndex) => (
                <Box 
                  key={dayIndex}
                  sx={{ 
                    flex: 1, 
                    position: 'relative',
                    borderRight: dayIndex < days.length - 1 ? '1px solid #eee' : 'none',
                    bgcolor: day.short === 'LUN' ? '#f0f9ff' : 'transparent'
                  }}
                >
                  {/* Render appointments for this day and time slot */}
                  {appointments.filter(apt => {
                    const [startTime] = apt.time.split('-');
                    return apt.day === `${day.short} ${day.date}` && startTime === time;
                  }).map(appointment => (
                    <Box 
                      key={appointment.id}
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: '2%',
                        width: '96%',
                        height: '100%',
                        bgcolor: appointment.color,
                        borderRadius: 1,
                        color: 'white',
                        p: 1,
                        fontSize: '0.75rem',
                        fontWeight: 'medium',
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden'
                      }}
                    >
                      <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
                        {appointment.time}
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
                        {appointment.patient}
                      </Typography>
                      <Typography variant="caption" sx={{ opacity: 0.8 }}>
                        {appointment.treatment}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              ))}
            </Box>
          ))}
        </Box>
      </Paper>
    </Container>
  );
};

export default CalendarPreview; 