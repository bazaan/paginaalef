import React from 'react';
import { Box, IconButton, Tooltip, useTheme, useMediaQuery } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

interface SocialLinksProps {
  size?: 'small' | 'medium' | 'large';
  color?: string;
  vertical?: boolean;
}

const SocialLinks: React.FC<SocialLinksProps> = ({ 
  size = 'medium', 
  color = '#0066CC',
  vertical = false 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  // Definición de iconos y URLs
  const socials = [
    {
      name: 'Instagram',
      icon: <InstagramIcon />,
      url: 'https://www.instagram.com/company.alef/',
      tooltip: 'Síguenos en Instagram'
    },
    {
      name: 'LinkedIn',
      icon: <LinkedInIcon />,
      url: 'https://www.linkedin.com/company/alef-ia/',
      tooltip: 'Conéctate en LinkedIn'
    },
    {
      name: 'WhatsApp',
      icon: <WhatsAppIcon />,
      url: 'https://wa.me/51902215511?text=Hola%20Alef%2C%20quisiera%20más%20información',
      tooltip: 'Contáctanos por WhatsApp'
    }
  ];

  // Tamaño del icono según la propiedad recibida y si es móvil
  const getIconSize = () => {
    if (isMobile) {
      switch(size) {
        case 'small': return '1rem';
        case 'large': return '1.6rem';
        default: return '1.3rem';
      }
    } else {
      switch(size) {
        case 'small': return '1.2rem';
        case 'large': return '2rem';
        default: return '1.5rem';
      }
    }
  };

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        flexDirection: vertical ? 'column' : 'row',
        gap: { xs: 1, md: 1.5 }
      }}
    >
      {socials.map((social) => (
        <Tooltip key={social.name} title={social.tooltip} arrow placement="top">
          <IconButton
            component="a"
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              color: color,
              padding: { xs: 0.5, md: 1 },
              '&:hover': {
                color: '#4D9CFF',
                transform: 'translateY(-3px)',
                transition: 'all 0.2s ease-in-out'
              }
            }}
          >
            {React.cloneElement(social.icon, { sx: { fontSize: getIconSize() } })}
          </IconButton>
        </Tooltip>
      ))}
    </Box>
  );
};

export default SocialLinks; 