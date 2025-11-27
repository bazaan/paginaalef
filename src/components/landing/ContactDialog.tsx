import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Box,
  TextField,
  Button,
  Grid,
  Divider,
  Tab,
  Tabs,
  Link,
  Paper
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import MessageIcon from '@mui/icons-material/Message';

interface ContactDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (formData: any) => Promise<void>;
}

const ContactDialog: React.FC<ContactDialogProps> = ({ open, onClose, onSubmit }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [formState, setFormState] = useState({
    nombre: '',
    email: '',
    telefono: '',
    nombre_clinica: '',
    mensaje: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    
    try {
      await onSubmit(formState);
      setFormState({
        nombre: '',
        email: '',
        telefono: '',
        nombre_clinica: '',
        mensaje: ''
      });
    } catch (error) {
      setError('Ocurrió un error. Por favor intenta nuevamente.');
    } finally {
      setSubmitting(false);
    }
  };

  const socialLinks = [
    {
      name: 'Instagram',
      icon: <InstagramIcon sx={{ fontSize: 40 }} />,
      url: 'https://www.instagram.com/company.alef/',
      color: '#E1306C'
    },
    {
      name: 'LinkedIn',
      icon: <LinkedInIcon sx={{ fontSize: 40 }} />,
      url: 'https://www.linkedin.com/company/alef-ia/',
      color: '#0077B5'
    },
    {
      name: 'WhatsApp',
      icon: <WhatsAppIcon sx={{ fontSize: 40 }} />,
      url: 'https://wa.me/51902215511?text=Hola%20Alef%2C%20quisiera%20más%20información',
      color: '#25D366'
    },
    {
      name: 'Email',
      icon: <EmailIcon sx={{ fontSize: 40 }} />,
      url: 'mailto:info@alefcompany.online',
      color: '#D44638'
    }
  ];

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: { xs: 1, md: 2 },
          overflow: 'hidden',
          mx: { xs: 2, md: 0 }
        }
      }}
    >
      <DialogTitle sx={{ bgcolor: '#0066CC', color: 'white', px: { xs: 2, md: 3 }, py: { xs: 1.5, md: 2 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography 
            variant="h5" 
            component="div" 
            fontWeight="bold"
            sx={{ fontSize: { xs: '1.3rem', md: '1.5rem' } }}
          >
            Ponte en contacto con nosotros
          </Typography>
          <IconButton
            aria-label="close"
            onClick={onClose}
            sx={{ color: 'white' }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs 
          value={activeTab} 
          onChange={handleTabChange} 
          variant="fullWidth"
          sx={{ bgcolor: '#f5f5f5' }}
        >
          <Tab 
            label="Redes Sociales" 
            icon={<PhoneIcon sx={{ fontSize: { xs: 20, md: 24 } }} />} 
            iconPosition="start"
            sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}
          />
          <Tab 
            label="Formulario de Contacto" 
            icon={<MessageIcon sx={{ fontSize: { xs: 20, md: 24 } }} />} 
            iconPosition="start"
            sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}
          />
        </Tabs>
      </Box>

      <DialogContent sx={{ p: { xs: 2, md: 3 } }}>
        {activeTab === 0 && (
          <Box sx={{ py: { xs: 1, md: 2 } }}>
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{ fontSize: { xs: '1.1rem', md: '1.25rem' } }}
            >
              Contáctanos a través de cualquiera de nuestros canales:
            </Typography>
            <Grid container spacing={{ xs: 2, md: 3 }} sx={{ mt: { xs: 1, md: 2 } }}>
              {socialLinks.map((link) => (
                <Grid item xs={12} sm={6} key={link.name}>
                  <Paper 
                    elevation={1}
                    sx={{ 
                      p: { xs: 1.5, md: 2 }, 
                      display: 'flex', 
                      alignItems: 'center', 
                      borderLeft: `4px solid ${link.color}`,
                      transition: 'transform 0.2s ease',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: 3
                      }
                    }}
                  >
                    <Box sx={{ color: link.color, mr: { xs: 1.5, md: 2 } }}>
                      {React.cloneElement(link.icon, { sx: { fontSize: { xs: 32, md: 40 } } })}
                    </Box>
                    <Box>
                      <Typography 
                        variant="subtitle1" 
                        fontWeight="bold"
                        sx={{ fontSize: { xs: '1rem', md: '1.125rem' } }}
                      >
                        {link.name}
                      </Typography>
                      {link.name === 'Email' ? (
                        <Typography 
                          variant="body2" 
                          color="text.secondary"
                          sx={{ fontSize: { xs: '0.85rem', md: '1rem' } }}
                        >
                          info@alefcompany.online
                        </Typography>
                      ) : (
                        <Button 
                          component="a"
                          href={link.url}
                          target="_blank"
                          variant="outlined"
                          size="small"
                          sx={{ 
                            mt: 1, 
                            borderColor: link.color, 
                            color: link.color,
                            fontSize: { xs: '0.8rem', md: '0.875rem' }
                          }}
                        >
                          Abrir {link.name}
                        </Button>
                      )}
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
            <Box sx={{ mt: { xs: 3, md: 4 }, textAlign: 'center' }}>
              <Button
                variant="text"
                color="primary"
                onClick={() => setActiveTab(1)}
                sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}
              >
                Preferirías enviarnos un mensaje? Usa nuestro formulario
              </Button>
            </Box>
          </Box>
        )}

        {activeTab === 1 && (
          <Box component="form" onSubmit={handleSubmit} sx={{ py: { xs: 1, md: 2 } }}>
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{ fontSize: { xs: '1.1rem', md: '1.25rem' } }}
            >
              Completa el formulario y nos pondremos en contacto contigo:
            </Typography>
            <Grid container spacing={{ xs: 1.5, md: 2 }} sx={{ mt: { xs: 0.5, md: 1 } }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="Nombre"
                  name="nombre"
                  value={formState.nombre}
                  onChange={handleInputChange}
                  sx={{
                    '& .MuiInputLabel-root': {
                      fontSize: { xs: '0.9rem', md: '1rem' }
                    },
                    '& .MuiInputBase-input': {
                      fontSize: { xs: '0.9rem', md: '1rem' }
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={formState.email}
                  onChange={handleInputChange}
                  sx={{
                    '& .MuiInputLabel-root': {
                      fontSize: { xs: '0.9rem', md: '1rem' }
                    },
                    '& .MuiInputBase-input': {
                      fontSize: { xs: '0.9rem', md: '1rem' }
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Teléfono"
                  name="telefono"
                  value={formState.telefono}
                  onChange={handleInputChange}
                  sx={{
                    '& .MuiInputLabel-root': {
                      fontSize: { xs: '0.9rem', md: '1rem' }
                    },
                    '& .MuiInputBase-input': {
                      fontSize: { xs: '0.9rem', md: '1rem' }
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Nombre de la Clínica"
                  name="nombre_clinica"
                  value={formState.nombre_clinica}
                  onChange={handleInputChange}
                  sx={{
                    '& .MuiInputLabel-root': {
                      fontSize: { xs: '0.9rem', md: '1rem' }
                    },
                    '& .MuiInputBase-input': {
                      fontSize: { xs: '0.9rem', md: '1rem' }
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  multiline
                  rows={4}
                  label="Mensaje"
                  name="mensaje"
                  value={formState.mensaje}
                  onChange={handleInputChange}
                  sx={{
                    '& .MuiInputLabel-root': {
                      fontSize: { xs: '0.9rem', md: '1rem' }
                    },
                    '& .MuiInputBase-input': {
                      fontSize: { xs: '0.9rem', md: '1rem' }
                    }
                  }}
                />
              </Grid>
            </Grid>
            
            {error && (
              <Typography 
                color="error" 
                variant="body2" 
                sx={{ 
                  mt: 2,
                  fontSize: { xs: '0.85rem', md: '1rem' }
                }}
              >
                {error}
              </Typography>
            )}
            
            <Box sx={{ mt: { xs: 2, md: 3 }, display: 'flex', justifyContent: 'flex-end' }}>
              <Button 
                type="submit"
                variant="contained"
                color="primary"
                disabled={submitting}
                sx={{ 
                  px: { xs: 3, md: 4 }, 
                  py: { xs: 0.8, md: 1 }, 
                  borderRadius: '50px',
                  fontSize: { xs: '0.9rem', md: '1rem' }
                }}
              >
                {submitting ? 'Enviando...' : 'Enviar Mensaje'}
              </Button>
            </Box>
            
            <Box sx={{ mt: { xs: 2, md: 3 }, textAlign: 'center' }}>
              <Button
                variant="text"
                color="primary"
                onClick={() => setActiveTab(0)}
                sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}
              >
                O contáctanos directamente a través de nuestras redes sociales
              </Button>
            </Box>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ContactDialog; 