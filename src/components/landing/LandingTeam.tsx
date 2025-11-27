import React from 'react';
import { Box, Typography } from '@mui/material';

const team = [
  {
    name: 'Juan Pablo Bazán',
    role: 'CEO',
    founder: true,
    founderType: 'Fundador',
    img: '/images/fotojp.jpg',
    linkedin: 'https://www.linkedin.com/in/juan-pablo-bazan-51762b239/'
  },
  {
    name: 'Luigi Colone',
    role: 'Head of Engineering',
    founder: true,
    founderType: 'Co-fundador',
    img: '/images/fotolu.jpg',
    linkedin: 'https://www.linkedin.com/in/luigi-colone-363b28191/'
  },
  {
    name: 'Julio Zumaeta',
    role: 'Product Manager',
    founder: true,
    founderType: 'Co-fundador',
    img: '/images/fotojul.jpg',
    linkedin: 'https://www.linkedin.com/in/julio-marcelo-zumaeta-586474182/'
  },
];

const LandingTeam: React.FC = () => (
  <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'linear-gradient(135deg, #e3eafc 0%, #1976d2 100%)' }}>
    <Box sx={{ mb: 5, textAlign: 'center' }}>
      <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
        <Box component="span" sx={{ color: '#1976d2', display: 'inline', fontWeight: 800 }}>Conoce</Box>{' '}
        <Box component="span" sx={{ color: '#2196f3', display: 'inline', fontWeight: 800 }}>a</Box>{' '}
        <Box component="span" sx={{ color: '#64b5f6', display: 'inline', fontWeight: 800 }}>nuestro</Box>{' '}
        <Box component="span" sx={{ color: '#90caf9', display: 'inline', fontWeight: 800 }}>equipo</Box>
      </Typography>
    </Box>
    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 6, flexWrap: 'wrap' }}>
      {team.map((member) => (
        <Box key={member.name} sx={{ textAlign: 'center', width: 220, mb: 4 }}>
          <Box
            sx={{
              width: 170,
              height: 170,
              mx: 'auto',
              mb: 2,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #1976d2 60%, #e3eafc 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 4,
              transition: 'transform 0.3s cubic-bezier(.4,2,.6,1)',
              cursor: 'pointer',
              '&:hover': {
                transform: 'scale(1.08)'
              }
            }}
          >
            <Box
              component="img"
              src={member.img}
              alt=""
              sx={{
                width: 150,
                height: 150,
                objectFit: 'cover',
                borderRadius: '50%',
                border: '4px solid #fff',
              }}
            />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, mt: 1, color: '#1976d2', letterSpacing: 0.5 }}>
            {member.name}
          </Typography>
          <Typography variant="body1" sx={{ fontWeight: 500, color: '#2196f3', letterSpacing: 0.2 }}>
            {member.role}
          </Typography>
          {member.founder && (
            <Typography
              variant="caption"
              sx={{
                fontWeight: 700,
                fontSize: 18,
                color: '#1976d2',
                letterSpacing: 1,
                mt: 1
              }}
            >
              {member.founderType}
            </Typography>
          )}
          {member.linkedin && (
            <Box sx={{ mt: 1.5 }}>
              <a href={member.linkedin} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                <Box
                  component="span"
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: '#0A66C2',
                    borderRadius: '50%',
                    width: 36,
                    height: 36,
                    transition: 'box-shadow 0.2s',
                    boxShadow: 2,
                    '&:hover': {
                      boxShadow: 4,
                      bgcolor: '#004182',
                    },
                    cursor: 'pointer',
                  }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm15.5 11.28h-3v-5.6c0-1.34-.03-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97v5.7h-3v-10h2.89v1.36h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v5.59z"/>
                  </svg>
                </Box>
              </a>
            </Box>
          )}
        </Box>
      ))}
    </Box>
  </Box>
);

export default LandingTeam; 