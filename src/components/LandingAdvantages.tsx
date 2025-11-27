import React from 'react';
import { Box, Typography, Grid } from '@mui/material';

const advantages = [
  {
    title: 'Atención 24/7',
    desc: 'Tu RECEPCIONISTA IA está disponible todo el día, todos los días, sin descansos ni vacaciones.'
  },
  {
    title: 'Respuestas Instantáneas',
    desc: 'Los pacientes reciben respuestas inmediatas y personalizadas a cualquier hora del día.'
  },
  {
    title: 'Reducción de Costos',
    desc: 'Elimina la necesidad de contratar y capacitar recepcionistas, ahorrando hasta 70% en costos operativos.'
  },
];

const LandingAdvantages: React.FC = () => (
  <Box sx={{ py: 8, bgcolor: '#fff' }}>
    <Grid container spacing={4} justifyContent="center">
      {advantages.map((a, i) => (
        <Grid item xs={12} md={4} key={i}>
          <Box sx={{ textAlign: 'center', px: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>{a.title}</Typography>
            <Typography variant="body2" color="text.secondary">{a.desc}</Typography>
          </Box>
        </Grid>
      ))}
    </Grid>
  </Box>
);

export default LandingAdvantages; 