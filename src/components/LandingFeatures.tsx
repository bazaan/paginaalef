import React from 'react';
import { Box, Typography, Grid, Paper } from '@mui/material';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import DataUsageIcon from '@mui/icons-material/DataUsage';
import SecurityIcon from '@mui/icons-material/Security';
import PeopleIcon from '@mui/icons-material/People';

const features = [
  {
    icon: <AutoGraphIcon sx={{ fontSize: 40, color: '#1976d2' }} />,
    title: 'Automatización Inteligente',
    desc: 'Optimiza procesos clínicos y reduce tareas manuales con IA avanzada.'
  },
  {
    icon: <DataUsageIcon sx={{ fontSize: 40, color: '#1976d2' }} />,
    title: 'Análisis Predictivo',
    desc: 'Toma decisiones basadas en datos con análisis en tiempo real.'
  },
  {
    icon: <PeopleIcon sx={{ fontSize: 40, color: '#1976d2' }} />,
    title: 'Experiencia del Paciente',
    desc: 'Mejora la satisfacción con atención personalizada y eficiente.'
  },
  {
    icon: <SecurityIcon sx={{ fontSize: 40, color: '#1976d2' }} />,
    title: 'Seguridad Avanzada',
    desc: 'Protección de datos y cumplimiento normativo garantizado.'
  },
];

const LandingFeatures: React.FC = () => (
  <Box id="features" sx={{ bgcolor: '#fff', py: 8, px: 2 }}>
    <Typography variant="h3" sx={{ textAlign: 'center', mb: 6, fontWeight: 700, color: '#1a1a1a' }}>
      Características Principales
    </Typography>
    <Grid container spacing={4} justifyContent="center">
      {features.map((f, i) => (
        <Grid item xs={12} sm={6} md={3} key={i}>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 4, 
              textAlign: 'center', 
              height: '100%',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: 3
              }
            }}
          >
            <Box sx={{
              width: 80, 
              height: 80, 
              mx: 'auto', 
              mb: 2,
              borderRadius: '50%', 
              bgcolor: '#f5f8ff', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center'
            }}>
              {f.icon}
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#1a1a1a' }}>
              {f.title}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {f.desc}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  </Box>
);

export default LandingFeatures; 