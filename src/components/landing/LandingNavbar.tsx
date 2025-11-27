import React, { useState, useEffect } from 'react';
import { AppBar, Box, Container, Button, useMediaQuery, useTheme, IconButton, Drawer, List, ListItem, ListItemText, Divider, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import Logo from '../common/Logo';
import SocialLinks from './SocialLinks';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

interface LandingNavbarProps {
  onContactClick?: () => void;
  onAboutClick?: () => void;
}

const LandingNavbar: React.FC<LandingNavbarProps> = ({ onContactClick, onAboutClick }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detectar scroll para cambiar el estilo del navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleDrawer = (open: boolean) => {
    setDrawerOpen(open);
  };

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        bgcolor: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent', 
        boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.08)' : 'none',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        transition: 'all 0.3s ease-in-out',
        py: scrolled ? 0.2 : 0.5,
        zIndex: 100
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center',
          py: scrolled ? 0.3 : 0.5
        }}>
          <Box 
            component={Link} 
            to="/"
            sx={{ 
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Box 
              component="img" 
              src="/images/2.png" 
              alt="Alef Company Logo" 
              sx={{ 
                height: 80,
                width: 'auto',
                mr: 1.5,
                transition: 'opacity 0.4s',
                opacity: scrolled ? 1 : 0,
                visibility: scrolled ? 'visible' : 'hidden',
                transform: 'none'
              }} 
            />
          </Box>

          {isMobile ? (
            <>
              <IconButton 
                edge="end" 
                color="primary" 
                aria-label="menu"
                onClick={() => toggleDrawer(true)}
              >
                <MenuIcon sx={{ fontSize: 28 }} />
              </IconButton>
              
              <Drawer
                anchor="right"
                open={drawerOpen}
                onClose={() => toggleDrawer(false)}
              >
                <Box sx={{ width: 280, p: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Box component="img" src="/images/alef-logo-new.svg" alt="Alef Logo" sx={{ height: 90 }} />
                    <IconButton onClick={() => toggleDrawer(false)}>
                      <CloseIcon />
                    </IconButton>
                  </Box>
                  
                  <Divider sx={{ mb: 2 }} />
                  
                  <List>
                    <ListItem button component={Link} to="/" onClick={() => toggleDrawer(false)}>
                      <ListItemText primary="Inicio" />
                    </ListItem>
                    <ListItem button component="a" href="#features" onClick={() => toggleDrawer(false)}>
                      <ListItemText primary="Servicios" />
                    </ListItem>
                    <ListItem button onClick={() => { onAboutClick?.(); toggleDrawer(false); }}>
                      <ListItemText primary="Nosotros" />
                    </ListItem>
                    <ListItem button component="a" href="#faq" onClick={() => toggleDrawer(false)}>
                      <ListItemText primary="FAQ" />
                    </ListItem>
                    <ListItem button onClick={() => { onContactClick?.(); toggleDrawer(false); }}>
                      <ListItemText primary="Contacto" />
                    </ListItem>
                    <ListItem button component="a" href="/consultoria/" target="_blank" rel="noopener noreferrer" onClick={() => toggleDrawer(false)}>
                      <ListItemText primary="Consultorías" />
                    </ListItem>
                  </List>
                  
                  {/* Botón Agendar Demo en móvil */}
                  <Box sx={{ mt: 2, mb: 3 }}>
                    <Button
                      variant="contained"
                      fullWidth
                      onClick={() => { onContactClick?.(); toggleDrawer(false); }}
                      sx={{
                        bgcolor: '#1976d2',
                        color: 'white',
                        py: 1.5,
                        borderRadius: '25px',
                        fontWeight: 600,
                        fontSize: '1rem',
                        textTransform: 'none',
                        boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
                        '&:hover': {
                          bgcolor: '#1565c0',
                          boxShadow: '0 6px 20px rgba(25, 118, 210, 0.4)'
                        }
                      }}
                    >
                      Agendar Demo
                    </Button>
                  </Box>
                  
                  <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
                    <SocialLinks size="medium" />
                  </Box>
                </Box>
              </Drawer>
            </>
          ) : (
            <Box sx={{ 
              display: 'flex', 
              gap: 3,
              alignItems: 'center'
            }}>
              <Button 
                component={Link} 
                to="/"
                sx={{ 
                  color: scrolled ? '#0066CC' : 'white',
                  fontWeight: 500,
                  fontSize: '1rem',
                  textTransform: 'none',
                  '&:hover': {
                    color: scrolled ? '#004999' : 'rgba(255, 255, 255, 0.8)',
                    background: 'transparent'
                  }
                }}
              >
                Inicio
              </Button>
              <Button
                component="a"
                href="#features"
                sx={{ 
                  color: scrolled ? '#0066CC' : 'white',
                  fontWeight: 500,
                  fontSize: '1rem',
                  textTransform: 'none',
                  '&:hover': {
                    color: scrolled ? '#004999' : 'rgba(255, 255, 255, 0.8)',
                    background: 'transparent'
                  }
                }}
              >
                Servicios
              </Button>
              <Button 
                onClick={onAboutClick}
                sx={{ 
                  color: scrolled ? '#0066CC' : 'white',
                  fontWeight: 500,
                  fontSize: '1rem',
                  textTransform: 'none',
                  '&:hover': {
                    color: scrolled ? '#004999' : 'rgba(255, 255, 255, 0.8)',
                    background: 'transparent'
                  }
                }}
              >
                Nosotros
              </Button>
              <Button 
                component="a"
                href="#faq"
                sx={{ 
                  color: scrolled ? '#0066CC' : 'white',
                  fontWeight: 500,
                  fontSize: '1rem',
                  textTransform: 'none',
                  '&:hover': {
                    color: scrolled ? '#004999' : 'rgba(255, 255, 255, 0.8)',
                    background: 'transparent'
                  }
                }}
              >
                FAQ
              </Button>
              <Button 
                onClick={onContactClick}
                sx={{ 
                  color: scrolled ? '#0066CC' : 'white',
                  fontWeight: 500,
                  fontSize: '1rem',
                  textTransform: 'none',
                  '&:hover': {
                    color: scrolled ? '#004999' : 'rgba(255, 255, 255, 0.8)',
                    background: 'transparent'
                  }
                }}
              >
                Contacto
              </Button>
              <Button 
                component="a"
                href="/consultoria/"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ 
                  color: scrolled ? '#0066CC' : 'white',
                  fontWeight: 500,
                  fontSize: '1rem',
                  textTransform: 'none',
                  textDecoration: 'none',
                  '&:hover': {
                    color: scrolled ? '#F8B84E' : '#F8B84E',
                    background: 'transparent'
                  }
                }}
              >
                Consultorías
              </Button>
              
              {/* Botón Agendar Demo */}
              <Button
                variant="contained"
                onClick={onContactClick}
                sx={{
                  bgcolor: '#1976d2',
                  color: 'white',
                  px: 3,
                  py: 1,
                  borderRadius: '25px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  textTransform: 'none',
                  boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
                  transition: 'all 0.3s ease',
                  opacity: scrolled ? 1 : 0,
                  visibility: scrolled ? 'visible' : 'hidden',
                  transform: scrolled ? 'translateX(0)' : 'translateX(20px)',
                  '&:hover': {
                    bgcolor: '#1565c0',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 6px 20px rgba(25, 118, 210, 0.4)'
                  }
                }}
              >
                Agendar Demo
              </Button>

            </Box>
          )}
        </Box>
      </Container>
    </AppBar>
  );
};

export default LandingNavbar; 