import React from 'react';
import { 
  Box, 
  Typography, 
  Grid,
  Container,
  Paper,
  Avatar
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import EventIcon from '@mui/icons-material/Event';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const DashboardPreview = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Box sx={{ 
        p: { xs: 2, md: 4 },
        bgcolor: '#ffffff',
        borderRadius: 3
      }}>
        <Typography 
          variant="h5" 
          fontWeight="600" 
          color="#5a4534" 
          sx={{ 
            mb: 4,
            textAlign: 'center' 
          }}
        >
          Panel de Control - RECEPCIONISTA IA
        </Typography>
        
        <Grid container spacing={3} justifyContent="center">
          <Grid item xs={12} sm={6} md={6}>
            <Paper 
              elevation={0} 
              sx={{ 
                borderRadius: 3,
                boxShadow: '0 3px 10px rgba(0,0,0,0.1)', 
                overflow: 'hidden',
                bgcolor: '#4295d1',
                height: '100%'
              }}
            >
              <Box sx={{ p: 2.5, position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 40, height: 40 }}>
                    <PersonIcon sx={{ color: 'white' }} />
                  </Avatar>
                  <TrendingUpIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
                </Box>
                
                <Box sx={{ mt: 3 }}>
                  <Typography variant="h2" component="div" sx={{ color: 'white', fontWeight: 'bold', mb: 1, fontSize: '2.5rem' }}>
                    247
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'white', fontWeight: 'medium' }}>
                    Mensajes Respondidos
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', mt: 0.5 }}>
                    <AccessTimeIcon sx={{ fontSize: 16, mr: 0.5 }} />
                    Últimas 24 horas
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
          
          <Grid item xs={12} sm={6} md={6}>
            <Paper 
              elevation={0} 
              sx={{ 
                borderRadius: 3,
                boxShadow: '0 3px 10px rgba(0,0,0,0.1)', 
                overflow: 'hidden',
                bgcolor: '#7cc6bf',
                height: '100%'
              }}
            >
              <Box sx={{ p: 2.5, position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 40, height: 40 }}>
                    <EventIcon sx={{ color: 'white' }} />
                  </Avatar>
                  <TrendingUpIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
                </Box>
                
                <Box sx={{ mt: 3 }}>
                  <Typography variant="h2" component="div" sx={{ color: 'white', fontWeight: 'bold', mb: 1, fontSize: '2.5rem' }}>
                    23
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'white', fontWeight: 'medium' }}>
                    Citas Agendadas
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', mt: 0.5 }}>
                    <AccessTimeIcon sx={{ fontSize: 16, mr: 0.5 }} />
                    Automáticamente hoy
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
          
          <Grid item xs={12} sm={6} md={6}>
            <Paper 
              elevation={0} 
              sx={{ 
                borderRadius: 3,
                boxShadow: '0 3px 10px rgba(0,0,0,0.1)', 
                overflow: 'hidden',
                bgcolor: '#b5d39b',
                height: '100%'
              }}
            >
              <Box sx={{ p: 2.5, position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 40, height: 40 }}>
                    <CalendarTodayIcon sx={{ color: 'white' }} />
                  </Avatar>
                  <TrendingUpIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
                </Box>
                
                <Box sx={{ mt: 3 }}>
                  <Typography variant="h2" component="div" sx={{ color: 'white', fontWeight: 'bold', mb: 1, fontSize: '2.5rem' }}>
                    95%
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'white', fontWeight: 'medium' }}>
                    Tasa de Asistencia
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', mt: 0.5 }}>
                    <AccessTimeIcon sx={{ fontSize: 16, mr: 0.5 }} />
                    Gracias a recordatorios IA
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
          
          <Grid item xs={12} sm={6} md={6}>
            <Paper 
              elevation={0} 
              sx={{ 
                borderRadius: 3,
                boxShadow: '0 3px 10px rgba(0,0,0,0.1)', 
                overflow: 'hidden',
                bgcolor: '#f1d592',
                height: '100%'
              }}
            >
              <Box sx={{ p: 2.5, position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 40, height: 40 }}>
                    <MedicalServicesIcon sx={{ color: 'white' }} />
                  </Avatar>
                  <TrendingUpIcon sx={{ color: 'rgba(255,255,255,0.5)' }} />
                </Box>
                
                <Box sx={{ mt: 3 }}>
                  <Typography variant="h2" component="div" sx={{ color: 'white', fontWeight: 'bold', mb: 1, fontSize: '2.5rem' }}>
                    24/7
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'white', fontWeight: 'medium' }}>
                    Disponibilidad
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', mt: 0.5 }}>
                    <AccessTimeIcon sx={{ fontSize: 16, mr: 0.5 }} />
                    Sin descansos ni vacaciones
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default DashboardPreview; 