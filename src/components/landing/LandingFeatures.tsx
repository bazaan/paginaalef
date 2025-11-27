import React from 'react';
import { Box, Container, Grid, Typography, Paper } from '@mui/material';
import ChatIcon from '@mui/icons-material/Chat';
import EventIcon from '@mui/icons-material/Event';
import NotificationsIcon from '@mui/icons-material/Notifications';

const features = [
  {
    icon: <ChatIcon sx={{ fontSize: 40 }} />,
    title: "Atención Automática",
    description: "Responde mensajes de forma automática y personalizada 24/7"
  },
  {
    icon: <EventIcon sx={{ fontSize: 40 }} />,
    title: "Agendamiento Inteligente",
    description: "Agenda citas automáticamente según disponibilidad y preferencias"
  },
  {
    icon: <NotificationsIcon sx={{ fontSize: 40 }} />,
    title: "Recordatorios Automáticos",
    description: "Envía recordatorios personalizados para reducir faltas"
  }
];

const LandingFeatures = () => {
  return (
    <Box sx={{ py: 8, bgcolor: 'white' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="center">
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center'
                }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    width: 100,
                    height: 100,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2,
                    color: 'primary.main',
                    bgcolor: 'grey.50',
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      bgcolor: 'primary.main',
                      color: 'white'
                    }
                  }}
                >
                  {feature.icon}
                </Paper>
                
                <Typography 
                  variant="h6" 
                  sx={{ 
                    mb: 1,
                    fontWeight: 600
                  }}
                >
                  {feature.title}
                </Typography>
                
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{
                    maxWidth: 250
                  }}
                >
                  {feature.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default LandingFeatures; 