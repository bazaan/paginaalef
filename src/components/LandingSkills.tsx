import React from 'react';
import { Box, Typography, Grid, LinearProgress } from '@mui/material';

const skills = [
  { label: 'Clínicas Estéticas', value: 95 },
  { label: 'Clínicas Médicas', value: 90 },
  { label: 'Clínicas Oftalmológicas', value: 85 },
];

const LandingSkills: React.FC = () => (
  <Box sx={{ py: 10, bgcolor: '#fafbfc' }}>
    <Grid container spacing={6} alignItems="center" justifyContent="center">
      <Grid item xs={12} md={6}>
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Box
            component="img"
            src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80"
            alt="Habilidades"
            sx={{ width: '80%', borderRadius: 6, boxShadow: 3 }}
          />
        </Box>
      </Grid>
      <Grid item xs={12} md={6}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
          Especialidades que Atendemos
        </Typography>
        <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary', maxWidth: 480 }}>
          Nuestros RECEPCIONISTAS IA están especializados en diferentes tipos de clínicas y pueden adaptarse a las necesidades específicas de cada especialidad médica.
        </Typography>
        {skills.map((s, i) => (
          <Box key={i} sx={{ mb: 3 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>{s.label}</Typography>
            <LinearProgress variant="determinate" value={s.value} sx={{ height: 10, borderRadius: 5, bgcolor: '#e3eafc', '& .MuiLinearProgress-bar': { bgcolor: '#1976d2' } }} />
            <Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary' }}>{s.value}% de efectividad</Typography>
          </Box>
        ))}
      </Grid>
    </Grid>
  </Box>
);

export default LandingSkills; 