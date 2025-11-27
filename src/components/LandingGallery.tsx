import React from 'react';
import { Box, Typography, Grid } from '@mui/material';

const gallery = [
  { title: 'Clínicas Estéticas', img: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80' },
  { title: 'Clínicas Médicas', img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80' },
  { title: 'Clínicas Oftalmológicas', img: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80' },
  { title: 'Clínicas Dentales', img: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80' },
  { title: 'Clínicas Dermatológicas', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80' },
  { title: 'Centros Médicos', img: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80' },
];

const LandingGallery: React.FC = () => (
  <Box sx={{ py: 6, bgcolor: '#f5f6fa' }}>
    <Grid container spacing={2}>
      {gallery.map((item, i) => (
        <Grid item xs={12} sm={6} md={2} key={i}>
          <Box sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden', boxShadow: 2 }}>
            <Box
              component="img"
              src={item.img}
              alt={item.title}
              sx={{ width: '100%', height: 180, objectFit: 'cover', filter: 'brightness(0.85)' }}
            />
            <Typography
              variant="subtitle1"
              sx={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                bgcolor: 'rgba(0,0,0,0.5)',
                color: '#fff',
                py: 1,
                px: 2,
                fontWeight: 700,
                letterSpacing: 1,
                fontSize: 18
              }}
            >
              {item.title}
            </Typography>
          </Box>
        </Grid>
      ))}
    </Grid>
  </Box>
);

export default LandingGallery; 